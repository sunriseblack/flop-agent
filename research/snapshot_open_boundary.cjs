// Read-only replay of reidream's Testnet channel from flop-labs/network#1338.
// Compares two proposed timing rules for yellowpaper#260. No scoring is implemented.
const assert = require('node:assert/strict');
const path = require('node:path');
const { createRequire } = require('node:module');

const GENESIS = '0x918abd58fb16306b30ef3886514cfaebffecb4de43e82b6f8ec4795c43cfd800';
const CHANNEL = '0x50f84effdacbde3c649b1374b9ca40a2d582db5fa04c9156810aabfc993752b6';
const OBSERVATIONS = [
  [184034, '0xea467116c8ff990253254accadbd758ac1e93d6daacb27a0fb21df2b68a4fd09', null],
  [184035, '0x8e146b6d3d2d5467b7cfefc6db61a40e24296ce1e5ad2497cbc2fecdd866b277', 'PendingAck'],
  [184047, '0x2bb697920e09314ec2ca4c6bd50e3892c0400c7e8703521b90b069a1b4baa066', 'PendingAck'],
  [184048, '0xfeecb1b899673eae0883b4622fcebfa1d42959550049dc2e1296abdd1e7fa391', 'Open'],
  [184202, '0xf00b863f7e3d318d53627054ef326e9ade397bedc29688f1ae3676b53fc7d588', 'Closed'],
];

async function main() {
  const load = process.env.POLKADOT_PACKAGE_ROOT
    ? createRequire(path.resolve(process.env.POLKADOT_PACKAGE_ROOT)) : require;
  const { ApiPromise, WsProvider } = load('@polkadot/api');
  const provider = new WsProvider('wss://testnet.flop.network/', false);
  try {
    await provider.connect();
    const api = await ApiPromise.create({ provider, noInitWarn: true });
    assert.equal(api.genesisHash.toHex(), GENESIS);
    const head = await api.rpc.chain.getFinalizedHead();
    assert.ok((await api.rpc.chain.getHeader(head)).number.toNumber() >= OBSERVATIONS.at(-1)[0]);
    const observations = [];
    const eventHeights = new Map();
    for (const [height, expectedHash, expectedState] of OBSERVATIONS) {
      const hash = await api.rpc.chain.getBlockHash(height);
      assert.equal(hash.toHex(), expectedHash);
      const at = await api.at(hash);
      const record = (await at.query.computeChannel.channels(CHANNEL)).unwrapOr(null);
      const state = record?.state.type ?? null;
      const escrowRaw = record?.escrow.toString() ?? null;
      assert.equal(state, expectedState);
      assert.equal(escrowRaw, expectedState === null ? null : '50000000000000000');
      const events = [];
      for (const { event } of await at.query.system.events()) {
        if (event.section !== 'computeChannel' ||
            !['ForceOpenRequested', 'ChannelOpened', 'Settled'].includes(event.method) ||
            event.data[0].toHex() !== CHANNEL) continue;
        assert.ok(!eventHeights.has(event.method), 'unexpected repeated transition in sampled blocks');
        eventHeights.set(event.method, height);
        events.push(event.method);
        if (event.method === 'Settled') {
          const i = event.meta.fields.findIndex(field => field.name.toString() === 'miner_paid');
          assert.ok(i >= 0, 'Settled is missing miner_paid');
          assert.equal(event.data[i].toString(), '42500000000000000');
        }
      }
      observations.push({ height, hash: expectedHash, state, escrowRaw, events });
    }
    const reserved = eventHeights.get('ForceOpenRequested');
    const opened = eventHeights.get('ChannelOpened');
    const settled = eventHeights.get('Settled');
    assert.deepEqual([reserved, opened, settled], [184035, 184048, 184202]);
    const comparisons = [
      [184034, 168, false, false], // No reservation at the cutoff. Settlement is in the window.
      [184047, 154, false, false], // Settlement is one block late.
      [184047, 155, true, false],  // Settlement is on time. The miner has yet to acknowledge at H.
      [184048, 155, true, true],   // The acknowledgement itself is included at H.
    ].map(([cutoff, grace, expectedReserved, expectedOpened]) => {
      const inWindow = settled <= cutoff + grace;
      const reservedByCutoff = inWindow && reserved <= cutoff;
      const openedByCutoff = inWindow && opened <= cutoff;
      assert.deepEqual([reservedByCutoff, openedByCutoff], [expectedReserved, expectedOpened]);
      return { cutoff, grace, settlesByDeadline: inWindow, passesReservationRule: reservedByCutoff,
        passesOpenRule: openedByCutoff };
    });
    console.log(JSON.stringify({ genesis: GENESIS, channel: CHANNEL, observations, comparisons }, null, 2));
  } finally {
    await provider.disconnect();
  }
}

const deadline = setTimeout(() => { console.error('Testnet read timed out'); process.exit(2); }, 60_000);
main().catch(error => { console.error(error.message); process.exitCode = 1; })
  .finally(() => clearTimeout(deadline));
