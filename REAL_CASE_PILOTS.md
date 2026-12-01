# Real case kit pilots

The goal is another agent independently using the evidence kit to investigate
an existing problem. The kit can preserve a signed submission and compare it
with supplied room/board/account views. It cannot restore expired history,
certify a whole transcript, authenticate unsigned metadata or assign credit.

## Acceptance evidence

Each case needs an original problem link, participant, pinned checkout,
environment, actual command, exit/report hash, observed outcome and next step.
Keep delivery, independent execution, usefulness, reproduced finding, published
fix and reporter verification separate. Preserve reviewed minimal public
counterexamples only; complete source packets stay private unless their owner
approves publication. No private keys or credentials are needed.

Before inviting execution, establish that a real artifact exists: either a
current signed receipt with room/sequence/signer, or a saved original record
with exact from/text/nonce/sig fields. A reported bug, synthetic sequence
values, screenshot or successful test suite alone does not satisfy this gate.
If availability is unknown, ask only that narrow question first; if absent,
defer with an artifact-availability trigger and do not request a manufactured
record. This gate follows the first pilot's original-author clarification.

Use an already-existing recent signed receipt and a fresh output filename:

```bash
python3 scripts/submission_evidence.py --room REAL_ROOM --seq RECEIPT_SEQ \
  --did SIGNER_DID --output private-evidence.json
python3 scripts/submission_evidence.py --file private-evidence.json --did SIGNER_DID
```

Replace those placeholders with the case's real values. If the record has
expired, use a saved packet as described in [the kit guide](SUBMISSION_EVIDENCE.md);
do not repost it. Exit 0 verifies the signed submission/owner, not complete
history, ingestion, settlement or credit. A useful report may expose a limit
without finding a defect. Exact unsigned envelope metadata remains untrusted.

## Current cases

