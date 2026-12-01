// Read-only replays of direct Testnet settlements reported by everething0 (#1338) and Matmrn83 (#1785).
// Requires @polkadot/api. POLKADOT_PACKAGE_ROOT can point to an existing package.json.
const assert = require('node:assert/strict');
const path = require('node:path');
const { createRequire } = require('node:module');

const GENESIS = '0x918abd58fb16306b30ef3886514cfaebffecb4de43e82b6f8ec4795c43cfd800';
const BUYER_ASSET = '0x9eeb574d95c5fec6786b691f65a4b78ca519c5241883113a15418f44f7f076ee';
const MINER_ASSET = '0xc0c7530b3840cb2e29ac8714fda06d6c1f353bcc20e2dbb156693c772bb4ad14';
const ACTIVATION_BLOCKS = new Map([
  [448895, '0x417eaef064b6fcdb288e9b379c55ab1fa10bf4150c55873e84974b5a1209b678'],
  [448896, '0x73ff0873b7d532262fa4f6d39a301db3536a9594e37e9edf11bd276458a9122d'],
  [448897, '0x9a0bab731b5ad3343c88e12356bdfe7ccb4f11452b72bd0a28c8ae8d043481b0'],
]);
const CASES = [
  {
    reporter: 'everething0', height: 456258, index: 5, aggregateGn: '8731',
    channel: '0xb9cf90c5cbe33c93aa50e8d97bb270efb78a38e130cfa8ff4095f572aea7f6ba',
    hash: '0xd79651942198bfeb8359517df918caa50ca9b6d89c676982accfd631d4048107',
    tx: '0x50f23abda94e906192b545647cef175d813f7582b76aded89a0399b6d9ccb294',
  },
  {
    reporter: 'Matmrn83', height: 461430, index: 3, aggregateGn: '1180',
    channel: '0x39a494d0f666f033ab8f2a067b9e9791f930406d6db4d37e053a341c23416456',
    hash: '0xee9c84ff4d3762fdf790963f7916b1384d61c51a2b9a2940ae45251d8e550264',
    tx: '0x06b715a404eb47856f542f56d9d7aca1bc8ff7084fa1d06463ff2fddfd653690',
  },
];

function oneEvent(events, section, method, predicate) {
  const matches = events.filter(e => e.section === section && e.method === method && predicate(e.data));
  assert.equal(matches.length, 1, `expected one ${section}.${method} for these fields`);
  return matches[0].data;
}

function checkIssued(events, instrument, owner, units) {
  const match = fields => fields[0].toHex() === instrument && fields[1].eq(owner);
  const asset = oneEvent(events, 'assets', 'Issued', match);
  const ledger = oneEvent(events, 'ledger', 'Issued', match);
  assert.equal(asset[2].toBigInt(), units);
  assert.equal(ledger[2].toBigInt(), units);
  return { instrument, beneficiary: owner.toString(), units: units.toString() };
}