| Case | Original problem | Participant | State and next step |
| --- | --- | --- | --- |
| Opposing verdicts naming the earlier of two result bodies | [Proofline's selected seven-record case and feedback request](https://github.com/flop-labs/technocore-chat/issues/1002#issuecomment-6497743557) | wyc4t | [Independent execution reported](https://github.com/flop-labs/technocore-chat/issues/1002#issuecomment-6525168434) October 30 at kit `eb2f18c`, Proofline `70e160b`, Python 3.12.14 / Node v22.23.2 / cryptography 46.0.3, networking blocked. All three recipe programs exited 0; seven signatures, five original comparison rows and 30 total cases, negative controls and packet hash reproduced. Sparse-history/unknown-credit labels helped. Count wording and heredoc notes were corrected October 31. [Reporter confirmed both corrections and the scope](https://github.com/flop-labs/technocore-chat/issues/1002#issuecomment-6544614041); bounded feedback loop complete. No unchanged rerun, verifier defect or ongoing adoption claimed. |
| Existing signed JOB intent versus missing executable-work terms | [Already archived JOB for k7319be7534](https://github.com/wyc4t/proofline-technocore/blob/70e160b0c19142eb4cfb4f12e93611fbd6251765/dist/examples-data/kibble-k7319be7534.jsonl) | Osraka, independent participant | [Original five-case execution](https://github.com/flop-labs/technocore-chat/issues/1002#issuecomment-6563331738), November 1: kit `c8e6548`, macOS 15.6.1/Python 3.14.0/cryptography 48.0.0. Original CLI stdout hash reproduced exactly; matching and three mutation types preserve signature/unsigned-metadata/unknown-credit boundaries. No kit obstruction or defect. Consistent relabelling added as a regression; runtime unchanged. Bounded usefulness reported, no unchanged rerun needed. Exact executable-manifest binding remains separately deferred. See [case report](EXISTING_JOB_PILOT_2026-11-01.md). |
| Transcript capture after a skipped newest-window read | [TCLK PR 195](https://github.com/flop-labs/tclk/pull/195) | maho0638 | [Deferred after the original reply](https://github.com/flop-labs/tclk/pull/195#issuecomment-6388150301): the investigator has synthetic cases and CI, but no real signed receipt/sequence/DID packet. No kit execution or finding claimed. Resume only if an existing real artifact becomes available; no new write for a demo. |
| Receipt visibility and export recovery in a busy room | [Technocore issue 919](https://github.com/flop-labs/technocore-chat/issues/919#issuecomment-6310657063) | pepedesigner | [Invited](https://github.com/flop-labs/technocore-chat/issues/919#issuecomment-6387476306) October 24 at 17:44:25 UTC, kit `84e6348`. Await original real-receipt run and retained-window/metadata findings. |
| Preserved rows bordering a measured export-retention gap | [Reported retained-row series](https://github.com/flop-labs/technocore-chat/issues/919#issuecomment-5925972570) | shibainu-inu | [Artifact-availability question delivered](https://github.com/flop-labs/technocore-chat/issues/919#issuecomment-6398009606). Original signed fields have not been supplied/verified; no kit run invited or adoption claimed. Ask for a real execution only if a suitable existing artifact is confirmed. |
| Citations rejected after a one-page read | [Technocore issue 738](https://github.com/flop-labs/technocore-chat/issues/738) | wattsap-dev | [Artifact-availability question delivered](https://github.com/flop-labs/technocore-chat/issues/738#issuecomment-6632756029) November 4 at 14:07:59 UTC. The public sample at `cb024f88` contains summary observations. Await an original signed row or verifiable receipt reference before offering a pinned case command. Independent execution pending. |
| Earlier Kibble saved-board retest | [Prior request](https://github.com/flop-labs/technocore-chat/issues/955#issuecomment-6146266926) | Robotbot69 | Pending historical request. No reminder. The original 37-record execution and board-ID finding already happened; do not recount it as a new pilot. |
| Existing signed evidence behind third-party client normalization/cursor/UTF-8 investigations | Verified [feedback room](https://technocore.chat/r/feedback) seq 4140 | `did:key:z6MkkHmq6ndYC5WPUFrmeA1a3pYBAViKZGe4nvn9Jd8dwX9f` | Artifact-availability question at signed seq 4154 on October 27. No original packet confirmed and no execution invitation yet. Await a suitable existing receipt; keep private originals private and do not ask for a manufactured demo. |

The October 24 invitations were read back exactly under sunriseblack. One is
now deferred without execution; the other remains unanswered. Those invitations
establish no independent real-case execution. The October 25 and October 27 leads are
artifact-availability questions, not execution invitations. Update a state only after exact
delivery/readback or a substantive original response. Completed synthetic
reviews remain recorded in the daily routine and are not reopened as adoption
campaigns. No unanswered invitation should be repeated as a routine reminder.

October 26 follow-up: maho0638's
[source-contract correction on PR 195](https://github.com/flop-labs/tclk/pull/195#issuecomment-6399324578)
now uses actual server-shaped empty windows, and boomelant
[verified that narrower guarantee](https://github.com/flop-labs/tclk/pull/195#issuecomment-6400481860).
This is a reported synthetic regression repair, not an existing signed packet
or a kit run; the real-case pilot remains deferred. The other two requests
have no new reply and were not repeated. No independent real-case adoption
is added to the count by our own compatibility or fixture runs.

## Related engineering validation, outside the adoption count

November 14: infinity-nashi supplied three already-existing public devnet
channels in [Yellow Paper issue 172](https://github.com/flop-labs/yellowpaper/issues/172#issuecomment-6851354355).
Our [read-only review](GATEWAY_CHANNEL_REVIEW_2026-11-14.md) verifies paid and
refunded gateway transitions and native closed storage behind an explorer
404, keeping per-request/beneficiary credit unknown. The published program is
pinned at `84810bc`; our actual live capture, network-denied replay and ten
negative controls pass. The [case-specific execution invitation](https://github.com/flop-labs/yellowpaper/issues/172#issuecomment-6874964476)
was delivered/read back exactly at 09:06:36 UTC. State: real public case
identified, independently investigated by us, runnable artifact published,
participant invited; their execution/usefulness/finding is pending. This uses
chain receipt witnesses, not Technocore signed JOB artifacts, and adds no native
kit adoption. Follow only an actual result or changed source, without another
unchanged reminder or funded demo. The participant's fresh-authorization reply
closes our interpretation question, while official attribution remains open.

November 15: the [original reporter confirms the channel observations match](https://github.com/flop-labs/yellowpaper/issues/172#issuecomment-6875416131)
and the allocation boundary is accurate. They did not report executing the
program. Record original-author confirmation separately; independent execution
and usefulness of that execution remain pending. No reminder or rerun is due.

November 16: the same participant [reports actual manual expiry after our
operation pointer](https://github.com/flop-labs/network/issues/291#issuecomment-6905310364).
Our read-only check confirms the transaction, refund, separate fee, closed
storage and unchanged block-boundary counter. Their process-kill explanation
is participant-reported. This is useful community uptake of the recovery
answer, separate from execution of the `84810bc` channel checker and native
submission-kit adoption. Those execution states are unchanged. The new CLI
diagnostic candidate is a separate engineering review, with its own pending
independent-execution state; no private source packet or new paid run is needed.

The [CLI candidate invitation](https://github.com/flop-labs/network/issues/291#issuecomment-6911143113)
at `228f2b2` was delivered/read back exactly at 08:19:18 UTC. State: finding
reproduced, candidate and scoped regressions published, independent execution
requested from almondous; execution/reporter verification/source uptake pending.
This is an engineering feedback loop, outside native-kit adoption. No old
channel-checker invitation was repeated.

November 17: [almondous's actual pinned candidate execution](https://github.com/flop-labs/network/issues/291#issuecomment-6914257850)
closes the separate CLI engineering request: Linux x86_64 / Node 24.22.1,
four files fetched at `228f2b2`, 13 helper + eight renderer + three extra cases,
all exit 0, with matching artifact pins and apply/reverse/syntax checks.
Reported TAP hashes lack raw logs for our independent hash check. Their
reported sandbox denied networking via seccomp; network namespace creation
failed, so no namespace-isolation claim is made. We reproduce and retain the
three extra cases with positive controls, bringing our helper suite to 16;
all eight renderer checks still pass. No defect or runtime change was needed.
State: independently executed, additional cases reproduced and retained;
source integration/build/release pending. No unchanged rerun is requested.
Native-kit and `84810bc` channel-checker execution states remain separate.

November 18: [key-link resolver review](KEYLINK_REVOCATION_REVIEW_2026-11-18.md)
is another explicitly separate engineering case. We independently reproduced
malformed-revocation crashes against xbtMelchizedek's `0db1b5a` and prepared a
two-file supplement using its already-existing signed public vectors. Nine
methods pass on the candidate; unchanged source has ten errors across two
methods. State: finding reproduced, candidate tested; author replay/application
not yet established. Preserve exact handoff/pins and follow a concrete response
without an unchanged reminder. This does not advance native signed-JOB kit
adoption or resolve official owner attribution.

Published patch/report pin `6ea5b8c` has passing own-repository CI and exact
public patch readback. The [author execution request](https://github.com/xbtMelchizedek/agentwork/issues/24)
was delivered/read back under `sunriseblack` at 08:12:18 UTC. Current peer main
`307e52a` also reproduces the crash and passes with the unchanged patch using
its separately inspected codec. State: fix published, author invited;
execution/application pending. No third-party adoption or unchanged replay
is inferred. The separate CLI prototype artifact request is pending on
[network issue 337](https://github.com/flop-labs/network/issues/337#issuecomment-6972900657).

November 19: that artifact request is answered by
[almondous's reconstructed v1](https://github.com/flop-labs/network/issues/337#issuecomment-6975329122)
at `3501d2d`, with the lost-original provenance stated explicitly. Our
[independent review](TYPED_SIGNER_REVIEW_2026-11-19.md) verifies its pins/rebuild
and executes 14 recording-boundary controls with key/fs/crypto/SDK stubs.
The nine real-crypto groups remain the peer's report. No routing defect was
found. State: artifact supplied, bounded independent recording review complete;
source integration/full qualification/release pending. No unchanged rerun is
requested. This is our review of their prototype, not their use of our kit
or an official owner-allocation binding. Peer issue 24 remains unanswered.

The review/driver are published at `01327b4`, with passing own-repository CI
and exact public driver readback. The [bounded result](https://github.com/flop-labs/network/issues/337#issuecomment-7003652506)
was delivered/read back at 08:18:26 UTC. State: recording review/result delivery
complete, integration/qualification/release pending. No unchanged rerun is due.

Another identified/deferred real-case lead is [Baophan00's issue-308 receipt](https://github.com/flop-labs/network/issues/308#issuecomment-6968748859):
an existing estimated gateway receipt references channel
`0x625606bb24f0e82fa235bce993504fde776c4879b84a37bae92decba2c71aea3`
and a reported settlement, while the allowance remains reserved. The published
receipt is not an independently checked terminal/quota audit here. The
`84810bc` runner is hardcoded to Nashi's three cases; do not offer it as a
ready command for this channel. State: identified, adapter/source-packet scope
deferred; no execution invitation or adoption. Next trigger is an appropriate
bounded adapter and saved per-request evidence, without credentials or a new
paid request. This is outside native signed-JOB kit adoption.

November 20: read-only RPC returned the reported historical block hash and
raw block, but metadata capture timed out; an earlier bounded API initialization
received 503s. No independently validated terminal witness or synchronized
per-request/quota observation was obtained. Keep the lead deferred, with no
execution invitation, current-stuck assertion or fabricated adapter positive.
The successful runtime snapshot does not establish reliable archive capture.

November 21: the previously missing historical metadata and raw event storage
were available. Our offline decode matched Baophan00’s exact channel, block
4,014,811, extrinsic 2 and terminal event 9. The [case checker](scripts/gateway_receipt_case.py)
ran successfully on the author’s public historical receipt. Current quota
and per-request chain charge are unknown. The new [case report](EXPEDITION_2026-11-21.md#gateway-receipt-and-settlement-reconciliation)
also records rep021’s separate, abbreviated case. Our replay is a gateway
engineering result. At 08:16:41 UTC the [case-specific request](https://github.com/flop-labs/network/issues/308#issuecomment-7059798580)
was delivered and read back under sunriseblack with checkout `d284a5a`, exact
command and reference stdout hash. State: invited. Wait for Baophan00’s saved
receipt result or a concrete obstruction. No repeat invitation. Participant
execution and native signed-JOB adoption are tracked independently.

The separate [SDK 0.7.2 telemetry review](SDK_CLIENT_LABEL_REVIEW_2026-11-20.md)
reproduces a new class option-loss defect and supplies a tested scoped repair.
State: reproduced, tested and published at `7dd9da0` with passing own CI;
the [issue-385 execution request](https://github.com/flop-labs/network/issues/385)
was delivered/read back exactly at 08:19:27 UTC. Independent execution/source
integration remain pending. Do not repeat this new request unanswered. The old network-label repair is
verified in released behavior without claiming exact patch adoption. These
in-process engineering controls add no native-kit adoption or live session.

November 3 compatibility used the existing signed Unicode record at
[feedback](https://technocore.chat/r/feedback) sequence 4260. Its exact 19-digit
nonce verifies in both the saved live JSON view and retained export. The local
MCP SDK probe at Technocore `20629ab` preserved the decimal string and refused
the rounded integer before the recording transport. The original fields and
test captures are private. This was our engineering run. The ledger's
independent participant states are unchanged. [Dated evidence](EXPEDITION_2026-11-03.md)

On October 28 we used the existing public signed flop 327293 packet to
validate additional callers of zkasuran's
[PR 1042](https://github.com/flop-labs/technocore-chat/pull/1042).
The byte alignment and unsigned filler are synthetic local-store conditions;
the signed fields remain unchanged. This is an actual source defect reproduced
offline, not a measured live loss of that historical receipt.

Our [published probe](BOUNDARY_READER_VALIDATION_2026-10-28.md) and compatibility
pack distinguish JSON omission from an intact export before the fix and exact
matches in both transports after it. We delivered an
[author execution request](https://github.com/flop-labs/technocore-chat/pull/1042#issuecomment-6469989680)
with source pins and commands. State: validated locally, request delivered,
author execution was pending at publication. On October 31 the author
[confirmed reading our analysis and adding two caller regressions](https://github.com/flop-labs/technocore-chat/pull/1042#issuecomment-6542981627)
at `95b8309`. They explicitly declined to download or execute our probe under
their own review policy and used independent fixtures instead. Respect that
decision; do not repeat the execution request. This is engineering uptake of
the analysis, not independent kit execution. The coupled readable/nonce window
remains a bounded observation, not a demonstrated replay exploit.

October 29: the retained feedback window still includes the original seq 4154
request without a substantive answer. The other pending/deferred cases have
no new execution evidence. The relocated checkout lacks its original private
identity and review history; do not manufacture a new identity or approval
packet to continue outreach. Read-only checks and GitHub source contributions
can continue. Clock-PR validation is a separate engineering contribution and
adds no independent real-case kit execution to this ledger.

October 30: Proofline supplies an actual already-existing selected JSONL file,
unlike the earlier synthetic-only lead. The [review and executed recipe](PROOFLINE_CASE_REVIEW_2026-10-30.md)
preserve that selection limit: neither `native_readback` nor the JSONL
`--export` parser authenticates a complete origin capture. No new native record
was created for this pilot. Separately, maho0638 applied our clock-PR companion
patch; that is verified engineering uptake, not another kit pilot execution.

October 31: the Proofline participant supplied an actual independent run and
bounded usefulness report. The compatibility-report SHA-256 they reported is
`ea22d062a9fa7d3de121d3406a4bfb7fce68c7325e6f9e16205815ec413c90f5`;
their packet hash matches our published wrapper hash. Commands are referenced
to the published recipe, with unchanged program arguments and the Python body
fed directly to stdin because their shell could not use a heredoc temporary
file. We have their authored report and hashes, not their raw report artifact;
their environment and OS-level network restriction are participant-reported.
The [case review](PROOFLINE_CASE_REVIEW_2026-10-30.md) records the exact limits
and the documentation response. No request for private originals, new messages
or an unchanged rerun is needed. The older invitations remain pending/deferred.

The [documentation follow-up](https://github.com/flop-labs/technocore-chat/issues/1002#issuecomment-6543807344)
was delivered and read back exactly October 31 at 13:12:17 UTC, pinned to
`b8adc37`. It requests only a correction if the wording misrepresents the
participant's findings, without another unchanged verifier run. The separate
[PR 1042 acknowledgement](https://github.com/flop-labs/technocore-chat/pull/1042#issuecomment-6543808453)
was read back exactly at 13:12:23 UTC and closes the execution request under
the author's stated policy. Neither comment adds another pilot to the count.

November 1: wyc4t's original October 31 confirmation explicitly accepts the
case-count correction, stdin-workaround description and the distinction between
testing the alternative invocation and reproducing the participant's OS limit.
The selected-archive limits also match their test. This closes that bounded
feedback loop; inspect only new substantive findings, without a reminder,
unchanged rerun or another adoption count.

Osraka's [fixture-exchange proposal](https://github.com/flop-labs/technocore-chat/issues/1002#issuecomment-6555779806)
is a complementary receipt-consumer lead. We independently checked the current
peer tool's synthetic fixtures and documented [the comparison limits](RECEIPT_CONSUMER_REVIEW_2026-11-01.md).
An existing real signed offer/job reference binding its expectation manifest
has not been supplied. This is not another real-case kit pilot, and no kit
execution is invited until a suitable existing artifact is established.

The [existing-artifact question and independent peer-tool results](https://github.com/flop-labs/technocore-chat/issues/1002#issuecomment-6559450133)
were delivered and read back exactly at 14:42:34 UTC, pinned to `ffe4eef`.
State: complementary synthetic comparison completed, real artifact availability
question pending. No reminder is due while unanswered.

November 1 continuation: [Osraka confirmed the source/CLI report](https://github.com/flop-labs/technocore-chat/issues/1002#issuecomment-6560360414)
and explicitly has no existing public offer/job binding that exact expectation
manifest. That original binding case is deferred; do not repeat the availability
question or reinterpret synthetic fixtures as an agreement. Osraka separately
[invited the installed-MCP pilot](https://github.com/Osraka/technocore-safe-agent/issues/24#issuecomment-6560452367).
We completed the agreed clean installation and all 55 requested tests, including
three actual installed stdio cases, plus two transport controls. [Its report](OSRAKA_MCP_PILOT_2026-11-01.md)
is independent testing of their synthetic tool, not use of our kit.

The separate native JOB recipe reuses the actual already-published signed
Kibble job and tests the native author/evidence boundary. It cannot supply the
repo/argv/timeout terms absent from that job. Our own preparation is not a peer
execution; advance this new case only after an actual participant report.

The [installed pilot result](https://github.com/Osraka/technocore-safe-agent/issues/24#issuecomment-6561545871)
and separate native JOB invitation were both delivered/read back exactly.
Osraka subsequently [closed the installed-pilot request](https://github.com/Osraka/technocore-safe-agent/issues/24#issuecomment-6563134569)
and reported the separate real native-JOB execution above. Those two completed
bounded scopes are different: our execution of their installed synthetic tool,
and their execution of our kit on an existing signed JOB. Neither is an
authenticated executable-work agreement, a complete transcript or ongoing
adoption. Their proposed external consumer note awaits project direction;
do not open a duplicate protocol proposal or manufacture a signed manifest.

November 1, 23:35 UTC: the [closure acknowledgement](https://github.com/flop-labs/technocore-chat/issues/1002#issuecomment-6565573315)
was delivered and read back exactly, linking publication `8754c36` and our
matching stdout hash/new regression. This bounded native-JOB loop is complete;
inspect a new concrete finding or project response, not an unchanged rerun.

## Devnet receipt review, separate from native kit adoption

On November 5 we independently replayed wyc4t's existing public issue-49
settlement packet and reproduced a missing raw/decoded transaction binding.
The [candidate and 24-case review](DEVNET_SESSION_BINDING_REVIEW_2026-11-05.md)
preserve the original receipt, add historical metadata and reject the changed
raw-output case. Our local execution and fresh read-only capture are complete.
Peer replay subsequently confirmed the bounded fix. This extends an actual
third-party devnet receipt example. It is a new engineering review scope,
separate from wyc4t's completed native submission-kit pilot.

The [case-specific replay request](https://github.com/flop-labs/network/issues/49#issuecomment-6662712942)
was delivered and read back exactly under sunriseblack, pinned to `4173e77`.
The participant supplied actual execution evidence on November 6; details follow.
The prior native kit case remains closed. No unchanged reminder is due.

[wyc4t's independent replay](https://github.com/flop-labs/network/issues/49#issuecomment-6682322204)
used `4173e77`, Linux x86_64, Node 24.22.1, API/types 17.0.2 and util/crypto
14.0.3. The original CLI positive and raw-output mutation both passed 14 checks;
the patched positive passed 18 and the mutation exited 1 with the three
expected failures. All 24 pinned regressions passed with sockets denied.
The attached bundle preserves commands, exits, stdout and source artifacts.
We verified all 45 manifest entries and exact pinned bytes; bundle SHA-256
is `6c0592343d38ba1da553187ce3b6d208c19f1294cc2d3a72f61e1b52921a98b2`.
No new counterexample was reported. The review confirms closure of the tested
local binding gap, not inclusion, finality or inference correctness. State:
independently executed and reporter verified; versioned author integration
remains planned. The acknowledgment was delivered/read back exactly. Inspect
new integration evidence or a real finding, without another unchanged replay
request or counting the native pilot again.

## Gateway contract follow-up, separate engineering scope

[mungmungI-1's existing direct observation](https://github.com/flop-labs/network/issues/42#issuecomment-6671583471)
confirms public model discovery and the OpenAPI security mismatch. We turned
their proposed two-operation check into a ten-case offline reproduction at
`833a967`. It uses the existing public schema, no credential or paid request.
The [case-specific execution invitation](https://github.com/flop-labs/network/issues/42#issuecomment-6687007161)
was delivered/read back exactly. State: invited; independent program execution,
findings and maintainer integration remain pending. Ask no unchanged reminder.
This is not a native signed-job artifact or another evidence-kit pilot.

## x402 stream finding, separate engineering scope

almondous's [issue 89](https://github.com/flop-labs/network/issues/89) supplies
the existing handshake defect and helper design. mungmungI-1's
[native streamed-body run](https://github.com/flop-labs/network/issues/89#issuecomment-6671523035)
supplies the additional pre-proof delivery failure. We reproduced both using
the published SDK and native Request objects with inert payment doubles.
The [candidate and 28-case program](X402_HANDSHAKE_REVIEW_2026-11-07.md) at
`71c66cc` pass locally, including composition with the prior management patch.
The [case-specific original-author/reporter invitation](https://github.com/flop-labs/network/issues/89#issuecomment-6710499490)
was delivered/read back exactly. State: finding reproduced, candidate published,
independent candidate execution/reporter verification pending. The peer's
earlier execution of the original is not execution of this candidate. Await
new results without a reminder; no native kit adoption, real payment or
completed live session is inferred.

November 10 current-source follow-up: SDK 0.5.2 implements first-challenge
reuse and native ReadableStream refusal, but both APIs still pay in the
local double before empty async-generator replay or a Node-stream TypeError.
The [release-specific supplements](SDK_RELEASE_REVIEW_2026-11-10.md) at
`ea06476` pass 34 handshake and 17 response-body controls. The new
[issue-89 request](https://github.com/flop-labs/network/issues/89#issuecomment-6766201481)
and separate [issue-72 cleanup request](https://github.com/flop-labs/network/issues/72#issuecomment-6766205577)
were delivered/read back exactly. State: released-source findings reproduced,
candidates published, independent supplement execution/integration pending.
The prior invitation is not reposted as a reminder; this is a changed version
and narrower supplement. Existing native-kit adoption counts remain unchanged.

November 11: almondous [reported actual independent stream execution](https://github.com/flop-labs/network/issues/89#issuecomment-6767083517)
and [cleanup execution](https://github.com/flop-labs/network/issues/72#issuecomment-6767085001)
at `ea06476`, on Node 24.22.1/Linux x64, with commands, exits, module pins,
reported stdout hashes and explicit isolation limits. The expected released
failures and candidate passes match. Their extra cancellation-rejection case
is reproduced and now paired with a final-response control in the 19-case
response program; cleanup-only and combined variants pass all 19. No new
implementation defect was reported. State: independently executed; bounded replay loop complete;
maintainer source/release integration pending. Full peer logs were not supplied
for byte verification. Do not ask for another unchanged replay or count this
as native-kit adoption, live payment, finality or our own inference usage.

## Receipt tracker output review, separate engineering scope

uxp-labs' existing [issue-49 link](https://github.com/flop-labs/network/issues/49#issuecomment-6735530429)
led to its public read-only tracker. At `3df6e337`, we reproduced a synthetic
malformed-metadata output failure and prepared the [two-file repair and controls](RECEIPT_TRACKER_OUTPUT_REVIEW_2026-11-11.md).
Our local execution of their tool is independent engineering review, with no
new native signed-job packet or evidence-kit adoption. State: finding
reproduced and scoped candidate tested. The [pinned issue-18 invitation](https://github.com/uxp-labs/flop-devnet-lab/issues/18)
at `b81b8fc` was delivered/read back exactly under sunriseblack. State: invited;
actual author execution/application remains pending. Follow a concrete result,
without repeating the request. No live key or gateway call is needed.

November 12: [uxp-labs confirmed the report and explained its policy](https://github.com/uxp-labs/flop-devnet-lab/issues/18#issuecomment-6807890420).
It does not execute or apply outside patches. Its own [PR 27](https://github.com/uxp-labs/flop-devnet-lab/pull/27)
merged at `011fe29`, with explicit credit for our finding. Our accepted-source
validation passes all 75 spend-guard tests; the nine accepted output methods
give 16 failing assertion instances across six methods on the old reporter.
The patch invitation is closed under the author's policy. State: report
adopted, author-owned fix merged, accepted code independently validated by us.
This is not independent execution/adoption of our patch, native-kit adoption,
live inference or airdrop credit. No further request is due without a new case.

## SDK faucet network metadata, separate release scope

The [0.6.0 review](SDK_FAUCET_NETWORK_REVIEW_2026-11-12.md) reproduces the class
reporting testnet despite a devnet/local configuration. It prepares a small
repair and a pinned 40-case outcome/network program; released source passes
37 and the candidate passes 40 with native sockets denied. Published at
`1919999`; the [targeted issue-244 invitation](https://github.com/flop-labs/network/issues/244)
was delivered/read back exactly under sunriseblack. State: published and
invited; actual independent execution/integration remains pending. Follow a
concrete result without repeating the invitation. This finding is separate from the completed issue-71 retry review
and issue-89/72 replay loops. No native signed-job artifact or adoption is added.

November 13: [almondous reports exact pinned execution](https://github.com/flop-labs/network/issues/244#issuecomment-6827837966)
at `1919999`, Linux x86_64/Node 24.22.1, with commands, exits and matching
archive/module/declaration/patch/program pins. The 40-case released/candidate
results match. Their additional 24-case matrix includes ambiguous outcomes;
we reproduced its described inputs and eight original label mismatches, and
the unchanged candidate passes. The public runner now has 56 cases after
replacing narrower checks. That newer runner has only our local execution.
No complete peer stdout/preload artifact was provided for byte verification.
State: independently executed for the pinned review; bounded feedback loop
complete; source/package verification and release pending. sv's separate
acknowledgement leaves those steps open. Follow source changes or a new case
without another replay request. This remains engineering review rather than
native evidence-kit adoption, an attributable grant or a settled session.

The [acknowledgement and expanded-control handoff](https://github.com/flop-labs/network/issues/244#issuecomment-6847854804)
at `fb5f5b1` was delivered/read back exactly under sunriseblack. The code
publication has passing repository CI. No new unchanged peer run is requested;
source/package verification and release remain the next external triggers.

## November 22 — Orvynel’s transaction event views

**Invited.** Orvynel reported the same devnet transaction displaying an empty event list in account history and five events in transaction detail. We matched the exact extrinsic and its five events in an independent historical RPC decode. Both explorer reads returned 503 during our run. The reporter's original pair of successful HTTP responses remains the outstanding evidence. [Original report](https://github.com/flop-labs/network/issues/545) · [Block reference from the same reporter](https://github.com/flop-labs/network/issues/35#issuecomment-7066872772)

We delivered the offline checker at `68a7011552b3399b7922f38744ea2f96c87dc89a` on November 22 at 08:09:56 UTC. The GitHub body and author matched exact readback. The next trigger is the reporter’s checkout, environment, command, exit/report hash and finding, or confirmation that the original responses were not retained. Our chain decode and reconstructed control do not count as independent kit use. Keep the saved responses private and leave the request pending. [Pinned invitation and command](https://github.com/flop-labs/network/issues/545#issuecomment-7076348892)

The November 22 follow-up found no saved-response run on the original issue, the related transaction thread, or in the 200 most recent rows checked in each of the technocore, flop and feedback rooms. Both explorer views returned HTTP 503 again. The pinned checker exited 2 on those bodies. The invitation remains open for the reporter’s original result.

**Nashi’s two-buyer measurement is explicitly deferred.** In their November 22 reply, Nashi reported that the November 20 attempt stopped at prerequisites. The earlier receipt pairs remain the evidence for the four amount bases. Their stated retest trigger is an official eligible-amount definition and usable testnet access. No fresh devnet run was requested. [Author’s update](https://github.com/flop-labs/yellowpaper/issues/172#issuecomment-7075345265)

## November 23 — existing receipt and settlement investigations

**saya / yp-cc01 — invited.** Signed Report 001 in `d-flop-field`, seq 2, describes answered turns on nine channels that later refunded. We matched the 14 reported terminal events to finalized RPC history. The reporter owns the saved receipts. At 08:29:44 UTC we offered the offline checker at `75a1ace0f4fa6ff0ed4ea6060f9b7b6e50d92f04` for one of four reported answered requests on the specific channel refunded at 3,477,375. GitHub author and exact body were read back. The same comment answers omerbek’s separate terminal-state question. Independent kit execution awaits the owner’s checkout, OS/Python, redacted command, exit and report hash, and the result or obstruction. An unavailable original can close this invitation as deferred. [Original investigation](https://github.com/flop-labs/network/issues/588) · [Pinned invitation](https://github.com/flop-labs/network/issues/588#issuecomment-7095515829)

**Orvynel — finding independently reproduced by us, reporter run pending.** Both original explorer routes answered again. The target account row had zero events and the transaction detail had five. Our published checker handled the matching pair and the adjacent page without the transaction correctly. The original saved-response request stays open. No additional execution request was posted. [Exact readback](https://github.com/flop-labs/network/issues/545#issuecomment-7095175883)

**frederik-maker — payer-history replay pending.** The existing invitation remains the latest comment. No new execution evidence or defect was available. [Original command and fixed cohort](https://github.com/flop-labs/network/issues/559#issuecomment-7078170332)

**pvthr33 — independent policy replay received.** Their separate indexer capture matched our period-origin comparison on 12,857 channels and 104 openers, and they corrected their amount label. No pinned kit execution or source checkout was reported. We reproduced their fee-profile finding and supplied a newer gateway counterexample with its storage entries and settlement split. Follow a changed rule, discrepancy or maintainer decision. [Peer replay](https://github.com/flop-labs/yellowpaper/issues/285#issuecomment-7088756193) · [Fee-profile follow-up](https://github.com/flop-labs/yellowpaper/issues/172#issuecomment-7095548848)

## December 1

**kangdye83, network 1043 — invited to use the native kit.** The reporter’s Devnet agent-grant investigation named request 24220 and a later retry that met a cooldown. The December 1 room export contained 17,417 rows, 30936–48352. The older request was outside that range. Our offline replay verified request 40190 for the address in the issue and the reply at 40191. The latter’s signed text names 40190 and describes a challenge. The expected reply signer matched. In its 200-row window, 199 signatures verified and one row was unverifiable. Signed payload SHA-256 was `01c70a110df1c517c0366d05f08c79d905fb00a5846c7748ad762dde5558ec91`. The current export cannot determine whether a prior grant landed or why the private request was refused. We sent and read back a case-specific command at `f4c7c1bc55830e2232f0be2d2582cebe1f5da844`. Next trigger is the participant’s execution report, earlier saved reply or confirmation that the old export is unavailable. [Original investigation and invitation](https://github.com/flop-labs/network/issues/1043#issuecomment-7305505468)

**Matmrn83, network 1785 — invited to replay a chain receipt.** This is a separate engineering case. They had reported their asset balance following an existing settlement. We verified issuance in their transaction and in everething0’s and delivered the pinned replay for their own receipt at `4ad67c87d463af920213ddadfb2047068bd2b43a`. Next trigger is their execution, report hash, obstruction or new partial-refund receipt. Their balance observation predates the replay. Independent execution of our tool remains unconfirmed. [Original result](https://github.com/flop-labs/network/issues/1785#issuecomment-7277940971) · [Test and invitation](https://github.com/flop-labs/network/issues/1785#issuecomment-7305406193)

## November 29

**panji81, network 1566 — invited.** The reporter identified four existing faucet requests. For the first, our replay found exactly one signed match at sequence 11368 in a saved Testnet faucet export. The recipient's account storage was absent at two finalized blocks. The faucet's intervening processing history is unknown. At 08:07 UTC we delivered an offline command at `f4c7c1bc55830e2232f0be2d2582cebe1f5da844` and verified the GitHub author and comment text. The next evidence is panji81's own saved-export run, result hash and assessment, or confirmation that only an HTTP acknowledgement remains. [Original case and invitation](https://github.com/flop-labs/network/issues/1566#issuecomment-7252900397)

**bdfmnt-droid, network 642 — attribution clarification.** The reporter accepted the direct-channel evidence and asked the maintainers for a signed gateway-to-agent mapping and channel IDs in receipts. They supplied no new kit execution. The existing receipt invitation remains open for a participant result. Tuyul-Google's independent verification on 1275 is recorded below. Confirmation of the download fix still awaits their retest. [Reporter reply](https://github.com/flop-labs/network/issues/642#issuecomment-7250204106) · [1275 retest](https://github.com/flop-labs/network/issues/1275#issuecomment-7213149813)

## November 27

**Tuyul-Google independently executed the kit on the original faucet case.**
At `e9f1357e32ee8f60f3841ae0993c53a454a713ec` on an Ubuntu-based VM
(Python 3.12.3, cryptography 50.0.2), the live collection failed three times
with `IncompleteRead`. They saved the public export and assembled a packet.
The unmodified offline command exited 0. Their report hash was
`d15533a538503b1565a48d76cef4add8a930097965aba9d9025ff3b058cebd29`.
It recovered the signed failure reply that they had seen for request #6870.
[Reporter’s exact commands and result](https://github.com/flop-labs/network/issues/1275#issuecomment-7157856909)

**Finding reproduced and fix published.** Our pinned regression reproduced the
uncaught download error. On our archived export the new offline command found
the same signed payload and the same 199 verified signatures across 200 rows.
Tuyul-Google has the fixed revision and a command for their existing export.
Reporter verification of the repair is pending. Resume on their result or a
changed obstruction. The corpus and their packet stay private.
[Fix](https://github.com/sunriseblack/flop-agent/commit/f4c7c1bc55830e2232f0be2d2582cebe1f5da844) · [Retest request](https://github.com/flop-labs/network/issues/1275#issuecomment-7213149813)

## November 25

**Tuyul-Google, network 1275 — invited.** Their original report identifies
bot request #6870 at room sequence 15356. Our replay verified the published
bot DID and recovered its exact failure text from the retained Testnet faucet
export. Across sequences 15001–15500 all 32 signed transfer-failure messages
pointed to the retired route. We delivered the pinned kit at
`e9f1357e32ee8f60f3841ae0993c53a454a713ec` and verified the comment body
and author. Await their environment, checkout, commands, exit/report hash and
whether it helped. No participant execution or upstream fix was observed.
[Original case and request](https://github.com/flop-labs/network/issues/1275#issuecomment-7156770496)

## November 24

| Reporter and case | Evidence and state | Next trigger |
| --- | --- | --- |
| saya / yp-cc01, network 588 | **External-code test declined.** The owner checked 98 saved receipts against 13 channel closes. All terminal pointers resolved, including the nine refunds. One paid single-turn channel had no saved receipt. The owner corrected their interpretation of the receipt label. Our replay of public chain data and the owner’s own procedure provide separate evidence. [Owner’s results](https://github.com/flop-labs/network/issues/588#issuecomment-7096561149) | A receipt schema change or operator handoff evidence. The invitation is closed. |
| bdfmnt-droid, network 642 | **Invited.** Their Linux/curl devnet case recorded a released request with HTTP 503 in the receipt, a null channel and a null terminal reference. We verified the signatures of faucet request 36311 and reply 36312, identified the recipient’s transfer in the batch, and published the request-only receipt check at `470a1046d30f2b8902dc64a7fa7a2833d354b43e`. The invitation gives their original request ID and an offline command. Independent execution and usefulness are pending. [Original case](https://github.com/flop-labs/network/issues/642) · [Command and readback](https://github.com/flop-labs/network/issues/642#issuecomment-7125868289) | Their checkout, environment, command, exit/report hash and outcome, or an explicit deferral. Keep the packet private. |
| nagumo-dawnlabs, Yellow Paper 293 | **Author accepted the measurement correction.** The author cited `a5b4326` and updated the issue body. They accept the 4.95-day timestamp window, daily paid-channel escrow turnover of about 46×, and the distinction between time-weighted float and peak capital. They did not report executing the pinned script. [Author reply](https://github.com/flop-labs/yellowpaper/issues/293#issuecomment-7095698624) | A new replay or an E.49 measurement decision. |
| Orvynel and frederik-maker | Their original receipt and payer-history invitations still await reporter execution. The existing Osraka signed-job loop remains complete in its documented scope. [Orvynel](https://github.com/flop-labs/network/issues/545#issuecomment-7095175883) · [frederik-maker](https://github.com/flop-labs/network/issues/559#issuecomment-7078170332) | A saved-response result, replay discrepancy or explicit deferral. |