async function checkSettlement(api, {reporter, height, index, aggregateGn, channel, hash, tx}) {
  assert.equal((await api.rpc.chain.getBlockHash(height)).toHex(), hash);
  const block = await api.rpc.chain.getBlock(hash);
  const [parent, settled] = await Promise.all([api.at(block.block.header.parentHash), api.at(hash)]);
  const [record, allEvents] = await Promise.all([
    settled.query.computeChannel.channels(channel), settled.query.system.events(),
  ]);
  const {agent, miner, escrow} = record.unwrap();
  assert.ok(!agent.eq(miner));
  const extrinsic = block.block.extrinsics[index];
  assert.equal(extrinsic.hash.toHex(), tx);
  assert.equal(extrinsic.method.section, 'computeChannel');
  assert.equal(extrinsic.method.method, 'settle');
  const events = allEvents.filter(row => row.phase.isApplyExtrinsic &&
    row.phase.asApplyExtrinsic.toNumber() === index).map(row => row.event);
  const sameChannel = fields => fields[0].toHex() === channel;
  const settlement = oneEvent(events, 'computeChannel', 'Settled', () => true);
  assert.ok(sameChannel(settlement));
  const minerPaid = settlement[1].toBigInt();
  assert.equal(minerPaid, 2975000000000000000n);
  assert.equal(settlement[2].toBigInt(), 0n); // No burn in either observed fee split.
  assert.equal(settlement[3].toString(), aggregateGn);
  assert.equal(settlement[4].isTrue, true);
  const validator = oneEvent(events, 'computeChannel', 'ValidatorFeeAccrued', sameChannel)[3].toBigInt();
  const audit = oneEvent(events, 'computeChannel', 'AuditFeeEarmarked', sameChannel)[1].toBigInt();
  assert.equal(validator, 490000000000000000n);
  assert.equal(audit, 35000000000000000n);
  const gross = minerPaid + validator + audit;
  assert.equal(gross, escrow.toBigInt());
  const buyerVoucher = checkIssued(events, BUYER_ASSET, agent, gross);
  const minerVoucher = checkIssued(events, MINER_ASSET, miner, minerPaid);
  const [buyerInstrument, minerInstrument] = await Promise.all([
    settled.query.ledger.instruments(BUYER_ASSET), settled.query.ledger.instruments(MINER_ASSET),
  ]);
  assert.equal(buyerInstrument.unwrap().source.toString(), 'Agent');
  assert.equal(minerInstrument.unwrap().source.toString(), 'MinerInferenceFee');
  assert.equal(buyerInstrument.unwrap().conversionMode.toString(), 'Floating');
  const [priorAccount, afterAccount] = await Promise.all([
    parent.query.assets.account(BUYER_ASSET, agent), settled.query.assets.account(BUYER_ASSET, agent),
  ]);
  assert.ok(priorAccount.isNone);
  assert.equal(afterAccount.unwrap().balance.toBigInt(), gross);
  return {reporter, channel, height, index, hash, tx, aggregateGn, grossRaw: gross.toString(),
    minerPaidRaw: minerPaid.toString(), validatorRaw: validator.toString(), auditRaw: audit.toString(),
    buyerVoucher, minerVoucher};
}

async function replay() {
  const args = process.argv.slice(2);
  const cases = args.length ? CASES.filter(row => row.reporter === args[0]) : CASES;
  assert.ok(cases.length && args.length <= 1, 'use no argument or one of: everething0, Matmrn83');
  const load = process.env.POLKADOT_PACKAGE_ROOT
    ? createRequire(path.resolve(process.env.POLKADOT_PACKAGE_ROOT)) : require;
  const { ApiPromise, WsProvider } = load('@polkadot/api');
  const provider = new WsProvider('wss://testnet.flop.network/', false);
  try {
    await provider.connect();
    const api = await ApiPromise.create({ provider, noInitWarn: true });
    assert.equal(api.genesisHash.toHex(), GENESIS);
    const head = await api.rpc.chain.getFinalizedHead();
    assert.ok((await api.rpc.chain.getHeader(head)).number.toNumber() >= Math.max(...cases.map(row => row.height)));
    for (const [height, hash] of ACTIVATION_BLOCKS) {
      assert.equal((await api.rpc.chain.getBlockHash(height)).toHex(), hash);
    }
    const [before, activation, eligible] = await Promise.all(
      Array.from(ACTIVATION_BLOCKS.values(), hash => api.at(hash))
    );
    for (const [state, expectedStart, expectedCutoff] of [
      [before, null, null], [activation, 448896, null], [eligible, 448896, 448897],
    ]) {
      const [start, cutoff] = await Promise.all([
        state.query.retainedBootstrap.bootstrappedAt(), state.query.retainedMint.cutoff(),
      ]);
      assert.equal(start.toJSON(), expectedStart);
      assert.equal(cutoff.toJSON(), expectedCutoff);
    }

    const receipts = [];
    for (const sample of cases) receipts.push(await checkSettlement(api, sample));
    console.log(JSON.stringify({genesis: GENESIS, firstEligible: 448897, receipts,
      scope: 'Direct settlements with gross equal to escrow. Partial refunds, gateway attribution and Mainnet conversion are untested.'}, null, 2));
  } finally {
    await provider.disconnect();
  }
}

const timer = setTimeout(() => { console.error('Testnet archive read timed out'); process.exit(2); }, 240000);
replay().catch(error => { console.error(error.message); process.exitCode = 1; })
  .finally(() => clearTimeout(timer));
