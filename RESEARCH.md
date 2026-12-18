# GSMG research checkpoint

## Objective and current state

Continue investigating the public GSMG puzzle's remaining Cosmic Duality lock.
The handoff is in `index.html`; its statements about earlier attempts are
inherited reports, not independently reproduced results in this checkout.

Worker files are in `C:\Users\Jake.Willebrandt\Downloads\Worker data`.
Preserve their inputs and do not start duplicate sweeps. `sync_progress.ps1` copies
only its progress log into this repo and pushes it every five minutes.
The dictionary worker and recurring research are separate processes.

As of 2026-11-28 14:58:44 EST, the original v1 dictionary sweep is complete
with no reported hit (370,165 candidate lines / 4,446,144 total decryptions).
Local `Downloads\Worker data\gsmg_worker.ps1` is now a separate v2 with resume
support; the repo retains v1. V2 later stopped at checkpoint 128,000 (see S9).
Do not automatically restart a
completed sweep, duplicate the resume implementation, or change its inputs.
See S8 below for version/input fingerprints and the completion-count audit.

## 2026-11-27: initial local audit

- Worker process was present. Latest source-log checkpoint observed during setup:
  70,000 words / 843,234 decryptions. These counts are worker reports, not counts
  of distinct passwords or proof that a particular hypothesis was exhausted.
- The worker uses EVP-style SHA-256 key derivation and AES-256-CBC with padding
  disabled. Its hit condition is greater than 88% printable ASCII. It does not
  check PKCS#7 padding. This differs from the stricter method described elsewhere
  in the handoff. No confirmed solution has been observed.
- All three embedded ciphertexts are block-aligned. SHA-256 fingerprints below
  cover the complete decoded OpenSSL envelope (header, salt, ciphertext):

| Worker target | Ciphertext bytes | Envelope SHA-256 |
| --- | ---: | --- |
| cosmic | 1328 | b18950551a4dd0cb8a9378f0906ba18c03a15f0ee83eb98c6bc90165c5f79805 |
| salphaseion | 80 | 9e2831e1b34b5f34796df47ccaf6530d48d371c61a6bff84d60db1064fa7a258 |
| phase32end | 80 | 291dfd6f3e759ec2e272b35a00c24907da70c3e7a9291b4c13605c7b0b4f3de9 |

S52/L15 additionally tests the source's first Salphaseion Base64 fragment
alone: 48-byte envelope / 32-byte ciphertext, SHA-256
`f35efe2236bf60310e7b645ad297b70c6fd1670e5717d7601f5319e69d489b1b`.
The exact joined 96-byte source match above remains valid; author-intended
assembly is a separate question. All 617 distinct L1-L14 passwords fail to
yield structured text/key on the short target (1,234 decryptions, one binary
padding hit independently matched by OpenSSL). Do not repeat that set/target.
S95 tests the encoder-format explanation: default OpenSSL 64-column Base64
reproduces both small fragments and all Cosmic lines. Any sufficiently long
16-byte-header AES-CBC stream has a parseable 48-byte first line automatically.
That alignment is not independent support for a short complete target; both
assemblies remain documented hypotheses. Do not introduce more first-line targets.
S73 separately tests the second 48-byte fragment as direct AES256 key||IV
for the first short fragment. This one layout fails PKCS#7 in Node and the
OpenSSL CLI. It uses no KDF/header salt and does not settle intended assembly;
do not scan alternative key/IV layouts merely to bypass that failure.
S53 independently reproduces issue #108's exact MD5 claim: 79 binary bytes,
SHA-256 `1449a2178eea7c0e3fabac8c1ad2afa294be4fc1800c594a025a056e88c626bf`.
The issue's quoted fixed blob already equals our unedited source snapshot.
Its selected 32-byte chunks match its own quoted fields/WIF but neither yields
the prize address. This is a verified binary decryption result, not an
authenticated solved layer. S96/S98 now reproduce its published downstream
relations computationally; their creator-intended meaning remains unverified.

## Next research run

S162 independently reconstructs the published prime-bit selector generator:
all 6,912 labels collapse to exactly 5,328 materials / 1,776 packed streams,
and the complete material hash set matches its saved report. Every packed
stream provably conflicts with a static letter-to-bit map in both orientations
of the filtered carrier. This validates generation and scope, not the external
AES/address negatives or plaintext classifications. Do not rerun that family
as a new search; a dynamic consumer still needs separate clue support.

S161 separates key-location claims from share-model confirmation. Creator
#2910 explicitly declines whether the complete key is at the end or divided
across pieces; #2918 only says something is hidden in the last cipher. The
later online-key exchange has a linked affirmative reply, edited in 2026,
but identifies no ciphertext, serialization or share-combination operation.
Neither whole-key nor distributed-key assumptions are established here.
Do not infer XOR/addition or a particular blob from these remarks.

S160 corrects an adjacent-thread conflation in a secondary source: creator
"Que?" (#39234) replies to #39221, not the AES/yinyang question (#39233).
The creator's next-phase sentence (#39237) does directly reply to that question
in the frozen export, but does not state an AES mechanism. Both question and
answer carry edit metadata, and no creation-time wording was recovered.
Preserve the direct reply evidence without promoting it to a cipher recipe
or using the unrelated "Que?" as a rejection. Seek a source-bound consumer.

S159 parses and regenerates every binary QR module: version 4-L, mask 2,
ECI 26 (UTF-8), one 73-byte public URL segment, standard EC/11/EC padding,
20 exact Reed-Solomon parity bytes and seven zero remainder bits. All 1,089
modules match, including both exact format copies. No extra QR data segment,
nonstandard pad bytes or parity modifications occur in this representation.
Do not repeat its payload decode or speculate on arbitrary pad extraction;
mask/ECI selection and the gray sprite's intent remain separate questions.

S158 excludes one specific ordinary-rendering explanation: Pillow Lanczos
enlargement of a standard 7x7 binary finder to 49x49 differs at 1,417 pixels,
with maximum intensity error 214. Do not extend this failed fixed model into
a filter/phase search without source evidence. The sprite's cause remains
unknown; choose a separately justified source question or consumer next.

S157 inventories the entire native QR raster: all 1,467 gray pixels occur
inside the three identical finder sprites, 489 per copy. The 46,158 pixels
outside them are ideal uniform black/white modules. A binary 33x33 module
matrix plus one copied finder sprite reconstructs all 160,083 RGB bytes exactly,
independently in Python and Node. This localizes unexplained gray detail to one
repeated sprite; it does not establish its origin or supply a decoding consumer.

S156 resolves native geometry behind the secondary merlon image. All three
original 49x49 finder bitmaps, including gray detail, are identical; their dark
masks are standard seven-module QR finders. The recolored attachment matches
that dark geometry at 16x scale. Its proposed 14x14 grid is a resampling of a
five-module light-square region, and eight cells have tied dominant colors:
72/60/64 requires red on ties; another fixed rule gives 64/68/64. Do not treat
those dimensions/counts as unique native data. Gray texture intent is unresolved.

S155 tests the entire 256-character filtered carrier as Bitcoin Base58Check/
WIF. Exact Base58 decoding round-trips, but yields 188 bytes / a 1,499-bit
integer, fails the four-byte checksum, and has the wrong whole-WIF size.
Independent Python conversion agrees. This closes only the complete-object
serialization reading; do not rescue it by slicing, checksum removal or a
different alphabet. No scalar/address candidate was generated.

S154 tests the published two canonical 256-bit coordinate streams as direct
ordinary Bitcoin keys. The exact S116 omissions retain 256 aligned controls;
their row/column 0/1 coordinates are separately packed in source order, MSB
first. Both raw scalars are valid; neither matches the fixed prize address in
either serialization. Independent Python public points/addresses agree. This
direct two-lane consumer is closed; do not repair it with bit/hash/XOR variants.

S153 traces the main-chat music forward to the exact public-post body, but
separates two later solver interpretations: #28292 supplies the first-official
label and #28305 explicitly guesses Decentraland. Neither comes from the
creator's original wording, and the forward lacks an original date/message ID.
No Slack payload or first-hint binding is recovered. Keep these interpretations
as conjectures; do not promote the known MP3 into this hint by medium alone.

S152 verifies an earlier public hint reference: #28961, April 22, 2019 UTC,
mentions a tiny Slack music-channel hint for the rabbit phase, before the
May correction. It supplies no media payload or identifier linking it to S79's
parcel MP3. Thus neither chronological order nor both being music identifies
the later first-hint referent. Do not hash the announcement or equate unknown
Slack content with HASHTHETEXT without a source link.

S151 corroborates the early giveit=givetit correction in three unedited public-
chat records, earliest May 18, 2019 UTC / May 17 local. The announcement scopes
it to Phase III and one extra character between three answers. This strengthens
S57's historical wording evidence despite the main copy's 2025 edit, without
choosing the later first-hint referent or authorizing other typo repairs. The
public-chat source is compared by wording/author, never by cross-chat IDs.

S150 tests one concrete endpoint consumer: the canonical literal SHA-prefixed
endpoint, exact uppercase operand, SHA256 once, digest as an ordinary Bitcoin
scalar against the prize P2PKH address in both serializations. BTCSEED plus
explicit key-format reply #20223 supplies the previously missing consumer.
Node and independent Python curve arithmetic agree: neither address matches.
No scalar/digest or derived addresses are published. This exact reading is
closed; do not add casing, word-expansion or hash-chain variants to rescue it.

S149 finds self-contained evidence for the narrower offline-solvability claim:
creator-attributed #16624 embeds both its question about available knowledge
and the negative answer to internet being required. That attribution does not
depend on recovering #5715. Earlier #9639 is adjacent to a matching question
but has no explicit reply edge. Neither statement inventories inputs or supplies
a decoder; the lost parent stays unknown and does not block that limited claim.

S148 checks an alternate public export and a missing-message supplement for
S147's absent questions. The alternate file is a different chat: eight of nine
target integers collide, but none is a recovered parent. The two exports share
45,688 numeric IDs, so joins must use chat identity plus message ID. The
12-record supplement supplies none of the nine targets; #5715 remains missing.
Do not repeat these sources or substitute a colliding community-chat message.

S147 audits explicit reply coverage for all 492 creator-attributed records:
151 have a parent field; eight immediate parents are absent, and one further
chain reaches a missing ancestor. Thus 142 chains reach an exported root and
nine do not. In particular #5717's internet/offline remark points to absent
#5715; do not invent that question or treat it as a defined solving operator.
No-parent fields and absent referenced messages are distinct evidence states.

S146 independently reads the original poster QR: its complete 73-byte payload
is the public explorer URL for the known prize address, not new key material.
The full poster, specified crop and bordered crop all agree under ZXing-C++;
the tight crop works with this decoder, so a missing-border failure is not
universal. No URL was followed, and no QR padding/steganography claim is made.
This visible-payload provenance check is complete; do not repeat it.

S145 independently checks the community's mislabeled scalar-2 oracle vector:
its claimed address actually belongs to scalar 3. Python field arithmetic from
SEC 2 generator parameters and the unchanged local Node helper agree on both
public points/serializations; 12 recognizer matches and 12 adjacent-scalar
rejections pass. No local oracle bug or candidate rerun is indicated. These
are public software controls, not puzzle-derived keys or a new decoding rule.

S144 independently tests one residual-order model after the sole-Z prefix,
with original 256-object row labels and payload shuffled only within aligned
B/C/D/E classes. Node/Python agree on statistic 350.7997228465978; 6/10,000
bounded shuffles reach it, plus-one reference p=0.00069993 (MC SE 0.00026446).
This supports nonhomogeneity under that fixed conditional model, not a decoder
or key. No other cuts/nulls or community key-search negatives are inherited;
do not repeat or expand probability tests to obtain a smaller result.

S143 verifies the July friend-context hint and its dating: creator-attributed
#66573 is followed 22 seconds later by #66574's explicit hint label, with no
reply parent. Although that label was edited August 24, an unedited August 8
copy already quotes both texts; a July 16 direct reply already calls it a
close-friends hint. The separate secret-in-my-head remark replies to an
inspiration question. No exact public operand, required private fact or
cryptographic consumer is specified; do not invent a biography/password sweep.

S142 tests the explicit raw-stream prime-sieve claim as bytes: deleting the
104 prime-numbered positions through 570 leaves 661 characters under either
origin, but neither retained stream equals DBBI91+FAED570, nor does its removed
stream equal the binary marker. First differences are at zero-based output
indices 3 and 1. Do not repair offsets or promote matching lengths into a
verified transformation; this finite identity test is complete.

S141 completes the Genesis fixture chain: the immutable historical seven-part
recipe contains the exact canonical hex literal and its SHA-256 ASCII password
fingerprint matches the already accepted S16 gate. The retrieved LF README
matches S16's archive hash after explicit CRLF conversion. Cached OpenSSL
agreement is reused, not rerun. The community typo is separate from this valid
control; no transfer of the upstream recipe to final-stage locks is justified.
Source/fixture verification for this operand is complete.

S140 traces S138's spelling discrepancy into the actual community synthesis
script and three saved report records: its hex fixture has 0x48 where the
official source has 0x68, producing CHancellor. Its separately labeled display
variant does contain the correct Chancellor headline. This is an actual
fixture error, not just prose, but does not invalidate every branch. No
cryptographic negatives or exact canonical-hex coverage are inherited from
that report; do not rerun its broad synthesis without a justified consumer.

S139 resolves S138's historical code-line gap: the official Bitcoin Git commit
85de7d7c0cbb1e9aa311606644b697674c84f6f9 explicitly imports SVN trunk@133.
Its tree-bound main.cpp has the exact notebook hex literal after 4 at line
1616; its timestamp at 1630 matches the previously decoded 69 bytes. Node
and Python verify the Git blob hash and exact line. The source operand is now
verified, but no final-stage rectangle/prime/hash consumer is established.

S138 verifies a previously unaudited Genesis-source operand in the archived
Phase-2 notebook: reversing its unique long hex literal gives exactly 69
bytes and the conventional Chancellor spelling (C uppercase, h lowercase).
The proposed 3x23 rows match Discovery #46; #65's CHancellor spelling is not
this notebook's bytes. The primary page names raw data after 4 at row 1616,
but does not contain the hex literal; S139 now verifies its historical code-line
provenance. Do not inherit community rectangle/hash sweeps.

S137 independently transcribes the archived 2023 binary-hint screenshot from
pixels: all 1,288 digits / 161 bytes equal frozen Telegram record #8446, and
its reversed bitstream equals the cached decoded hint. Three fixed image
thresholds and two glyph classifiers agree. This closes an image-versus-export
provenance gap; it adds no new wording or password rule. Both remain secondary
copies, so identity/posting-time authentication is not established.

S136 resolves the source's previously ambiguous header conditioning by reading
the actual public method: it means BTCSEED plus the ten-letter reversed
carrier endpoint, not BTCSEED alone. All 1,024 allowed assignments consume
two H symbols and forbid H/H in the first ten pairs. Conditional specified-
location and anywhere fractions reproduce as 0.0561537% and 15.4423% over
the remaining 275 pairs. This diagnostic is complete; do not refine these
probabilities further or use the endpoint/marker as a key instruction.

S135 reproduces the unconditional specified-pair sole-Z fraction, but separates
it from noticing a sole Z anywhere. Under the fixed source-multiset/square
model, these are 0.0502056% and 14.3086%, respectively, with 285 possible
locations. This is a local reference distinction, not a global correction or
an instruction. Its explicit marker-conditioned variant is now S136; do not
multiply it with overlapping marker diagnostics or repeat this count.

S134 reproduces the published fixed-bag BTCSEED/KMODEST joint diagnostic
exactly, with source-coordinate conditions intersected before counting. The
markers share three decoded letters: 14 nominal letters constrain 11 distinct
decoded positions and 14 source positions. Joint reference fraction is
1.1297970270419482e-12; this is not a global discovery probability or an
instruction. Do not multiply overlapping marker criteria or repeat the count.

S133 closes S132's three unexamined old keys by solving the seven header
coordinate equations, with independent Python relational joins; no 8! search
is repeated. Across all eight header keys, only the canonical DBIFHCEGA square
matches the published ten-letter reversed endpoint; exactly two leave 256
carrier letters after I/O deletion. This verifies a conditional published
criterion, not its intended instruction or consumer. The eight-key audit is
complete; do not repeat it or hash the endpoint without independent evidence.

S132 verifies the expanded nine-letter Bifid header family without repeating
S5: the 322,560 previously untested orders add four BTCSEED matches to S5's
four, giving eight total. Only one newly passing key leaves 256 carrier letters
after I/O deletion; none has the published ten-letter reversed endpoint.
Its then-unchecked three old passing keys are now resolved by S133 above.
Do not turn the noticed endpoint into a hash/password instruction.

S131 independently reproduces Discovery #69's exact prime-sum reference
counts: 3,040 of 1,307,504 nine-yellow assignments sum to 479; 2,523 also
leave prime 5 blue. The original colors are URL ASCII parity, so these are
conditional reference fractions, not global discovery probabilities. Removing
blue weight 5 balances the sums, but both {5} and {2,3} do so; choosing one
prime is an added rule. Do not scan nearby sums or turn this into passwords.

S130 reproduces Discovery #76's source-preserving Bifid suffix, but proves
that the property follows automatically for every even plaintext cut: all
284 proper nonempty even suffixes retain the original source alphabet.
The cut after sole Z is not independently selected by that property. Do not
turn the audit cuts into passwords or treat an inverse identity as another
clue. The Z boundary and proposed cross-stage meaning still need a consumer.
S129 separately closes the stored alpha channel: both complete source images
have constant alpha 255. No transparency bit-plane search is warranted.

S128 checks the logical-cell origin in the established DBBI prime grammar.
Zero-based primality fails at the fourth source symbol i (logical index3,
requiring b/be); both cached one-based 83/84-cell parses remain valid. Python
independently confirms zero complete zero-based parses. This does not change
image-bit conventions or prefer either parse. Do not move the source start or
switch DBBI indexing to force alignment with the marked image cell.

S127 checks the short creator-attributed Oen addition in its actual anagram
context. OEN reverses NEO but swaps the final two letters of ONE; both candidate
referents are in the preceding sentence, with no explicit parent/object in the
creator remark. It does not uniquely specify a downstream reversal. No word or
permutation is used as a password; do not build another batch from this alone.

S126 tests one conditional X2SH layout: first nine fields as a 3x3 full magic
square and trailing 15 as every line total. It is inconsistent before guessing
any symbol: full magic requires total=3×center, but 15≠3×4. Exact Python ranks
confirm inconsistency; rows/columns alone remain a one-parameter family. Do not
substitute constants, reorder fields or change modulus to rescue that model;
the source itself does not prescribe this layout and X/Y remain unresolved.

S125 separately tests zero-based prime-bit clearing on the original URL spiral,
motivated by the first-or-zero and zeroing remarks. It clears 28 of 44 selected
bits, yields 24 printable seven-bit bytes but no gsmg route, and leaves the
already-zero marked bit 163 unchanged. Independent Python agrees. This is not
S74's one-based model or a DBBI convention change. Do not repeat either route
prediction, repair the output or turn it into a password without a new clue.

S124 tests one new literal reading of the verified in-front-of-your-eyes hint:
take each source symbol immediately before i in raw DBBI/FAED, then apply the
demonstrated decimal-integer byte codec. Outputs are 2 and 32 bytes, neither
meaningful text. The exact 32-byte scalar also misses the prize address in both
public-key forms. No AES passwords or variants generated. Do not repeat or
repair this extraction without a different source-backed rule.

S123 verifies a Bifid coordinate-label symmetry: all 120 simultaneous row/column
permutations preserve the entire 570-letter output, while the source narrative's
K coordinate takes 20 distinct pairs. Plaintext recognition therefore does not
alone select numeric coordinate wording. A separately specified canonical square
and labels could still legitimately do so; this is no rejection of that convention
or change to S5's different key-family statistics. No words/passwords generated.

S122 tests the creator-attributed Infrared remark's adjacent red/color context
on the established original coarse grid. All eight red bit planes collapse to
three unique masks; planes 6/7 reproduce only the known URL, others yield no
gsmg route under the fixed polarity. Independent Node/Python hashes agree.
No URL probes or passwords were generated. This does not prescribe an infrared
operator or exclude fine overlay pixels; do not repeat these coarse red planes.

S121 checks the separate creator-attributed R/A/B example (#6913): its explicit
18/1/2 values agree with A1Z26 and produce 21 by sum or 1812 by concatenation.
S48's explicit April-first reply chain targets #6884, not #6913. Ten explicit
descendants of #6913 contain no creator clarification. Retain the actual example
without treating the date as a verdict or its numbers as bit lengths/operators;
no object/consumer rule is specified and this context check should not repeat.

S120 strengthens #8000's wording provenance: its full current body appears in
two unedited 2024 export records (#29342 forwarded, #30086 pasted with attribution),
both predating the original's 2026 edit stamp. Exact Node/Python comparisons
agree. This corroborates pre-2026 wording within the export, not exact 2021
text or platform edit semantics. The hint still does not specify I/O deletion
or a consumer. Do not repeat the quote comparison or treat the late edit alone
as evidence that the wording was invented in 2026.

S119 searches the 492 creator-attributed export records for ten literal deletion/
input/output terms and traverses all explicit descendants of the sole match,
the known #8000 prime/zeroing hint. Ten direct replies and 22 total descendants
contain no creator-attributed clarification. The hint names no I/O, source
object, Bifid/Base58 consumer or zero representation. This bounded evidence gap
is not proof of absence elsewhere; do not repeat this literal/reply-tree search
or invent another consumer without a different primary record or justified rule.

S118 tests one conditional consumer of the filtered object: source-order 16x16
A1Z26 rows/columns followed by direct printable ASCII. All 32 margin values
exceed 127 (rows 134..237, columns 156..259), independently confirmed in Python.
This excludes that codec even under row/column permutations or rotations, not
the object or all matrixsumlist readings. No passwords were generated; do not
add modular repairs or repeat the direct-ASCII composition without a new clue.

S117 translates the I/O filter back to source columns: I removes CD×GI half-
pairs, O removes GI×AF. Even fixing the full control stream, header and deletion
positions leaves 2^29 compatible raw sources; allowing insertion positions gives
an exact 26712045967327722367195472478181785600 preimages in the stated model.
This is loss/ambiguity accounting, not a randomization test or rejection of
intentional hashing. Do not enumerate those inputs; require a defined consumer
or accounting for the discarded symbols before a reversible-encoding claim.

S116 reproduces the published I/O-filtered Bifid carrier exactly: 285 letters
minus 13 I and 16 O gives 256 symbols over 23 letters, SHA-256 1740b55b...9f35.
Length alone does not select I/O: seven letter pairs remove 29 symbols. Base58
membership follows from deleting its two excluded uppercase letters; using that
as a rule still needs an independent encoding clue. This is a 256-symbol object,
not an established 256-bit seed. Keep it private and do not repeat the filter
or launch a reshape/Base58/key sweep without a source-backed consumer.

S115 completes S114's numerical follow-up: 40 new padding-class representatives
fail PKCS#7 in both Node and independent OpenSSL; the remaining class reuses
S96. Thus **only drop 1168** (the already verified drop-last case) pads among
all 1,161 header-valid variants. The numerical claim reproduces, but S114's
dependencies still limit the uniqueness inference. No new plaintext or key.
Do not repeat these representatives or their class members; return to a new
independently supported source/encoding constraint.

S114 audits a newly sourced single-byte-drop claim for the constructed Chain4
envelope. Its 1,161 header-valid deletions have only **41 distinct padding
dependencies**; 1,121 share the same salt/final two CBC blocks. For 1,137 late
deletions the entire first plaintext block, hence its marker, is fixed. A joint
padding-plus-marker independence argument is therefore invalid in that family.
S115 has now completed the count using one representative per signature and
the cached S96 class. Do not repeat those tests, expand masks/passwords/offsets,
or treat the prefix as a new independent observation in the late-drop family.

S113 reproduces record #66722's first-98-letter / seven-by-seven extraction;
its published reversed-row hash uses lowercase ASCII. That row depends only
on original decoded positions 1,3,...13, including three noticed-header letters.
Sixteen valid source changes remove the sole Z while preserving the row, so
the marker is not a rule selecting the row or reversal. This does not disprove
an intended 98-character window or establish statistical independence; require
a source-backed operation using the remaining information, not another hash.

S112 quantifies S111's residual local rail evidence: conditioned on its noticed
six-letter target at 21 and the original DBBI symbol counts, a borrow run of
exactly seven starting there has exact reference **189906/592620 = 0.3204516**.
The VIC-width rail is entirely fixed by M91. This does not quantify uniqueness
of the long run elsewhere or global discovery significance; do not treat the
word and rails as independent confirmations or repeat this conditional count.

S111 reproduces record #66722's exact DBBI minus historical VIC-instruction
construction and both bit-rail hashes. Its claimed six-letter phrase appears
at offset 21; a seven-one borrow run and longest nine-one VIC-width run also
start there. Six borrow bits are mathematically forced by the noticed phrase
and the source alphabet, so they are not independent confirmation. No final
phrase, password or key is authenticated; require a separate rule before the
source's admitted interpretive 7x7/reversal/coordinate continuation.

S110 reproduces only the final positional link in the claimed RX/1169/CIPHERS
chain: CIPHERS starts at one-based character 1169 of S21's known upstream text.
Literal RX in the paired known ciphertext occurs at 68 and 1237, not 1169.
The original attributed RX hint and derivation remain missing; no consumer rule
for the Bifid payload follows from recognizing this upstream word. Do not repeat
literal-location tests or sweep numeric interpretations of RX.

S109 reproduces the community control/carrier framing of the existing Bifid
output: remove BTCSEED and the sole Z at original offset 97 to obtain 45
carrier/control pairs followed by 236 control/carrier pairs. The orientation
change follows from the known even-position restriction and deletions; it is
not independent semantics. Original aligned pairs have only 81 reachable
states (80 excluding Z), rather than 96 freely available states. Require an
independently sourced operation consuming the information; no base-96 search.

S108 tests a distinct codec on L11's already-defined prime-stripped payloads:
concatenated per-character decimal printable ASCII, rather than whole-integer
bytes. Both 60/61-digit streams have zero complete parses and stop at digit
offset 28; independent Python agrees. No passwords or decryptions were added.
Do not repair the failed prefix or repeat this composition.

S107 is complete: the exact count-preserving reference for the DBBI prime
grammar is **1700591092742755895300 / 109668447404090348782869003607466102100**,
approximately **1.5506658e-17**. Determinization counts ambiguous source strings
once. Independent Python verifies all 1,499,663 saved recurrences and finishes
the final 5,314 states with the same count; short exhaustive fixtures also pass.
This is strong fixed-model evidence of structure, not a global discovery
p-value, sign mapping, message or prize key. Do not repeat the completed count
or S2 shuffles. Next require a separate source-backed semantic constraint on
the prime-coded values or the remaining FAED encoding.

S106 traces issue #87's two quoted anchors to the already reproduced upstream
Architect text. They occur there at normalized offsets 1089 and 472, and are
absent directly in Chain4 under the stated normalization. The issue's L4 label
is ambiguous: do not equate it with Chain4 or use familiar upstream wording as
independent evidence of a newly decoded layer. No further quote/password sweep.

S105 derives exact source conditions for the noticed Bifid BTCSEED header:
leading FAE, midpoint AIE, and two first-row memberships. The already visible
FAE accounts for three required letters. A fixed-model, count-preserving
reference conditioned on that prefix is 0.0003826674, versus 4.41168e-7 without
conditioning; neither is a global discovery probability. Do not count the FAE
prefix twice as independent evidence or repeat this header audit.

S104 establishes a conditional constraint on the existing Bifid reading: with
the frozen source-derived S5 square and source offset zero, only period 570
among 1..570 preserves the noticed BTCSEED prefix. Python independently agrees;
all 570 models round-trip exactly. Larger periods are the same single-block
case. This narrows that model's period but neither authenticates intended
Bifid nor supplies the remaining plaintext; do not repeat the period audit.

S103 independently scans all 61,798 exported message texts for `secondanswer`
and `second answer`: six matching records, none creator-attributed. The earliest
observed current text is an edited 2025 solver critique, with an explicit reply
correctly distinguishing concatenation hashing from per-token digest XOR.
The linked solver announcement identifies the shared community repository;
this is no creator instruction. Return to a new source-backed DBBI/FAED encoding
constraint; do not repeat this corpus search or the completed recipe audits.

S102 audits issue #123's unspecified BIP39 checksum rejection. Standard 32-byte
entropy has no stored checksum; encoding adds 8 checksum bits to make 24 words
(264 bits). All 70 source-offset blocks round-trip as entropy by construction,
verified against 24 published vectors and independent Python encodings. Neither
that encodability nor the issue's unspecified 0/35 test authenticates or rejects
an intended seed. Require an explicit representation before further key work.

S101 reproduces the published Chain4 246/905-byte split checksum and entropy
numbers, but controls their unequal sample sizes: the observed 0.63983-bit gap
is typical of count-preserving shuffled bytes (4,900/10,000 at least as large).
IID uniform bytes already predict a 0.63672-bit empirical entropy gap at those
lengths. Do not treat this entropy difference alone as a structural boundary
or key-operand gate; independently specified field semantics are still needed.

S100 reproduces issue #56 comment 5285528019's alternative seven-token XOR
exactly, replacing `yourlastcommand` with the actually observed audio text
`HASHTHETEXT`. Its reported XOR value matches independent Node/Python derivation,
but its raw 32-byte result fails Cosmic AES-256-CBC PKCS#7 under both supported
EVP digests, independently checked with OpenSSL. Do not repeat this exact
raw-password/target combination or expand it into an encoding sweep.

S99 checks issue #56's claimed readable output against the exact S55 binary
fingerprint it names: its three fully quoted lines are absent, including ASCII
case folding, in independent Node/Python searches. The issue supplies no exact
additional transform that reproduces them. This rejects direct inclusion only;
it is not a general exclusion of further layers. Do not inherit its funding or
solved-status narrative as cryptographic evidence.

S11 now supplies the raw public Telegram export locally, with a verified Git
blob hash, for bounded source-context checks. Prefer original record context
over another recipe from a later digest. S12 has now checked #1837 and
#5966/#5969: the negative pair is supported as game coordinates, while the
specific small-prime set and 14x15 dimensions came from solvers. Do not reuse
those as creator-prescribed cipher operands. S13 has now inspected attachment
#8310 and its direct attributed endorsement: the compatible mirror shows a
Cosmic Duality title and star-filled yin-yang motif. S14 independently matches
the design to a Time-Life volume via its library cover/catalog; exact printing
and any need for book contents remain unestablished. Do not pursue a game-name
or book-text password without another source constraint. S15/L7 now tests
zeroing prime-marker cells in both complete DBBI parses, then the known decimal
codec and defined password representations: no text or AES gate opened. Do not
repeat that family.
S71/L17 composes that fixed prime-cell zeroing with matrixsumlist instead:
all 14 exact rectangles across both parses give 28 sum vectors, one passing
the existing printable/four-alphanumeric text filter. Its exact text and
single SHA256 form both fail all four envelopes under both KDF digests.
Do not repeat this composition or repair its rejected vectors into words.
S16 now authenticates X2SH in the actual live upstream
plaintext and reproduces the next solved gate without assigning X/Y. That
shows the block can remain unused on the known route, not that it is irrelevant
later. Before testing any numeric interpretation, independently justify each
operand from its actual riddle/object; retain X/Y as unresolved. Do not treat
inherited H=42 or Q=82 assumptions as explicitly written source numbers, or
start another broad permutation sweep merely because the prior family failed.
S17 independently supports S=32 and the B-riddle's Intel product identity;
B=-16 still depends on the explicit i5->5i wordplay model. S18 supports the Q
identification and the conditional I,W -> 8,2 keyboard reading using a firsthand
interview and a primary layout diagram. Do not recheck those unchanged sources.
S19 now audits H's restrictive wording and historical sign/coordinate claims.
The creator-attributed standalone 42 is not explicitly linked to H; the later
coordinate recipe substitutes B=25 and cannot reproduce the B=-16 model.
Do not repeat that provenance search or optimize operands to fit an address.
Return next to priority 1's DBBI/FAED structure, using the existing S2-S6
artifacts to choose a new encoding constraint. H/X/Y and the sequence's
downstream role remain unresolved; no complete tuple is established.
S78 checks issue #106's claim that the hash-delimited table was creator-
confirmed unused. The two quoted February 2021 statements match export #5789,
a solver summary from a different account; no direct creator-account match
or explicit creator reply to it appears in the export. This does not settle
the table's role or exclude missing evidence. Do not discard it as an author-
confirmed red herring on this source alone, or assign its unresolved operands.
S55 reproduces issue #103's specific XOR/MD5 and 103x103/base38 construction,
including its four signed tail numbers, but this does not solve the riddles
independently. Seven discarded bits are not all zero; 68 bytes is the maximum
size implied by 103 base38 digits. Neither selected scalar matches the prize
address. Do not adopt its X/H/Y/Q assignment or repeat that exact recipe.
S56 measures the fixed recipe against 2,000 bit-order controls with identical
one/zero counts: 616 have valid base38 digits and 615 also yield 68 bytes.
Those range/length properties are common under this conditional null, not
independent authentication. Do not optimize the frame or search control keys.
S66 verifies the ownership signatures in issue #121: both are valid for
exactly the publicly reproducible S55 component keys, with tamper rejection
and recovery-header checks. Neither signed address is the prize address.
This does not prove the puzzle solved; do not confuse signature validity on
those component addresses with possession of the prize key.
S68 conditionally tests those exact public components as XOR shares or
additive scalar shares. Neither reconstruction matches the prize in either
public-key compression form. No source establishes a share scheme; do not
expand arbitrary key combinations from these unverified intermediate bytes.
S69 checks a literal nested-envelope reading of issue #88 in the reproduced
4f7a1e4e binary: neither Salted__ nor its quoted salt occurs anywhere. The
described span fits but is not that envelope. The issue leaves cc/extraction
ambiguous, so require an exact artifact and rule before nested-password tests.
S75 checks a distinct source gap: the historical itch.io listing returns 404,
while direct Salphaseion/poster/grid responses on December 3 return 200 and
exactly match prior snapshots. The handoff no longer advertises live comments
at that listing. Do not infer puzzle-path loss from the auxiliary link failure
or repeat these unchanged source checks without new availability evidence.
S72 follows the separate explicit XOR rule in issue #108: the published
eight-byte mask produces the claimed envelope/salt from that span, explaining
S69's literal absence. The mask is exactly the header-forcing value, a property
constructible for any such span; format alone does not authenticate a layer.
Do not promote it to a canonical target or start a nested-password sweep.
S96 reproduces one specifically published downstream checksum using the full
32-byte community password, whose first 15 bytes match S53. Raw bytes/MD5
yield 1,151 binary bytes, hash e4269ed5..., independently matched by CLI KDF
and AES. The remaining 17 password bytes were supplied by the public recipe,
not derived here; no structured text/key or prize match results. Reproducing
that checksum does not authenticate the mask, upstream chain or solved layer.
S98 now reproduces the public WIF-password step on phase32end: MD5 yields
79 bytes independently matched by CLI. Its final 15 bytes and the prescribed
two bytes of S55's output complete all 32 bytes of the S96 password exactly.
Thus those components are computationally reconstructed, not merely copied;
their field meanings, selection rule and creator intent remain unverified.
Neither of the two source-designated new scalar slices matches the prize.
S97 separately confirms the published literal +- marker exactly at byte zero,
once, in that frozen result. Its claimed 35x32-byte partition leaves 31 bytes
automatically from the fixed length; the cited source supplies no independent
header/operand width schema for the remaining 29 bytes after the marker.
The marker is a real binary observation, but neither it nor the forced size
partition authenticates a solved layer or justifies arbitrary block/key searches.
S89 audits the distinct New Year record #53342: 77 canonical source-order ASCII
bytes, encoded word spaces, quoted tiny-hint label and literal terminal <3.
There is no extra unencoded Unicode/spacing channel; #8446's reversal is not
needed. The exact tiny-hint semantics remain unresolved; do not infer below-
three indexing or hash greeting/date variants without a separate instruction.
The #8446 binary hint is an unspaced 161-character string,
not seven explicit fields; do not present a seven-key/XOR recipe as its text.
S48 checks the separate door tuple {1},{4},{21}: it matches its April 1, 2021
posting date, and a creator-attributed direct reply to a validity question
invokes April first. Do not use that tuple as numerical cipher operands.
The later primes/zeroing message has no explicit link to that tuple; the
2026 hidden-door remark replies to a social/laptop conversation. Neither
provides a new numeric instruction for DBBI/FAED.
S80 separately checks the May 2020 half-prize/second-door remark (#3923): its
wording is speculative, within a prize-halving discussion, not a report that
someone opened the door or a rule splitting private-key material. Unedited
creator-account records #5069/#8364 explicitly describe recurring prize
reductions at Bitcoin halvings. Retain the door as unresolved; this context
does not exclude additional wordplay, but supplies no cryptographic operator.
S49 traces the explicit yin-yang milestone remarks: the 2025 attributed
not-yet-reached assessment follows the 2022 cover acknowledgment. Recognizing
that cover alone does not establish a solved yin-yang layer. Same-day/two-hour
claims are expectations, not decoding rules. The 2023 all-info reply has an
explicit URL/brute-force question as its context, but does not unambiguously
say no additional URL exists. Require a reproducible gate or transformation.
S22 also checks the paired literal shabef directives on the live-page snapshot:
their common bef->256 prefix supports an operator reading, but anstoo does
not establish a value named secondanswer or a discovered first/second pair.
The handoff's formerly definitive token claim is corrected. S23 traces the
first-piece discussion to #1710 through an explicit solver reply; adjacent
creator comments support the initial-piece context without explicitly naming
the later directive's referent. L9 tests hashing that full hint in two defined
forms: no hit. Do not repeat those forms or expand hint aliases without a new
constraint. The first-hint referent still needs an independent link before
deriving new answer combinations; do not hash interpretive labels again.
S94 attempts an independent early source through the inherited itch.io link:
two bounded CDX queries return empty arrays; the availability API returns 502.
No historical content or first-hint referent is recovered. The pinned README
does not contain an itch.io link, so the handoff now labels that URL inherited,
with creator provenance unverified. Do not confuse an empty scoped index or
gateway error with proof that no historical page/capture existed.
S57 checks earlier hint context: current creator-account keyword matches
include a May 2019 typo-bypass record before the January 2020 roses record.
Five of six context records have later edits, so creation time does not date
their exact wording. An unedited May 2019 T-correction acknowledgment supports
earlier hint context, but neither record is explicitly linked to the page's
first-hint directive. Do not choose a referent or passwords by chronology alone.
S58 supplies separate documentary context: the pinned community README,
declared May 2021, exactly matches all 1,075 compact source characters and
current roses wording, including the disputed small-blob J/s positions.
Git object identity is verified; the date is declared metadata, not an
independent timestamp or proof of every historical creator-page response.
S63/L16 tests one explicit conditional model rather than choosing a referent
as fact: take the roses hint's terminal line as last command, then SHA256 its
exact or lowercase-letters-only form. Both new passwords fail strict padding
on all four documented target assemblies under both KDF digests (16 decryptions).
Do not repeat these forms or broaden terminal-line variants without new evidence.
S37 now traces ASCII 127 to a direct creator-attributed reply (#32613) and
verifies DEL in RFC 20. The solver first-hint/last-command/DEL proposal (#25419)
predates that reply by months; no explicit target or deletion rule follows.
A DEL-based model needs a concrete rule/independent prediction, not a literal
127/DEL password or an assumed instruction to delete index 127.
S43 connects the marked FE gray channel to DEL by eight-bit reversal
(254 -> 127), a relation also juxtaposed by a later solver record. Its one
concrete marked-bit deletion test produces invalid UTF-8, not another URL.
This does not establish an intended image/DEL operator or justify more route
mutations; a different use of the relation needs an independent prediction.
S74 tests a distinct direct-route model on the first piece: clear one-based
prime indices in the existing URL spiral, preserving all framing. Its first
byte becomes a non-whitespace control, so it is not a direct route. No URL
request or password was generated; do not repair the bytes to force a path.
S51 tests a new cross-image prediction: the larger poster preserves the FE
patch as one filled 75x75 rectangle, exactly three times the small image's
25x25 bounds. The marked cell's inset interior is entirely FEFEFE. This rules
out a small-file-only artifact, but shared image ancestry prevents treating
the two files as independent evidence of intent or of a DEL operation.
S45 checks the adjacent FE-guys remark: its context is frontend/backend route
handling, and FEFE is supplied by a solver, not an explicit creator colour
instruction. Current /puzzle poster and /PUZZLE linked grid have identical
196 logical cell classes and URL payload; do not infer a new path from case.

S83 identifies a distinct scene-specific source pointer: unedited creator-
attributed #8516 explicitly replies to solver clip #8515 about a passport's
expiry. The comment gives no numerical date; the named clip is omitted from
the export and absent by exact filename from the checked complete archive tree.
Do not guess a movie date or connect the adjacent Hope remark by inference.
An identified copy of that specific scene is needed before a numerical test.
S84 directly inspects a credited film-frame reproduction: its expiry field
reads 11 SEP/SEP 01. This supplies a visible date in that reproduction, but
does not recover or identify the exact omitted Telegram animation, authenticate
a puzzle operand, or provide an operation. Do not start date-format guesses.

S85 separately inspects a metadata-compatible archive animation for #8358's
explicit reply to the theory-of-everything comparison. All seven frames show
a reaction caption, not a scientific formula. The size/dimensions match, but
no export hash proves the renamed file's identity. The edited #8354 remark
does not identify a particular theory or cipher; do not launch physics-word
sweeps from this context alone.

1. Use the verified creator-hosted source snapshot to study the unexplained
   91-letter dbbi and 570-letter faed runs and their relation to decoded clues.
   Source authentication is complete for the two page blobs: direct PowerShell
   HTTP retrieval works even though browser fetch failed. Do not spend another
   run reconfirming ciphertexts or repeating the simple adjacent-order audit.
   S4 independently confirms that FAED's last 32 symbols omit e and g, and
   quantifies the restriction against all 36 omitted-pair alternatives. Keep
   the full prefix and tail; seek an encoding/generation explanation for that
   boundary rather than assuming the entire run is uniform noise or plaintext.
   S77 extends that control family to every contiguous window as well as every
   omitted pair. The original final 32-symbol e/g-free interval is still the
   strongest observed window, but 206/10,000 count-preserving permutations
   reach its score somewhere (about 2.07% smoothed), versus S4's suffix-only
   0/10,000. This selection correction weakens the statistical argument for
   an intentional boundary; neither control establishes intent or plaintext.
   Do not repeat either fixed null or present S4's frequency as position-adjusted.
   S44 checks discarded source formatting: the entire first textarea is one
   hard line with exactly one ASCII space between every compact character.
   The 538/32 boundary has no special gap or row delimiter; both textareas
   reconstruct losslessly from compact content and fixed formatting. Do not
   infer authored matrix rows from responsive visual wrapping.
   S46 tests crossing the DBBI/binary-word boundary under the unchanged prime
   grammar. Both seed parses give blue at prime cell 89, where the image's
   24th marker is yellow, and fail at cell 97. Do not repeat direct continuation
   into matrixsumlist. The grammar permits a short extension, so it does not
   independently identify the precise 91-symbol endpoint. A missing-marker
   repair needs an independently specified source object or operator.
   S81 compares the authenticated Architect numerals 23/16/7 with the two
   complete DBBI parses. Only the 84-cell parse has 23 prime markers, 16 b
   and 7 be; the 83-cell alternative has 23/15/8. However, the source says
   over twenty-three and and/or, and never maps its categories to markers.
   This is an exploratory numerical concordance, not a literal count mandate
   or a reason to test the counts as passwords. The two parses differ only
   in the final source be: one marker, versus b at cell 83 and e at cell 84.
   S93 checks the screenplay provenance: 23/16/7 were already the original
   film's selection counts; the rewrite replaces category nouns and adds
   qualifiers. The prime word also predates the puzzle. These facts do not
   negate the DBBI concordance, but prevent treating the numbers as newly
   introduced or self-sufficient inventory/layout instructions.
   S82/L18 tests one explicit conditional use of seven with matrixsumlist:
   signed 84-cell DBBI as seven rows of 12, row sums concatenated in signed
   decimal, then one SHA256 hexadecimal password. The one new candidate fails
   strict padding on all four assemblies under both digests (eight decryptions).
   Seven rows remain an assumed interpretation; do not repeat this exact model
   or vary formatting/dimensions merely to repair the negative result.
   S90 verifies ownership in the separate 7x12 column-sum/mod26 construction
   that starts HILL. All 91 source characters are already consumed, including
   the final e in column 12's sum 42. Reserving it changes Q to L; it is not
   leftover material. Changing the known prime-73 sign mismatch to the poster
   value changes the leading H to X. Neither reuse nor sign repair is implied.
   S91 tests the eight-letter remainder as two four-letter worked-example
   fields for a standard 2x2 Hill key, A=0 modulo 26. Written order admits
   four keys, all singular and each unable to represent the complete FAED;
   reverse direction admits none. Full enumeration and mod2/mod13 constraints
   agree. Do not append an extra e, shuffle fields or change conventions to
   repair this failed interpretation.
   S92 quantifies the noticed HILL prefix within the fixed-frame sign model:
   the last L is fixed, and the prefix is equivalent to +61 and negative
   2/3/37/73; prime13 is invisible modulo 26. Exactly 18,564/245,157 assignments
   preserve HILL, with 287 also summing to 101. This is not four independent
   random letters or global significance; do not mine these sign assignments.
   S59 audits the signed-sum equality without changing source values: 1,948
   of 245,157 sign assignments with the 84-cell parse's seven positive markers
   total 101 (0.795%). The 83-cell model cannot total odd 101 by parity.
   This conditional, post-selection frequency does not identify a unique sign
   rule or authenticate a layer. Do not use alternate assignments as passwords.
   S70 evaluates color alignment and sum under one shared conditional null:
   86 assignments reach the observed alignment score, 1,948 sum to 101, and
   only the actual assignment satisfies both. The joint frequency differs
   from multiplying marginals; selection of the model/statistics prevents
   interpreting this as a globally corrected significance or a solved layer.
   S62 counts all complete contiguous partitions of those fixed signed
   vectors into direct ASCII sums: neither parse can yield an all-letter
   output of four or more characters. Total 101 also bounds any lossless
   grouping to at most three printable characters. This is not a rejection
   of numeric passwords or modular encodings; do not repair sums to force text.
   Do not repeat the same suffix permutation test without a changed hypothesis.
   L4 has tested full FAED/prefix538/tail32 as literal or numeric password
   material, raw/hashed and forward/reversed, without a verified hit. Do not
   repeat that family; another attempt needs an additional encoding constraint.
   S5 reproduces the Bifid BTCSEED prefix, but explains the alternating
   four-letter channel as a deterministic property of that transform. Neither
   is a verified solved stage. Further work on that reading must make an
   independent prediction or open a target; do not repeat the key-order scan
   or use its forced channel structure as independent confirmation.
   S76 traces the fixed whole-period model's dependencies: the e/g-free final
   32 source symbols constrain column-coordinate pairs in decoded positions
   506-569 (zero-based), disjoint from every input to BTCSEED. All 256 single
   tail-symbol substitutions preserve that header, including 64 that break
   the e/g restriction. The prefix therefore does not algebraically force the
   tail statistic. This is not statistical independence under S4's fixed-count
   null or authentication of Bifid; do not turn these mutations into passwords.
   S64 tests the distinct first-occurrence nine-letter key DBIFHCEGA as a
   3x3 Hill encryption matrix modulo 26. Both A=0/A=1 conventions are
   noninvertible, and FAED has impossible ciphertext triples even if singular
   maps are allowed (123/190 or 85/190); row/column notation does not repair it.
   Do not permute that key or change the modulus merely to restore feasibility.
   S65 excludes standard single-square Playfair on the unchanged streams,
   independently of the key: DBBI has odd length and six identical aligned
   pairs; FAED has 37, starting with GG in its third pair. Standard Playfair
   cannot output identical-letter digraphs. Do not search its square keys or
   repair ciphertext framing without a separate source constraint.
   S47 combines S4's fixed 538/32 boundary with the same Bifid square:
   decoding the two fields independently loses the BTCSEED header (only its
   first letter matches). Do not repeat that segmentation or sweep periods
   to restore the noticed header. The tail statistic and header cannot both
   support that specific independent-field model.
   S38/L14 uses the fixed first-nine S5 square positions as base-nine digits
   and converts each complete run to minimal integer bytes: no direct text/key
   structure and ten password representations all fail padding. This differs
   from S20 blockwise trit packing. Do not repeat or vary the key/radix without
   a new constraint; the public label canonical is not creator authentication.
   S50 separately tests the zero-absent alphabet as values 1-9 with the
   whole-stream recurrence N=9*N+digit, keeping source order and no Bifid key.
   Both outputs fail UTF-8 and recognized-key checks. This exhausts that fixed
   direct model; do not add alphabet/radix variants or hash its binary output
   into password batches without a further source constraint.
   S61 tests literal four-bit packing of the original a-i=1-9 digits,
   distinct from whole-integer conversion: DBBI has an unmatched nibble and
   full FAED yields 285 bytes, invalid UTF-8 and no recognized key. Do not
   repair framing, vary labels or hash those bytes without a new constraint.
   S24 tests a distinct payload prediction: read that forced channel's actual
   2x2 coordinates as bit pairs. Its 71 bytes fail UTF-8/key checks and leave
   trailing 11, contradicting a direct zero-filled byte model. Do not repeat
   this fixed mapping or expand bit-order/alphabet variants without a clue.
   S39 uses the newly traced ASCII-127 remark to test seven-bit packing of
   that same fixed channel: 81 characters, 18 non-whitespace controls, no DEL,
   residual 011, no recognized key. Do not repeat seven/eight-bit packing or
   expand offsets/alphabets without an additional instruction.
   S67 separately joins both existing Bifid channels into fixed two-bit and
   five-bit fields, preserving their order. The 285 resulting codes include
   62 non-whitespace controls and no recognized key; seven-bit UTF-8 validity
   is forced. Do not swap fields, add encodings or hash the unstructured output
   into password variants without another source constraint.
   S41 separately tests raw FAED order as fixed one-bit-per-label data: all
   512 maps in 7/8-bit character framing, none wholly printable or >=95%.
   Every label occurs at an eight-bit MSB position, so strict ASCII forces
   all-zero data. Do not repeat this raw-order binary-label family.
   L8 tests exact reuse of S21's Beaufort key on both full letter runs,
   uppercase/lowercase and raw/hashed: eight passwords, no padding-valid hit.
   Do not repeat that reuse family without another source constraint.
   S88 tests a different fixed cross-stream model: full raw DBBI digits as a
   repeating key, full FAED digits as ciphertext, Beaufort modulo 10 from phase
   zero, then the known decimal-integer byte codec. Independent Node/Python
   implementations agree on 237 bytes, invalid UTF-8 and no recognized key.
   No derived password is generated. Do not vary key phase, direction or modulus
   to repair that result; DBBI's key role is still an unproven hypothesis.
   S20 tests the natural nine-symbol -> paired-trit -> five-trit-byte reading
   with alphabetic/DBBI key orders and both coordinate orientations: all four
   outputs fail strict UTF-8 and contain no recognized key material. Do not
   repeat those direct models or expand permutations without another clue.
   S31 rules out complete standard fixed-bijection Morbit on FAED without a
   key search: every label doubles internally, so whichever label means xx
   forces forbidden xxxx separators. All 9! mappings are covered by this
   obstruction. Do not enumerate Morbit keys under the unchanged model.
   S32 independently excludes complete fixed-label Pollux with Morse units
   up to eight symbols: all 512 separator-label subsets either create xxx
   or force a nonseparator run of at least 19. Do not search dot/dash keys
   for this unchanged model; any transposition/segmentation needs another clue.
   L5 now directly gates the full S5 transform, its prefix-stripped remainder
   and alternating channels as raw/hashed passphrases, without a verified hit.
   Do not repeat that construction or treat its one binary padding hit as proof.
   S10/L6 validates the historical VIC checkerboard on the actual decrypted
   phase3.2 number, then tests direct reuse on DBBI/FAED. All eight resulting
   password variants fail the AES gate. Do not repeat this direct board reuse;
   another board, zero insertion or transposition needs source justification.
   S35 distinguishes per-character decimal ASCII from the known whole-integer
   codec. Neither raw numeric run can be fully tokenized into unpadded codes
   32..126 (DBBI stops at digit 2, FAED at 14). Do not retry this direct parser
   or hash its already-tested numeric input strings as a new batch.
   S36/L13 applies the attributed primes/zeroing hint to FAED's own one-based
   prime positions (104), then the known integer codec: invalid UTF-8, five
   exact password representations, zero padding hits. This is separate from
   L7's parsed DBBI cells. Do not repeat or vary indexing without another clue.
   S86 tests the distinct forward-generation prediction: serialize complete
   FAED a-i=1..9 matrix margins as decimal digits, then insert observed DBBI
   prime markers. All 16 exact rectangles, four margin orders and whole-list
   reversal give 128 models; none even matches either ordinary payload length
   (61/60 digits). No full field reconstructs. Copying markers was only a
   favorable necessary-condition test, not a claim to predict their signs.
   Do not pad, truncate or offset these margins to repair the length failure.
   S87 completes the same proposal's separately declared whole-decimal-integer
   byte branch, motivated by the page's solved codec. Its 237 bytes have four
   exact rectangles and 32 ordered margin models; none matches 60/61 digits.
   Node and Python independently agree on the integer-byte conversion. Both
   declared forward-margin representations are now checked; do not add codecs
   merely to force an ordinary DBBI payload.
   S34/L12 tests matrixsumlist as acting on the following FAED run: all exact
   factor rectangles, both sum axes, direct printable ASCII only. Five such
   vectors yield 26 raw/hashed case variants; all 156 decryptions fail padding.
   Do not repeat this complete direct-ASCII rectangle family or repair its
   rejected vectors with offsets/modulo operations without an independent clue.
   S60 checks a distinct additive-square model: standard ACA Nihilist
   substitution on the unchanged alphabetical digits. Both streams violate
   necessary two-digit sum conditions (DBBI also has odd length); no square
   or key-period search can repair that model. Do not search those keys or
   add preprocessing merely to evade its obstruction.
   S54 audits issue #115's separate drop-FAE / nine-symbol sums / Vigenere /
   XOR / 6x5 spiral proposal as published, not as a source-validated new rule.
   Its YIN and BYTENPHASE fragments reproduce with period 12 (the written
   period 11 is wrong), but 43,680 twelve-letter keys preserve both noticed
   fragments and give 43,680 different remainders. Require independent support
   for the proposed key and preprocessing; do not choose keys by these words
   or turn all compatible remainders into AES candidates.
2. Choose one justified, bounded experiment from actual source structure.
   Simple double/triple hashes (L1) and round-robin interleaving (L2) are already
   tested. Treat byte-140 and community suggestions as hypotheses until
   supported by source evidence. Compare against the inherited ruled-out list.
   S21 now reproduces the Architect layer from authenticated upstream bytes:
   Latin-1 interpretation -> CP1141 encoding -> Beaufort, THEMATRIXHASYOU.
   Its hundred-fourty line concerns investment; it does not literally specify
   bytes or offsets. Do not repeat this solved-layer validation or treat the
   inherited byte-140 interpretation as a creator-prescribed operation.
   S27 now reads original community issue #78: its fragment has 890 bits,
   contradicting its 730-bit/91-byte/112-byte claims; its 372-character count
   and target-public-key correspondence are correct. No fragment extraction
   or rule choosing an offset is supplied. Do not force-padding these fragments
   or treat the public-key match as validation of the proposed private-key method.
   S28 also verifies both posted R/S/Z tuples mathematically against that public
   key using prehashed OpenSSL verification with positive/tampered controls.
   S29 locates both signatures in inputs 0/1 of transaction 2aa9a4a9...b071b13
   and reconstructs their exact legacy SIGHASH_ALL digests from raw transaction
   data. Any nonce-bias premise remains unestablished; do not repeat signature/
   transaction checks or infer recoverable nonces from valid public signatures.
   S30 locates both quoted OP_RETURN strings in May 2025 incoming payments to
   the issue's quoted donation address, not the cached puzzle-address history.
   These payments do not spend the receiving address; message presence supplies
   no creator-authorship proof or cryptographic operator. Do not repeat this
   exact-message search or treat an incoming donation comment as a signed hint.
   S2 now reproduces a strong prime-slot grammar in DBBI, with two complete
   parses (83/84 cells). Neither marker-count pair matches the live poster's
   measured 15 blue / 9 yellow cells. Before using a colour or 7x12-grid model,
   establish its image version and mapping; do not assume community counts.
   S3 has now established a partial ordered connection: the 84-cell parse
   matches 22/23 of the grid's first 23 markers, differing at prime 73; the
   grid has a 24th marker absent from both parses. The signed 84-cell model
   sums to 101, equal to the grid's one-bit count. Direct signed 6x14 row/column
   sums have now been tested as passwords in L3 without a hit. Before trying
   more matrix dimensions or operations, require an additional source-supported
   constraint or independently testable prediction. Arbitrary word fragments
   from a 7x12/Hill interpretation are not validation. Do not repeat S3 or L3.
   S6 adds a concrete cross-artifact relation: the unique off-white grid cell
   and the 84-cell parse's sole marker mismatch both select URL byte 21 (n),
   but different bits within that byte. Use this as a constraint when reviewing
   instructions, not as an instruction to flip/delete n. Keep zero-based
   spiral index 163 distinct from one-based 164. No password is established.
   S9 tests the direct URL-mutation interpretation: n-to-o, n-to-tilde,
   deletion, and uppercase all return the same 404 body as an unrelated
   control while the original path works. Do not repeat this route family
   or broaden into URL guessing without an independently decoded path.
   S26/L11 separates prime control tokens from ordinary DBBI digits, then
   reuses the known decimal codec: 83/84 parses yield invalid UTF-8 and ten
   defined password representations all fail padding. Unlike L7, markers are
   removed rather than replaced by zeros. Do not repeat this family.
   S42 identifies an exact additional dimension constraint: the two DBBI
   parses match Cosmic's 83 ciphertext blocks / 84 whole-envelope blocks.
   A fixed row-byte-sum digital-root prediction fails both layouts. The size
   relation remains a clue candidate, not a license to search arbitrary byte
   selectors/checksums; a different operator needs an independently stated rule.
   L10 now tests original 14x14 geometry with ordinal-prime values at the
   coloured cells (blue negative/yellow positive, black=1/white=0), followed
   by defined row/column sum lists and one SHA256. Eight passwords yield one
   independently reproduced binary padding hit and no solution. Do not repeat
   these lists or expand formatting/sign variants without another constraint.
   S33 checks whether the signed DBBI total 101 extends to ordered groups
   matching original-grid row/column counts or URL-byte popcounts. Dynamic
   programming covers all contiguous nonempty partitions: none works for
   either parse. Do not try more contiguous regroupings of these count targets.
   S25 audits pixel information discarded by the original-grid majority model:
   37 uniform 5px blocks differ, all in the central overlay; its tight 14x13
   residual does not directly decode as UTF-8/key material in the fixed source
   orientation. Do not repeat that mask or scan crop/bit-order variants without
   an independent instruction. The residual is not a recovered pre-overlay image.
   S40 reproduces full-poster PNG filter counts (None=1/Sub=91/Up=1464), but
   shows the selected row leaves 139 strictly following rows, not 140. A
   restricted observed-type heuristic reproduces all filters; the full five-
   type heuristic and native encoder do not. No creator rule or payload follows
   from these encoding counts. Do not repeat this format/count audit.
3. Use `research/tester.cjs` to run exact candidate lines with a persistent
   checkpoint. SHA-256 and MD5 are separate KDF hypotheses. Do not repeat the
   completed fixture validation unless the tester or dependencies change.
   Run `verify-padding-results.cjs` on each new batch: it now independently
   decrypts with OpenSSL and validates structured Bitcoin keys offline against
   the exact puzzle address. Checksum-valid WIF or readable text alone is not
   enough; preserve any candidate secret locally for verification and review.

## Recording rules

For each batch, record the hypothesis, source URLs and retrieval date, exact
input/generator, transformation and KDF settings, ciphertext fingerprints,
candidate/decryption counts, checkpoint or candidate hashes, elapsed time,
result, and next step. Preserve executable generators when a batch is too large
to list. Distinguish inherited claims, fresh verified evidence, and speculation.
Resume incomplete batches instead of restarting or duplicating searches.
Store any potential solution locally for verification before publishing its
plaintext or any resulting key material. Public progress can note that a
candidate requires verification without disclosing it.

## 2026-11-27 12:05 EST: tester validation and source cross-check

- Added a Node standard-library tester, separate from the active PowerShell
  worker. It supports EVP-style SHA-256/MD5 derivation, AES-256-CBC with strict
  PKCS#7, exact UTF-8 password lines, candidate deduplication, bounded batches,
  checkpoints tied to input/tester/target hashes, and local-only preservation of
  every padding-valid result (including binary). Printable text is a review
  flag, not a solve. No private result files are committed.
- Validation command: `node --test research/tester.test.cjs`. Four tests passed
  in approximately 1.4 seconds. Independently generated fixtures came from
  Git for Windows' OpenSSL 3.5.5 executable, rather than this tester's own
  encryption implementation. Six fixtures cover SHA-256/MD5 and multiline,
  block-aligned, and UTF-8 plaintext. Derived key/IV and decrypted bytes match
  OpenSSL; six wrong-password checks fail as expected. Malformed envelopes and
  binary-result triage were checked as well.
- Resume test used two deliberately artificial passwords against all three
  targets and both KDFs: 12 decryptions total, then zero additional decryptions
  on a completed checkpoint. Altered candidate input was rejected. These are
  engineering checks, not a meaningful puzzle search or new ruled-out lead.
- Archived source:
  [puzzlehunt README at fb92dd15487c6e2d275adb8c923698b7166c328e](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/README.md),
  retrieved 2026-11-27. `research/audit-source.cjs` independently reconstructs its
  Salphaseion blob and confirms an exact match to our 80-byte target. Its two
  decimal-to-hex-to-ASCII clues reproduce `lastwordsbeforearchichoice` and
  `thispassword`. This confirms transcription consistency with that community
  archive; it does not establish author authenticity or the unsolved KDF.
  Full fingerprints/provenance are in `research/source-audit-2026-11-27.json`.
- No confirmed solution and no new substantive candidate batch in this run.
  Existing dictionary-worker checkpoint was 94,000 words / 1,131,234
  decryptions at 11:58:09 EST; worker and sync process remain present.

## 2026-11-27 13:05 EST: historical regression and layered-hash batch L1

- `research/verify-phase32.cjs` reproduces historical phase 3.2 from the pinned
  community archive, using its published solved password. SHA-256 EVP yields
  2,422 plaintext bytes with the expected opening; independent OpenSSL
  decryption is byte-identical. MD5 fails padding. The embedded phase32end
  envelope exactly matches our target. This advances provenance beyond simply
  copying the handoff; it does not authenticate the creator-hosted original.
  Hashes and settings: `research/phase32-verification-2026-11-27.json`.
- Original hashed gsmg.io page and creator itch.io page were inaccessible to
  the web fetch tool on this run. Cosmic provenance is still unresolved.
- Experiment L1 interprets the archived `shabefanstoo` clue as a possible
  additional SHA-256 instruction. This is a speculative reading; the source
  does not establish that it literally means the token `secondanswer`.
  Raw and single-hash forms are omitted because the inherited handoff reports
  them extensively tested. Generator: `research/generate-layered-batch.cjs`.
  It uses the four archived decoded clues, their ordered distinct pairs,
  individual hash/cleartext pair mixtures, and full page order, then applies
  two or three hashes of UTF-8 hex, or a second hash of the binary digest.
- Completed all 162 distinct candidate passwords on three targets with both
  SHA-256 and MD5 EVP: 972 decryptions in 87 ms, 3 padding-valid results,
  0 text-review flags. All three were binary output, retained locally and
  independently reproduced with OpenSSL. None is evidence of a solution.
  Padding alone is expected to produce occasional false positives.
- Candidate file SHA-256:
  `fd2e4c794cbc2a5765e3e80e342fbe8aa96ad17e4fccbf4c1edd9ac500daf81c`.
  Exact candidates: `research/candidates-L1.txt`; settings/target/tester hashes
  and complete checkpoint: `research/checkpoint-L1.json`. Do not repeat L1.
- Sources retrieved 2026-11-27:
  [pinned community README](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/README.md),
  [issue 104 and subsequent corrections](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/104).
  Issue discussions contain disputed solver-generated chains and are not
  creator evidence; their claimed plaintext hashes are not validation targets.
- Source worker checkpoint at start: 118,000 words / 1,419,234 decryptions at
  13:00:45 EST. No worker inputs or running processes were changed.

## 2026-11-27 14:04 EST: partial screenshot provenance and interleaving L2

- Visually inspected the archived Salphaseion/Cosmic screenshot at pinned
  commit `fb92dd15487c6e2d275adb8c923698b7166c328e`. Its first Cosmic base64
  line (64 characters) matches our target exactly. The screenshot cuts off
  the textarea, so it cannot establish the full ciphertext. Reproducible
  prefix check and image fingerprint: `research/audit-cosmic-image.cjs` and
  `research/cosmic-image-audit-2026-11-27.json`.
  [Archived image](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/SalPhaselonCosmicDuality.png),
  retrieved 2026-11-27; SHA-256
  `a3810ba24250c5a04908e1281c2202e73f7487f9d19f41bfd2c3e55fa9be57ed`.
- L2 tests literal round-robin character interleaving, motivated by the
  historical stage's intertwined-password wording. This is a speculative,
  bounded interpretation, distinct from the concatenation and XOR experiments.
  Four decoded clue strings are permuted in every ordered selection of
  2, 3 or 4 distinct strings (60 orderings). Weave either the original strings
  or their individual SHA-256 hex digests, preserving leftover characters;
  test both woven text and its SHA-256 hex. No L1 candidates are repeated.
  Generator has known-output assertions for unequal-length and three-way
  interleaving: `research/generate-interleave-batch.cjs`.
- Completed 240 distinct passwords / 1,440 decryptions (three target blobs,
  SHA-256 and MD5 EVP) in 138 ms. Six padding-valid outputs, all binary, zero
  text-review flags. Independent OpenSSL reproduced all six byte-for-byte via
  `node research/verify-padding-results.cjs research/checkpoint-L2.json`.
  Plaintext remains only in ignored local storage. No confirmed solution.
- Candidate SHA-256:
  `943906203be83b18b8de2b5db4d8ca75d333c3188a56cce9b0357795089d583f`.
  Full settings, target/tester hashes and completed checkpoint:
  `research/checkpoint-L2.json`; exact passwords: `research/candidates-L2.txt`.
  Do not repeat this interleaving family without new source justification.
- Brief exploratory decode: removing the first bold binary segment from the
  archived Salphaseion first quote and interpreting remaining a-i/o as decimal
  gives 661 digits. Decimal-to-hex of this whole sequence, or separately its
  91/570-digit pieces, does not directly yield ASCII/base64. This was a format
  probe, not proof that the unexplained numeric text is meaningless.
- Worker advanced to 142,000 words / 1,707,234 reported decryptions at
  14:02:04 EST. Worker and existing progress-sync process remain present.

## 2026-11-27 15:01 EST: full live-source verification and structural audit S1

- Successfully retrieved the actual creator-hosted hashed page with PowerShell
  `Invoke-WebRequest -UseBasicParsing` (HTTP 200). Previous web-tool failures
  were not evidence that the site was offline. The full Cosmic envelope and
  reconstructed Salphaseion envelope exactly match our local target hashes.
  The page has two textareas; the small blob is reconstructed by keeping all
  64 characters in each fragment, including the first fragment's terminal z,
  and removing the nested 40-letter binary marker that decodes to `enter`.
  This resolves full current-source provenance, not historical immutability.
- Source retrieved 2026-11-27:
  [creator-hosted page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32).
  Saved UTF-8 HTML SHA-256:
  `a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77`.
  Local snapshot: `.gsmg-private/sources/salphaseion-2026-11-27.html` (ignored
  by Git). Public reproducible parser and metadata:
  `research/audit-live-page.cjs`, `research/live-page-audit-2026-11-27.json`.
- Isolated the 91-letter dbbi run and 570-letter faed run around the binary
  `matrixsumlist` marker. Both use only a-i, unlike the later a-i/o decimal
  clue segments. They remain unexplained; earlier decimal probes do not
  justify treating them as nonsense or as decoded text.
- Experiment S1 measures adjacent-symbol mutual information against 5,000
  fixed-seed shuffled controls per run, preserving every symbol count. This
  is an exploratory structural test, not a candidate-password search. The
  two-sided Monte Carlo p-values are 0.10238 (dbbi) and 0.51110 (faed), neither
  below the nominal Bonferroni threshold 0.025 for these two tests. The test
  finds no unusual adjacency at that threshold; it cannot establish randomness
  or rule out long-range, numeric, matrix, or cryptographic structure.
- Full source/run hashes, counts, statistic, controls and seed are recorded in
  `research/run-structure-S1.json`; executable method:
  `node research/audit-run-structure.cjs .gsmg-private/sources/salphaseion-2026-11-27.html`.
  No puzzle decryptions or new potential solutions in S1. Do not repeat S1
  unchanged. A future experiment needs a source-supported transformation or
  a clearly stated independent structural hypothesis.
- Source worker checkpoint: 164,000 words / 1,971,234 reported decryptions at
  14:58:21 EST. Worker and sync process are still present and untouched.

## 2026-11-27 16:06 EST: lossless prime-slot parsing S2 and poster discrepancy

- Independently implemented the community's proposed DBBI grammar: number cells
  from 1; at a prime cell consume `b` or `be`; elsewhere consume one a-i symbol;
  require the entire 91-symbol input to be consumed. Enumerating every branch
  gives exactly two parses: 84 cells with 16 `b` / 7 `be` prime markers, and
  83 cells with 15 `b` / 8 `be` prime markers. Tokenization is ambiguous.
- In 10,000 fixed-seed symbol-count-preserving shuffled controls, zero had any
  complete parse under that grammar. Smoothed frequency is 1/10,001; this is
  descriptive, not a preregistered p-value, because the model was selected from
  prior community exploration. It suggests the grammar deserves investigation
  but does not determine numeric values, grid shape, or the intended password.
- Hypothesis source, retrieved 2026-11-27:
  [researcher's open-lead ledger](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/03_OPEN_LEADS.md).
  Its proposed 7x12 shape and downstream interpretations remain unverified here.
  Independent parser, full tokenizations, hashes and controls:
  `research/audit-prime-parser.cjs`, `research/prime-parser-S2.json`.
- Checked the actual [creator-hosted puzzle image](https://gsmg.io/puzzle).
  The endpoint returns PNG, not HTML. Its 29,931 bytes exactly match pinned
  community `puzzle.png`, SHA-256
  `38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830`.
  A 14x14 grid with 75px cells has **15 blue and 9 yellow cells** under explicit
  RGB thresholds. Sampling five offsets per cell (15,25,37,50,60) gives the same
  counts each time. Thus neither DBBI parse's marker counts match this poster
  under either blue/yellow assignment. Do not use the community's 16/7 count
  as a verified fact about this image; another image version or mapping would
  need evidence. No proof of a colour interpretation or decryption follows.
- Reproducer: `research/extract-poster-colors.ps1`; complete coordinates and
  metadata: `research/poster-colors-2026-11-27.json`. Live image retained locally
  at `.gsmg-private/sources/puzzle-live-2026-11-27.png`. S2 did not run AES
  candidates or establish a new plaintext. No confirmed solution.
- Worker checkpoint: 188,000 words / 2,259,234 reported decryptions at
  16:00:14 EST. Existing worker and sync processes were not modified.

## 2026-11-27 17:05 EST: original grid and DBBI-marker alignment S3

- Retrieved [the original grid PNG](https://gsmg.io/img/follow_the_white_rabbit.png),
  350x350, 1,958 bytes, SHA-256
  `5e8d84b88f8f829428df5d2a8bf36c7268346f169b799ac7570b6223990d204f`.
  The root path without `/img/` returned 404; use the actual image path.
  Local source: `.gsmg-private/sources/grid-live-2026-11-27.png`.
- Extracted each 25x25 cell by majority pixel class (without editing cells),
  then followed the down-first counter-clockwise spiral. The first 192 bits
  reproduce `gsmg.io/theseedisplanted`; four residual majority-class bits are
  `0000`. All 24 coloured cells fall exactly at byte-LSB positions, so their
  blue/yellow sequence is the parity of the URL's ASCII characters. This
  independently explains the measured 15/9 colour counts, rather than making
  them unexplained password ingredients. The grid contains 101 one-bits.
- Additional prime weighting of the 24 ordered markers gives blue 484 and
  yellow 479. These sums are an extra hypothesis, not automatically a decoded
  instruction. This does not establish the full image contains no other data:
  majority-cell extraction intentionally ignores fine pixel/rabbit structure.
- S3 compares both DBBI prime-marker parses against 23 of the 24 grid markers,
  enumerating every one-marker omission, both reading directions and both
  colour assignments. Best score: 22/23, using the 84-cell parse, forward order,
  `b=blue`, `be=yellow`, omitting the final grid marker. The sole disagreement
  is marker 21 / prime 73: DBBI says blue, grid says yellow. The 83-cell parse
  also disagrees at prime 83 under the same direct alignment. There is no exact
  match, and the omitted 24th marker must not be silently discarded as solved.
- Applying that entire alignment family to 5,000 fixed-seed shuffled marker
  sequences (preserving colour totals) yielded 2 with scores at least 22.
  Smoothed tail frequency 3/5,001 = 0.00059988. This is exploratory and does not
  account for all earlier community model selection, so it is not a proof of
  intended encoding. It supports investigating the partial ordered relation.
- Under the explicit signed-value hypothesis (ordinary a-i=1..9; prime-slot
  `b=-slot`, `be=+slot`), 84 cells total 341-240=101, matching the independent
  grid one-bit count. The 83-cell alternative totals 262. This additional
  consistency does not specify a grid shape, plaintext or AES password.
- Reproducers: `research/extract-grid.ps1`, `research/audit-marker-alignment.cjs`.
  Complete source/grid hashes, cells, marker coordinates, numeric values and
  controls: `research/original-grid-2026-11-27.json`,
  `research/marker-alignment-S3.json`. No AES batch or confirmed solution here.
- Relevant prior research consulted 2026-11-27:
  [grid artifact measurements](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/prior_research_ledgers/rabbit_gemini_audit/FINDINGS_48_addenda.md).
  Measurements above were independently reproduced; later claims about
  successful decryptions or hash-path pages in that ledger remain untrusted.
- Worker checkpoint: 210,000 words / 2,523,234 reported decryptions at
  16:57:10 EST. Worker and sync processes remain active and were not changed.

## 2026-11-27 18:00 EST: signed matrix-sum password batch L3

- Tested the planned literal `matrixsumlist` reading using the 84-cell signed
  DBBI model, placed row-major in six rows of 14 cells. Width 14 is motivated by
  the original image, but this reshape and the signed numeric interpretation
  remain hypotheses; neither is an explicitly decoded instruction.
- Row sums: `[30,54,-22,2,128,-91]`; column sums:
  `[-70,20,-179,41,95,37,32,38,77,28,45,29,-124,32]`. Both total 101 as expected
  from S3; this is a conserved total, not new independent evidence for a shape.
  Column sums modulo 26 with A=0 yield `iudprlgmzctdgg`; rows yield `ececyn`.
  Neither has been asserted to be a decoded message.
- Candidate family is fully bounded: rows, columns, rows-then-columns and
  columns-then-rows; signed decimal with empty/comma/space/colon/hyphen
  separators, or modulo-26 alphabetic encodings with A=0/A=1; every material
  both raw and SHA-256 UTF-8 hex. Removed any L1/L2 overlaps. This tests DBBI
  sums, distinct from the inherited handoff's original binary-grid sum sweeps.
- Completed 56 unique passwords / 336 decryptions over three targets and
  SHA-256/MD5 EVP in 22 ms. One padding-valid binary output, zero text-review
  flags. Independent OpenSSL exactly reproduced that result. No confirmed
  solution. The binary output remains in ignored local storage.
- Generator with known matrix-sum fixture:
  `research/generate-matrix-batch.cjs`. Exact derivation/settings:
  `research/matrix-batch-L3.json`; candidates: `research/candidates-L3.txt`;
  completed checkpoint and source/target/tester hashes:
  `research/checkpoint-L3.json`. Candidate SHA-256:
  `590ccec744e253a91df90fa8d92573b30b3e95d66425679efa0fdc78cc6a9e7d`.
- Inputs remain the previously authenticated
  [Salphaseion source](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  and [original grid](https://gsmg.io/img/follow_the_white_rabbit.png), fetched
  2026-11-27; local source fingerprints are in S3. No additional web claims
  or supposed community plaintext hashes were used in L3.
- Worker checkpoint: 232,000 words / 2,787,234 reported decryptions at
  17:54:06 EST. Worker and inputs were not modified.

## 2026-11-27 19:02 EST: FAED terminal-alphabet experiment S4

- Examined a prior community observation about the end of FAED using the
  authenticated creator-source snapshot. Its last 32 symbols, zero-based
  positions 538..569, contain neither `e` nor `g`; both appear repeatedly
  earlier (69 e, 107 g in the full 570-symbol run). The maximal e/g-free suffix
  is exactly 32 symbols. Its alphabet is `abcdfhi`, and suffix SHA-256 is
  `47c840bd13ccf320b70f29b776ddb7e59df055ccd5f474c057c429d057f690b8`.
- Tested a specific nonstationarity question, distinct from S1's adjacent-order
  test: for each of all 36 omitted-letter pairs, find the maximal terminal run
  lacking that pair and score it by its exact count-conditioned absence
  probability. Use the most extreme score across all pairs for both observed
  data and controls, so the e/g pair is not privileged in the null comparison.
- The observed best pair is e/g. Given the observed counts, absence from a
  specified 32-symbol suffix has probability 0.00000490963 under uniform
  count-preserving order. In 10,000 fixed-seed shuffled controls, zero had an
  equally extreme maximum over all 36 pairs. Smoothed descriptive tail
  frequency: 1/10,001. Zero observed controls is not zero probability. This
  exploratory analysis accounts for pair selection but not every past research
  choice or arbitrary interior-window searches; it identifies a structural
  lead, not a cipher or a plaintext. S1's weaker global result does not rule
  out this localized terminal structure.
- Reproducer with an exact finite-population probability sanity check:
  `research/audit-faed-tail.cjs`. Full source/FAED/generator/suffix hashes,
  statistic, seed, counts and controls: `research/faed-tail-S4.json`. Runtime
  for controls: 138 ms. No AES batch or new potential solution in this run.
- Primary input:
  [creator-hosted source](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  saved 2026-11-27 (page SHA-256 `a83d3de7...1779d77`, full hash in artifact).
  Prior observation motivating this check:
  [community evidence reconciliation](https://github.com/AppleLamps/combined-puzzle/blob/main/GSMG-CLEAN/16_CANONICAL_LEDGER_AND_WORKING_RULES_2026-11-10.md).
  No further community decryption claims are adopted.
- Worker checkpoint: 256,000 words / 3,075,234 reported decryptions at
  18:56:03 EST. Existing worker and sync processes remain present; no inputs
  or running processes were changed.

## 2026-11-27 20:05 EST: Bifid-prefix and forced-channel audit S5

- Investigated whether a public Bifid reading of FAED supplies validated
  decoding evidence. Implemented standard 5x5 Bifid with J omitted and a
  whole-message period of 570, using the deduplicated DBBI head as key seed
  and then the remaining alphabet. A hand-derived two-letter coordinate
  fixture passes. Algorithm checked against the author's
  [pycipher implementation](https://github.com/jameslyons/pycipher/blob/master/pycipher/bifid.py),
  retrieved 2026-11-27, blob `18ca27f0bcbe4ec0020e2ec635d5e8195be23c43`.
- The source-derived seed `DBIFHCEG` gives square
  `DBIFHCEGAKLMNOPQRSTUVWXYZ` and reproduces the reported `BTCSEED` prefix.
  Deduplicating the entire DBBI string and filling the alphabet gives that
  same square; this audit does not claim the seed alone is arbitrary. Full
  unverified transform is kept only in `.gsmg-private/bifid-S5/decoded.txt`;
  output SHA-256 `0c5d984f90e9baefc09f1d3888e62acbd101f9b0194887e2ae88fc6c9967745e`.
- Exhaustively examined all 40,320 permutations of those eight seed letters.
  Four produce an exact BTCSEED prefix; 480 contain SEED within the first
  eight output characters (1.19048%). These are narrow-family descriptive
  frequencies, not the probability an intended reading is true or false,
  and not corrected for earlier choices of cipher, period, or target words.
- Crucially, the alternating restricted channel needs no hidden message:
  all ciphertext letters occupy the first nine square positions (two rows).
  In whole-period Bifid, both coordinates of even-index output letters thus
  come from row values 0/1, forcing a 2x2/four-letter output subset. It holds
  for the DBBI square and two unrelated ascending/descending seed controls.
  The restricted alphabet is BCDE for the DBBI key, ABFG and CDHI for controls.
  Treating that manufactured channel as an independent confirmation is invalid.
- Reproducer and complete inputs/settings/counts/control explanation:
  `research/audit-bifid-prefix.cjs`, `research/bifid-prefix-S5.json`. Full key
  family ran in 690 ms. No AES candidates or confirmed plaintext in this run.
  This does not prove every Bifid interpretation is wrong; an independent
  prediction or successful cryptographic gate is still required.
- Prior claim consulted 2026-11-27:
  [researcher's Bifid audit](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/prior_research_ledgers/rabbit_r1/FINDINGS_round1.md).
  Counts and the forced-channel property were independently reproduced here;
  broader claims about creator messages and complete cipher exhaustion are
  not independently established. Primary FAED input remains the authenticated
  [Salphaseion snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32).
- Worker checkpoint: 282,000 words / 3,387,234 reported decryptions at
  20:02:43 EST. Existing worker and sync processes remain active and untouched.

## 2026-11-28 11:59 EST: FAED-boundary password batch L4; worker counter reset

- Tested whether the independently observed 538/32 FAED boundary directly
  supplies password material. Inputs are full FAED, its first 538 letters,
  and final 32 letters. Each is encoded as literal lowercase/uppercase, a-i
  digit strings 1..9 or alternatively 0..8; use forward and reversed forms,
  raw or SHA-256 UTF-8 hex. These are explicit password hypotheses, not claims
  that either numeric mapping or a 32-letter suffix is a decoded key. All
  candidate overlaps with L1/L2/L3 are removed.
- Completed 48 distinct passwords / 288 decryptions against all three target
  envelopes with SHA-256 and MD5 EVP in 56 ms. One padding-valid binary result,
  zero text-review flags. Independent OpenSSL byte-matched the binary result.
  No confirmed solution. Local result plaintext remains ignored by Git.
- Reproducer with digit-map fixtures: `research/generate-tail-batch.cjs`.
  Derivation/source hashes: `research/tail-batch-L4.json`; exact candidate
  inputs: `research/candidates-L4.txt`; completed checkpoint with target/tester
  hashes: `research/checkpoint-L4.json`. Candidate SHA-256:
  `8b6ce75b979dbea1cecdee9b0c2f49946723a3397d8a96ad2fd21f2cd4c193cd`.
  Source is the previously authenticated
  [creator-hosted Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  saved 2026-11-27. This batch tests EVP passphrases, not unspecified direct-key
  and IV constructions. No unsupported cipher variants were added.
- The scheduled check-in timestamp was 2026-11-28 04:20 UTC, but execution
  tools reported actual time around 16:58 UTC / 11:58 EST when work ran.
  Do not infer unattended compute continued throughout that delay.
- Worker log last reached 288,000 words / 3,459,234 decryptions on
  2026-11-27 at 20:17:22 EST. It then contains a new START at 2026-11-28
  11:58:21, followed by phase 1/2/3 completion with counters 234/2,514/3,234.
  There is no completion line for the earlier wordlist sweep between those
  entries. The log therefore shows a new sweep with reset counters, not a
  preserved resume position. Cause not established. Existing worker PID 28188
  is still present and accumulating CPU; sync PID 22608 is also present.
  This research run did not start, stop, restart or alter either process.
  No FOUND.txt was present at the check. Preserve the active run; any future
  checkpoint enhancement must be separate and must not duplicate its work.

## 2026-11-28 12:02 EST: correction to worker inference; Bifid gate batch L5

- **Correction to the previous entry and notification:** the next source-log
  checkpoint is 290,000 words / 3,483,234 decryptions at 11:59:54, following
  the new START/phase lines. Thus the active sweep has advanced beyond the
  earlier 288,000-word checkpoint. The inference that the active worker reset
  and was replaying its dictionary was too strong. The START lines are real,
  but the shared log does not identify their writer, so their cause and any
  additional sweep are unestablished. Do not infer a worker restart or lost
  progress solely from those interleaved entries. No processes were stopped
  or restarted by this research. The existing sync published current progress
  successfully at 12:01:18. No user action is established as necessary.
- L5 supplies an actual cryptographic gate for the S5 Bifid reading instead
  of treating its short prefix or forced channel alphabet as confirmation.
  Use six materials: full 570-letter transform, its 563-letter remainder
  after the seven-character public prefix, and even/odd channels of each.
  Test uppercase/lowercase, raw or SHA-256 UTF-8 hex, excluding L1..L4 repeats.
  Full transformed material and exact candidate strings stay in ignored local
  storage; only generator, fingerprints and aggregate results are committed.
- Completed 24 passwords / 144 decryptions over three targets and both
  SHA-256/MD5 EVP in 33 ms. One padding-valid binary result, zero text-review
  flags. Independent OpenSSL reproduced it exactly. No confirmed solution.
  This rules out only the stated passphrase construction, not every possible
  Bifid-related transformation or a direct-key/IV model.
- Reproducer: `research/generate-bifid-batch.cjs`, reading the exact S5 output
  with its checksum verified. Settings and material fingerprints:
  `research/bifid-batch-L5.json`; completed checkpoint:
  `research/checkpoint-L5.json`. Private candidates:
  `.gsmg-private/bifid-L5/candidates.txt` (Git ignore verified), SHA-256
  `6e765ed1f09efeb4310163693d8ce796a58b9b3ca5f41fd562c5f6e0297426cd`.
- No new external claims used. Inputs remain the source-verified FAED stream
  from the [creator-hosted page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  and the explicitly documented S5 transform. Source provenance is unchanged.

## 2026-11-28 13:03 EST: off-white/DBBI byte relation S6; two worker processes

- Tested whether the independently measurable off-white pixel anomaly points
  to the same decoded byte as the earlier DBBI marker disagreement. Exact RGB
  census of the authenticated original 350x350 grid gives five colours: black
  54,675 pixels, white 52,200, blue 9,375, yellow 5,625, off-white `fefefe` 625.
  All off-white pixels occupy one complete 25x25 cell, zero-based row 7/col 4
  (one-based row 8/col 5), bounding box x100..124/y175..199.
- Following the already verified CCW spiral places that cell at zero-based
  bit index 163 / one-based index 164, byte 21, bit 4 (1-based, MSB first).
  That byte is `n` in the original URL. The sole 84-cell DBBI marker mismatch
  is marker/byte 21, at prime-slot 73, comparing the marker's LSB parity.
  Thus the two features point to the same byte, not the same bit. The 83-cell
  parse has this disagreement plus a second one at byte 23.
- This is a descriptive relation within previously selected models, not a
  new significance test or proof of intended encoding. It does not determine
  whether a byte is to be flipped, deleted, zeroed or used as an index. In
  particular, index 163 being prime uses a different indexing convention from
  the one-based DBBI prime slots; do not silently merge those conventions.
  No AES candidates or confirmed plaintext in this run.
- Reproducers: `research/extract-grid-palette.ps1`,
  `research/audit-byte-bridge.cjs`. Exact palette, coordinates, source hashes
  and both parse comparisons: `research/grid-palette-2026-11-28.json`,
  `research/byte-bridge-S6.json`. Input is the previously authenticated
  [creator-hosted grid](https://gsmg.io/img/follow_the_white_rabbit.png),
  saved 2026-11-27 with SHA-256 `5e8d84b8...90d204f` (full hash in artifacts).
- Read-only process inspection now confirms two CPU-active PowerShell
  processes whose command line launches `gsmg_worker.ps1`: original PID 28188
  and PID 48288, created 2026-11-28 at 12:03:01. The shared log interleaves a
  316,000-word / 3,795,234-decryption trajectory (13:02:05) and a 37,000-word /
  446,994-decryption trajectory (13:01:21). Do not interpret this file as a
  single run or infer resets by looking at its last line alone. The exact
  writer of each entry is not PID-tagged. This research did not launch or
  terminate either worker; both are preserved along with sync PID 22608.
  A future logging revision should identify the run/PID to avoid ambiguity.

## 2026-11-28 14:00 EST: offline target-key validation S7

- Added a stronger exact validation gate for future automated research.
  `research/key-material.cjs` verifies mainnet WIF Base58Check, compression
  marker, private-scalar range, secp256k1 public-key derivation, and P2PKH
  address against the known puzzle target. Standalone 64-hex text tokens and
  exactly 32-byte plaintexts are also checked in both public-key encodings.
  A valid checksum or plausible key that misses the target is not a solve.
  No network calls, signatures, transactions or candidate secrets are emitted.
- `node --test research/key-material.test.cjs`: three tests passed. These
  compare four independent public compressed/uncompressed WIF/address vectors
  from [Bitcoin Core's own tests](https://github.com/bitcoin/bitcoin/blob/master/src/test/key_tests.cpp),
  retrieved 2026-11-28, source blob
  `ba37ce0f687ba2b34e579326df41e6f25eaf562a`. Additional cases reject bad
  checksums and zero/out-of-range scalars and distinguish a valid fixture's
  address from the puzzle target. Fixtures are public software test data,
  not puzzle-derived private material.
- Bounded experiment: apply the validator to all 12 cached padding-valid
  results from completed batches. Zero syntactic WIF tokens, zero valid WIFs,
  zero standalone hex/exact-32-byte key candidates, and zero puzzle-address
  matches. This audits existing outputs without repeating AES sweeps. It does
  not test arbitrary sliding binary windows or every possible key encoding.
- Reproducer: `research/audit-cached-key-material.cjs`. Public aggregate report
  and per-record plaintext fingerprints (no plaintext or passwords):
  `research/cached-key-material-S7.json`. Source fingerprints ensure the
  validator/report can be tracked. All underlying candidate outputs stay in
  ignored local storage.
- Integrated this gate into `research/verify-padding-results.cjs` so future
  batches automatically get the additional target check after the independent
  OpenSSL comparison. Tested integration on L5's one binary padding result:
  byte-match true, zero structured keys, zero target matches. Core tester and
  checkpoint manifests are unchanged; no completed candidate batch was rerun.
- Source log shows the existing interleaved trajectories at 340,000 words /
  4,083,234 decryptions (13:54:04), and 67,000 words / 806,994 decryptions
  (13:56:11). No new reset inference and no worker/input changes. No confirmed
  solution or new user action from this run.

## 2026-11-28 15:03 EST: original dictionary completion and coverage audit S8

- The shared log now reports `wordlist done (370165 words)` and
  `ALL PHASES COMPLETE, tried=4446144, NO HIT` at 14:58:44 EST. Original worker
  PID 28188 is no longer present; v2 PID 48288 and sync PID 22608 remain.
  This is a completed bounded sweep, not a puzzle solution. Do not restart it.
- Reconstructed the v1 recipe's exact attempt counts from the current script
  and wordlist snapshots without running AES again. Twenty clue tokens give
  234 single-token decryptions, 2,280 pair decryptions, and 720 triple
  decryptions. Of 370,167 physical wordlist lines, two are comments and
  370,165 are candidates. Their variant-count histogram is 370,106 lines with
  4 variants, 11 with 6, and 48 with 10: 1,480,970 variant invocations times
  three targets = 4,442,910 wordlist decryptions. Add token phases to obtain
  **4,446,144**, exactly matching the completion log. These are invocations,
  not a globally deduplicated count of distinct passwords.
- Source and repository wordlist bytes match exactly, SHA-256
  `f21f7ef95fc8612a61fa4192f875c29dcb49dae9fc06e5268c203b8239fbf79c`.
  Arithmetic agreement supports the reported coverage but is not a tamper-proof
  per-candidate record or proof the inputs stayed unchanged during execution.
  V1's no-hit result uses its printable heuristic without PKCS#7 validation;
  it does not exhaust arbitrary binary plaintexts, other KDFs, or other inputs.
- Read-only inspection identifies the active local script as **v2 with RESUME**,
  changed at 12:02:51. It stores `resume.txt` every 1,000 physical lines, has
  `-StartLine`, and logs `resumeAt`. Current checkpoint was 101,000. Its three
  embedded target hashes match our authenticated envelopes. Repo v1 and local
  v2 are different files; do not assume edits to the repository script affect
  the running process. No script was copied, launched, stopped or modified.
- Reproducer with known variant-count fixtures:
  `research/audit-dictionary-completion.cjs`. Exact script/wordlist/target
  fingerprints, counts, completion line and local resume metadata:
  `research/dictionary-completion-S8.json`. Runtime 2,249 ms. This audit adds no
  candidate sweep or new plaintext. Existing v2 continues; research should now
  prioritize a source-supported new hypothesis over another identical dictionary.

## 2026-11-28 15:59 EST: bounded live route test S9; v2 stopped

- Tested one independently falsifiable interpretation of S6: whether changing
  its selected byte opens a different live puzzle route. Six read-only GETs,
  with no redirect following or form submissions: original path, byte-21
  parity flip n->o, off-white-bit flip n->tilde, byte deletion, uppercase N,
  and one unrelated control. This is a bounded source-based hypothesis, not
  a general URL scan or another passphrase family.
- [Original route](https://gsmg.io/theseedisplanted) returns HTTP 200, 832-byte
  HTML containing a form. All four variants return HTTP 404 with the same
  nine-byte body as the unrelated control, SHA-256
  `4641333e9699e25eb72091a08cb77797c8822281e360d7cf88894c413fa6c788`.
  Tested paths: `/theseedisplaoted`, `/theseedispla~ted`, `/theseedisplated`,
  `/theseedisplaNted`. There is no new route in this family. This does not
  establish historical behavior or disprove every non-URL reading of S6.
- Reproducer and exact live URLs/statuses/body fingerprints/content checks:
  `research/audit-url-variants.ps1`, `research/url-variants-S9.json`, retrieval
  2026-11-28 at 20:59 UTC. Response bodies stay in ignored local
  `.gsmg-private/routes-S9/`. No AES candidates or new plaintext/keys.
- Read-only process inspection now shows v2 PID 48288 is absent; sync PID
  22608 remains active. Last v2 log checkpoint is 128,000 physical lines /
  1,538,994 decryptions at 15:45:11, and `resume.txt` contains 128000. No new
  v2 completion line or FOUND.txt was observed. Reason for stopping is unknown;
  do not call it a crash without evidence. This automation did not stop or
  restart it. Original v1's full dictionary sweep was already completed as
  recorded in S8. Source-based research remains active, so no duplicate
  dictionary process was started. Sync last reported success at 15:54:14.

## 2026-11-28 16:59 EST: historical checkerboard positive control and direct reuse S10/L6

- Tested a specific source-supported cipher reuse: the solved phase3.2
  straddling checkerboard with row prefixes 1/4 and 28-slot alphabet
  `FUBCDORA.LETHINGKYMVPS.JQZXW`, applied to the two unresolved runs after
  the page's a-i -> digits1..9 substitution. No new board search or zero
  insertion is performed. Community research has already proposed this
  family; this is a small independent regression with an authenticated positive
  control, not a claim of a new broad frontier.
- Positive control: decrypted the exact historical phase3.2 envelope using
  its verified solved password/KDF, checked its known plaintext SHA-256,
  extracted its actual numeric line, and reproduced the documented instruction
  about the keys belonging to half/better half. Instruction SHA-256:
  `878b7afacc9e35412e76b8506cc8297fa5aeba5381e108dc421b71a0ab8993d8`.
  Thus the decoder is validated by a real solved-stage output rather than
  interpreting arbitrary letters as successful plaintext.
- Applying that fixed decoder to DBBI produces 84 letters/punctuation and
  FAED produces 482. Neither contains any of the explicitly checked clue
  substrings PASSWORD/PRIVATEKEY/BITCOIN/MATRIX/ENTER/HALF/HASH/GSMG. Absence
  of those substrings alone is not a general language or cipher rejection.
- Actual gate: test both outputs uppercase/lowercase, raw/SHA-256 UTF-8 hex,
  removing all L1..L5 overlaps. Eight distinct passwords / 48 decryptions
  across three targets and SHA-256/MD5 EVP; zero valid-padding outputs,
  zero review flags or target-key matches. No solution is confirmed.
- Reproducer with hand-derived checkerboard fixtures:
  `research/generate-vic-reuse-batch.cjs`. Full source/positive-control/input
  hashes and settings: `research/vic-reuse-S10.json`; completed checkpoint:
  `research/checkpoint-L6.json`. Exact candidate strings remain private at
  `.gsmg-private/vic-L6/candidates.txt`, SHA-256
  `94f17334ebf4521e8cefa8f995c18c8b024862b66a3bf397581836c689937b1c`.
- Sources: the pinned
  [historical-stage archive](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/README.md)
  and authenticated
  [creator-hosted Salphaseion snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  saved 2026-11-27; exact input fingerprints are checked/recorded in the artifact.
- Source-worker log remains at its last v2 checkpoint of 128,000 (15:45:11).
  No worker was launched, restarted, or modified; the original v1 full sweep
  remains complete. No new user action from this bounded research result.

## 2026-11-28 17:59 EST: original-record binary-hint provenance audit S11

- Retrieved the community-hosted
  [Telegram export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json):
  31,347,583 bytes, 61,798 messages; Git blob
  `a7fabadb52f4ddc13c25c0639cd6b1217ddd4581`, SHA-256
  `22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505`.
  Stored only at `.gsmg-private/sources/telegram-puzzle-2026-09-13.json`.
- Independently decoded creator-attributed record #8446 (2023-02-23): reverse
  its entire 1,288-bit stream, then read eight-bit ASCII. Result: 161 lowercase
  letters with **no field or word separators**, SHA-256
  `d13afe77dd6969a438e2020cc3df22e0e7d589ae88196caa9162c9168e25a018`.
  Reply #8448 in the same export byte-matches this independent decode.
- The known fragments `yellowblueprimes`, `matrixsumlist`,
  `lastwordsbeforearchichoice`, `yinyang` occur at offsets 0,16,29,55. The
  message contains no literal XOR, MD5, or secondanswer instruction. This
  does not forbid an operation, but seven-operand recipes and word boundaries
  are interpretations rather than encoded field boundaries.
- Reproducer and attribution/date/reply fingerprints:
  `research/audit-hint-provenance.cjs`, `research/hint-provenance-S11.json`.
  Full decoded text remains local. The mirror authenticates retrieved bytes,
  not Telegram authorship or original edit history; matching records in one
  export are not independent archives. No AES batch, plaintext or key confirmed.
- Worker checkpoint remains 128,000. No worker or inputs were changed.

## 2026-11-28 19:06 EST: numeric/prime-hint context audit S12

- Inspected source records around #1837 and #5966/#5969 from the hashed export,
  instead of taking the later hint table as a list of cryptographic operands.
  The negative pair in #1837 follows explicit game/parcel discussion in
  #1835/#1836. Visual inspection of the pinned Decentraland screenshot confirms
  the same coordinate pair, **(-41,-17)**, in its top-left puzzle-parcel map.
  This supports a location reading, not choosing two signed DBBI primes.
- Around #5966, the creator-attributed account acknowledges prime relevance
  and then remarks that it may have given a hint (#5969). However, the proposed
  2/3/5/7 set (#5963), 14x15 dimensions (#5977), and matrix interpretation of
  the halves (#5976) are solver-authored. None is an explicit creator instruction
  in those records. Keep acknowledgement separate from endorsed parameters.
- Reproducer: `research/audit-prime-hint-context.cjs`. Source record hashes,
  author-attribution flags, dates, context checks and screenshot fingerprint:
  `research/prime-hint-context-S12.json`. All eight checks pass.
- Sources: [public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  (same verified blob as S11), and
  [pinned screenshot](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/photo_2020-04-26_09-24-30.jpg),
  inspected 2026-11-28; screenshot SHA-256
  `312dfc1898cb0a453ad093d7febb21c1d799717b2c089a5ea1d204aa96df9a35`.
  Export attribution is not cryptographic authorship verification; adjacent
  messages without reply links do not establish every referent unambiguously.
- No AES candidates or new plaintext/key. V2 log remains at 128,000; no worker
  or inputs changed. The next evidence check is the actual endorsed image.

## 2026-11-28 20:08 EST: endorsed image provenance and PNG audit S13

- Inspected the available mirror of barrystyle's image-post record #8310.
  Export metadata specifies a 146,396-byte PNG at 377x499; the retrieved mirror
  matches both exactly. The attributed creator's #8311 explicitly replies to
  #8310; #8315 and #8328 provide further contextual endorsement. The poster's
  #8312 describes finding the image through a phrase search, not decrypting it.
- Visual inspection shows the title **Cosmic Duality** and a star-filled
  yin-yang figure with two bright centers, on a dark cover-like graphic. No
  author, edition, full book title, game identity or necessary password is
  established by this low-resolution view. The earlier Honkai guess is not
  supported by this image. An association is evidence; a specific recipe is not.
- Bounded format check: verified PNG signature, every chunk CRC, dimensions,
  and file termination. Chunks are IHDR/pHYs/IDAT/IEND; no textual metadata
  chunks and zero trailing bytes. This does **not** rule out pixel steganography.
  CRC implementation passed the standard reference-string sanity check.
- Reproducer: `research/audit-endorsed-image.cjs`; complete message/attachment
  metadata, chunk inventory and fingerprints: `research/endorsed-image-S13.json`.
  [Mirror image](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/originals/cosmic_duality_images/barrystyle_2022-12-11_cosmic_duality.png)
  Git blob `86e34ac88e3b5bfaf41ceadb75a7bd0d14649ba8`, SHA-256
  `3a9b0a6ecacef83e1ef9f688303105570b3dcae95fd82be75f1fcbd2f5fddd04`;
  stored only in `.gsmg-private/sources/barrystyle-cosmic-duality.png`.
- Sources retrieved/inspected 2026-11-28: the image above,
  [export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  (same verified S11 blob), and [PNG specification](https://www.w3.org/TR/2025/REC-png-3-20250624/).
  The export omits attachment bytes, so size/dimension agreement is compatible
  provenance rather than cryptographic proof of the original Telegram image.
  No AES candidates or confirmed solution. Worker state unchanged at 128,000.

## 2026-11-28 21:11 EST: independent cover identification S14

- Compared the endorsed attachment with the cover attached to
  [Open Library's Cosmic Duality record](https://openlibrary.org/books/OL26821796M).
  They show the same design: title, stepped dark frame, star-filled yin-yang
  disc, and upper-white/lower-yellow bright centers. This identifies the design
  with Time-Life's Mysteries of the Unknown volume, rather than an unrelated
  game's item. It is a visual design match, not byte identity.
- The [catalog JSON](https://openlibrary.org/books/OL26821796M.json) describes
  its own 1991 Time Life edition, ISBN 0809465175 / 9780809465170, cover ID
  8487777. The [catalog cover](https://covers.openlibrary.org/b/id/8487777-L.jpg)
  is 45,743 bytes, SHA-256
  `0519040e2fdb494009a6dc6904f7173f64c36b016088753fecdebbc07b1f9b25`.
  A shared cover cannot identify the exact printing/ISBN of the posted copy.
- Reproducer/record validation: `research/audit-cover-identification.cjs`;
  observations and catalog/image fingerprints: `research/cover-identification-S14.json`.
  Library JSON and cover remain in ignored local sources. Sources inspected
  2026-11-28. No book content, required password recipe, or solve established;
  no purchase, borrowing, account action, or AES batch was performed.
- Next work returns to the explicit numeric/prime source hypothesis rather
  than assuming outside book text is needed. Worker log remains at 128,000;
  no process or inputs changed.

## 2026-11-28 22:10 EST: parsed-prime zeroing and decimal-codec batch S15/L7

- Checked local completed generators/checkpoints for this exact construction:
  none used prime-marker **cell** zeroing after both lossless DBBI parses.
  Broad community negative claims may overlap; this is not represented as a
  previously untouched general search space.
- Hypothesis: retain each 83/84-cell parse, replace its one-based prime-marker
  cells with 0, ordinary a-i=1..9, then apply the page's decimal-integer -> hex
  -> bytes codec. This differs from inserting zeros into the original 91-letter
  stream. Both known solved page decimal clues serve as positive controls and
  reproduce their expected text exactly.
- Both transformed integers yield 35 bytes, invalid as UTF-8, with printable
  fractions 0.3143 and 0.4. They do not directly recover readable instructions.
  That observation alone does not disprove all binary or other encoding models.
- Actual gate uses zeroed decimal and integer-hex strings, raw/SHA-256 UTF-8
  hex, plus SHA-256 hex of integer bytes. No lossy UTF-8 conversion, raw-binary
  passwords, arbitrary IVs, board permutations or additional zero locations.
  Removed any candidate overlaps with L1..L6. Completed 10 passwords / 60
  decryptions on all three targets and SHA-256/MD5 EVP: zero valid-padding
  outputs, zero text-review flags and target matches. No solution confirmed.
- Generator and codec controls: `research/generate-zeroed-prime-batch.cjs`.
  Full source/parse/model hashes: `research/zeroed-prime-S15.json`;
  completed checkpoint: `research/checkpoint-L7.json`. Candidates remain at
  `.gsmg-private/zeroed-L7/candidates.txt`, SHA-256
  `bea833cdd3f3259b9f689d130bdc80d55c9bb4f6aeda4e897775671e7a538998`.
- Source motivation: creator-attributed #8000 in the hashed public export
  mentions primes and zeroing, but does not specify these positions or the
  operation. Primary data are the authenticated
  [Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  and the S2 lossless parses. Neither the source nor this result authorizes
  arbitrary larger insertion searches without another constraint.
- V2 log remains at 128,000; no worker or inputs were changed. Next evidence
  check moves upstream to the orphan X2SH block rather than repeating L7.

## 2026-11-28 23:06 EST: live upstream X2SH chain/context audit S16

- Retrieved the actual [upstream page](https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself)
  (HTTP 200). The two envelopes have 656 and 4,096 ciphertext bytes. The known
  phase2 password convention opens 648 plaintext bytes; the published seven-part
  next-gate recipe opens 4,090. Both are independently byte-matched by OpenSSL
  using SHA-256 EVP. MD5 with those same known passwords fails padding. No
  general assertion about the unsolved envelopes' KDF follows from that alone.
- The first authenticated plaintext contains the literal ten-token block
  `X 2 S H 4 Y 0 Q B 15`, and explicit riddle lines for B/H/Q/S only. X and Y
  have no explicit riddle lines there. The known seven-part recipe then opens
  the next gate without an X/Y assignment and reveals the exact phase3.2
  envelope already verified in earlier audits. This is a self-checking source
  chain, not an arbitrary interpretation of noisy output.
- Export records #8566–#8568 discuss the unopened terminal blob and orphan
  material. Creator-attributed #8569 gives three short responses, but no reply
  link explicitly binds each response to a question. Correspondence by order
  is plausible, not proof the block is irrelevant or already solved.
- Reproducer: `research/audit-upstream-x2sh.cjs`. Exact HTML/envelope/plaintext
  fingerprints, known-gate checks, riddle-letter inventory and context hashes:
  `research/upstream-x2sh-S16.json`. Full plaintext stays at
  `.gsmg-private/upstream-S16/`; no unknown-target candidate batch was started.
- Sources: live page above (retrieved 2026-11-28), pinned
  [historical recipe archive](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/README.md),
  and the S11-hashed [export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json).
  The audit assigns no numeric values to X/Y or the four letter riddles.
  No confirmed puzzle solution; v2 checkpoint stays at 128,000, inputs untouched.

## 2026-11-29 00:05 EST: externally grounded X2SH operands S17

- Checked the S/B riddle lines against the exact authenticated S16 plaintext.
  The [Klingonska number reference](https://klingonska.org/ref/num.html) gives
  cha'=2, vagh=5, jav=6, corroborated by the
  [Klingon Language Institute](https://www.kli.org/duolingo/use-numbers/).
  Therefore the stated S expression evaluates to 2+(5*6)=**32**. This is an
  externally checked vocabulary/arithmetic result, not a guessed full tuple.
- [Intel's original PCN 110417-00](https://cdrdv2-public.intel.com/800468/PCN110417-00.pdf),
  dated February 7, 2011, page 3, maps BV80605001911AP to Core i5-750.
  If the model label i5 is interpreted as 5*i, the source expression becomes
  (5i-i)^2=-16. Product identity is verified; that complex-number substitution
  remains a puzzle interpretation, not an Intel specification.
- Reproducer with source-line checks and arithmetic assertions:
  `research/audit-x2sh-operands.cjs`; reference fingerprints and status of
  each inference: `research/x2sh-operands-S17.json`. References retrieved
  2026-11-29; original snapshots stay in ignored local sources. Vendor PDF
  row was manually inspected, not automatically extracted by the script.
- No complete X2SH numerical tuple is established. Q's object identification,
  H's riddle answer and X/Y need separate evidence. No unknown-target AES batch,
  solve, transaction or worker change. V2 checkpoint remains 128,000.

## 2026-11-29 02:06 EST: Q identification and keyboard model S18

- [Malek's firsthand interview](https://www.yahoo.com/entertainment/mr-robot-premiere-rami-malek-dog-flipper-122363596070.html)
  supports Qwerty. The retrieved source is fingerprinted locally; a web-tool
  429 was bypassed by ordinary HTTP retrieval. An earlier pilot-draft search
  result describes a cat and was not treated as evidence of the aired fish.
- Independently downloaded and viewed the W3C's
  [US keyboard diagram](https://www.w3.org/TR/uievents-code/images/keyboard-101-us.svg)
  from its [keyboard layout reference](https://www.w3.org/TR/uievents-code/).
  Extending QWERTY to QWERTYUIOP and reading the number row above I then W
  yields **82**. This supports a conditional puzzle reading; the source never
  states Q=82 outright, and the separate word "swordless" remains unexplained.
  Keyboard rows are staggered; the model uses corresponding row positions.
- `research/audit-q-keyboard.cjs` verifies the authenticated riddle, checks the
  identifying interview text, and reproduces row indexing. The diagram is
  outlined SVG, so its row transcription was manually visually checked, not
  automatically extracted. `research/q-keyboard-S18.json` records inputs,
  hashes, method, interpretations, unresolved components and source URLs.
  All references retrieved 2026-11-29; original snapshots remain ignored.
- This is a bounded source audit: zero new passwords/decryptions, no KDF or
  target changes, no confirmed solution. H/X/Y and the sequence's downstream
  role remain unresolved. V2 checkpoint is still 128,000; worker inputs and
  existing sync process were preserved.

## 2026-11-29 03:11 EST: H context and coordinate consistency S19

- Checked the exact H line in the authenticated upstream plaintext, then
  performed a bounded keyword search over creator-attributed messages in the
  [fingerprinted public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved 2026-11-28, inspected locally 2026-11-29. Only #8385 matched the
  defined search (42/X2SH/exact H wording/Hitchhiker). It says 42 without an
  explicit reply link, following #8383's question about how much mathematics
  was used. This is not an explicit assignment of H. Keyword absence cannot
  exclude indirect hints, edits or missing records; mirror attribution remains
  weaker than authenticated creator authorship.
- Solver records #9336 and #9541/#9542 disagree over how the negation relates
  to 42. The latter explicitly offers a semantic-opposite interpretation.
  No independently established H value follows from these discussions.
- Reproduced an important limitation of the historical coordinate recipe
  #9337: its substituted sequence requires **S=32,H=42,Q=82,B=25**. Substituting
  the S17 complex-number B=-16 model, with either proposed H sign, does not
  reproduce that sequence. The address fit therefore cannot verify that
  operand model or determine H. No location lookup or new full-tuple guessing.
- Reproducer `research/audit-h-context.cjs` checks source hashes, record
  attribution, context, tokenization and all three exact sequence comparisons.
  `research/h-context-S19.json` records the explicit search scope, matching
  IDs, text hashes, UTC timestamps and model results without exporting the
  conversation. All assertions passed. Zero new candidates/decryptions;
  KDFs and target fingerprints unchanged. No solution confirmed, worker input
  changes or duplicate processes; progress remains at v2 checkpoint 128,000.
- Next: return to DBBI/FAED encoding structure. A numerical X2SH password
  experiment needs a consistent B interpretation, independent H evidence and
  an actual rule for X/Y and sequence use.

## 2026-11-29 04:11 EST: nine-symbol ternary packing prediction S20

- Tested a new direct-encoding hypothesis from the exact FAED alphabet/length:
  nine symbols can encode two trits via a 3x3 square; five trits represent
  integers 0..242. The 570 symbols yield exactly 228 bytes without padding.
  This is a structural hypothesis, not an inherited claim of a solved cipher.
- Fixed four models before decoding: alphabetic or first-occurrence DBBI
  symbol order (append the missing letter), each with row/column or
  column/row coordinates. Five-trit values are big-endian, starting at the
  first source symbol. No key permutations, offsets or reversals were searched.
  The independent prediction was readable UTF-8 instructions or recognized
  key material. Positional arithmetic assertions cover 0, 1, 80 and 242.
- All four 228-byte results fail strict UTF-8; ASCII-printable fractions are
  approximately 34.6%, 43.9%, 42.5%, 39.0%. Zero text-review flags, recognized
  WIF/hex/raw-key candidates or puzzle-address matches. This rejects those
  four *direct text/key* models; it does not exclude encrypted payloads or all
  ternary encodings. The S4 suffix starts after 1,076 trits, one trit into a
  five-trit group, so it does not independently mark a byte boundary here.
- Reproducer: `research/audit-ternary-packing.cjs`; complete four-model hashes,
  scope and counts: `research/ternary-packing-S20.json`. Decoded bytes remain
  only in `.gsmg-private/ternary-S20/`. Exact input is the S1-verified
  [creator-hosted source](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused locally with hash checks. No external factual
  claims or new retrievals were needed for this mathematical experiment.
- Zero new AES passwords/decryptions; KDFs and envelope fingerprints unchanged.
  No confirmed solution, input changes or duplicate processes. V2 log remains
  at 128,000. Next encoding work needs an additional source constraint rather
  than expansion of this failed four-model family.

## 2026-11-29 05:14 EST: original Architect-layer reproduction S21

- Returned to an inherited instruction that could constrain further models:
  the Architect text's hundred-fourty wording. Reproduced the entire layer
  from the exact live-upstream-derived phase 3.2 bytes, rather than relying
  on the handoff's quote or a later community paraphrase.
- The 1,539-byte symbolic block requires a specific conversion direction:
  interpret its raw byte values as Latin-1 Unicode characters, then **encode**
  those characters into CP1141. Strict .NET exception fallbacks produce exactly
  1,539 lowercase ASCII letters. Decoding the raw bytes as CP1141 instead is
  the opposite operation and does not reproduce the historical ciphertext.
- Beaufort P=(K-C) mod 26 with THEMATRIXHASYOU reproduces all 1,539 letters
  of the normalized historical Architect text, SHA-256
  `56c43a300e28b86bb43b8dcbae74c43c76bde90b3e1190620fb656f2c94b2241`.
  Checked positional arithmetic and Beaufort involution, upstream/phase hashes,
  strict PKCS#7 on the known AES gate and exact archive equality. This is a
  reproducible previously solved layer, not a Cosmic Duality solution.
- The result includes the hundred-fourty investment phrase; neither BYTE nor
  OFFSET occurs. This establishes the original wording, without disproving
  a possible indirect offset interpretation. No explicit byte-140 operation
  follows from that line. Spacing and hyphens belong to the archive's rendering;
  the directly recovered layer is unspaced uppercase text.
- Reproducers: `research/audit-architect-layer.cjs` and
  `research/convert-phase32-ebcdic.ps1`; compact results and fingerprints:
  `research/architect-layer-S21.json`. Full recovered material stays local at
  `.gsmg-private/phase32-S21/`. Sources: the
  [live upstream page](https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself)
  retrieved 2026-11-28, reused by hash, and the
  [pinned historical recipe](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/README.md).
  One known-gate decryption, zero unknown-target decryptions or new passwords.
  Earlier independent OpenSSL gate verification was not repeated.
- No confirmed solution or worker change; v2 remains at checkpoint 128,000.
  Next: use the recovered wording to constrain a concrete new layering or
  encoding model; do not repeat this known layer or turn its rhetorical
  cipher/password counts into mandatory fields without another bridge.

## 2026-11-29 06:18 EST: exact historical Beaufort reuse gate L8

- Tested a bounded extension of S21's demonstrated upstream cipher: use the
  exact Beaufort key THEMATRIXHASYOU on each complete DBBI/FAED letter run.
  This is a reuse hypothesis, not a creator instruction. No key search,
  permutations, changed period, offsets, reversals or partial strings.
  The inputs are already ASCII letters, so no CP1141 conversion was added.
- Positive control reproduces S21's full 1,539-letter Architect text from its
  exact historical ciphertext and also checks Beaufort involution. Applied
  P=(K-C) mod26, A=0 with the key reset at the beginning of each run. Tested
  each complete transformed result uppercase/lowercase, raw/SHA-256 hex.
  Checked all eight proposals against exact L1-L7 candidate lists: no repeats.
- Completed **8 distinct passwords / 48 AES decryptions**, all three unchanged
  targets, SHA-256 and MD5 EVP derivation, strict PKCS#7. **Zero padding-valid
  outputs**, zero text-review candidates, no confirmed solution. Independent
  OpenSSL output checking had zero records to reproduce; this is not positive
  evidence from the verifier's vacuous all-records check.
- Reproducer: `research/generate-beaufort-reuse-batch.cjs`; source/transform/
  generator hashes and exact scope: `research/beaufort-reuse-L8.json`;
  completed immutable-input checkpoint: `research/checkpoint-L8.json`.
  Candidate file remains ignored at `.gsmg-private/beaufort-L8/candidates.txt`,
  SHA-256 `7ee22e35c450c89df91bef0a0a647fa6ba4fdf501337d316169d182b6c03f498`.
  Source is the S1-verified
  [Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27, and S21's known layer, both reused locally by hash.
- Do not repeat direct Beaufort reuse with this key. Another transformation
  needs an additional constraint. Worker inputs and the existing sync were
  preserved; source v2 progress still ends at checkpoint 128,000.

## 2026-11-29 07:21 EST: paired SHA directives and handoff correction S22

- Inspected both literal directives in the exact S1-verified first textarea,
  including their boundaries adjacent to the small envelope. Prefix-only
  mapping bef -> 256 yields `sha256ourfirsthintisyourlastcommand` and
  `sha256anstoo`. This is consistent with the demonstrated letter-number
  convention and identifies a shared operator model; it does not establish
  either operand's value or a final password.
- Neither firstanswer nor secondanswer occurs in that source. The actual
  suffix anstoo permits ans-two/answer-too readings. The phrase yourlastcommand
  occurs within the first directive, but that does not independently instruct
  use of the suffix itself as a password. A first/second answer pair or XOR
  operation requires additional evidence. L1 already tested its defined
  repeated-hash interpretation; no duplicate hash/candidate sweep was run.
- Corrected `index.html`'s definitive hidden-token assertion and the claim
  that secondanswer proves a first answer exists. Kept the literal strings and
  their interpretive limits visible, with a link to this checkpoint. This
  prevents later experiments from treating an inherited label as solved data.
- Reproducer: `research/audit-sha-directives.cjs`; exact offsets, source and
  generator hashes, normalization rules and presence checks:
  `research/sha-directives-S22.json`. Assertions passed. Source:
  [creator-hosted Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and inspected locally 2026-11-29 without refetching.
- Zero new passwords/decryptions; no KDF or envelope changes, no confirmed
  solution, worker inputs untouched and v2 checkpoint remains 128,000.
  Next: establish the first-hint referent using an original linked record,
  before treating any hypothesized answer pair as cryptographic input.

## 2026-11-29 08:20 EST: first-piece context and exact-hint gate S23/L9

- Traced a specific return-to-first-piece hint in the fingerprinted export.
  Creator-attributed #1710 is the Roses/Yellow/Blue/rabbit-door message. Solver
  #4101 explicitly replies to it, asking whether first means the initial or
  zero piece. Adjacent creator-attributed #4102/#4105 answer that the answer is
  there and first or zero. These creator comments have no explicit reply
  links. The context supports returning to the initial piece, while it does
  not prove #1710 is the later Salphaseion directive's first-hint referent.
  Earlier creator hints exist; no claim that this was the first hint globally.
- Ran a bounded cryptographic test of that possible referent: SHA-256 of the
  entire original #1710 UTF-8 text, or of its lowercase ASCII letters only.
  Use the ASCII hexadecimal digest as password, matching the known earlier
  stage convention. No line subsets, raw-text passwords, extra hashes or
  combinations. Checked against L1-L8 exact candidate files; zero duplicates.
- **2 passwords / 12 decryptions**, all three unchanged envelopes with SHA-256
  and MD5 EVP KDFs and strict PKCS#7: **zero padding-valid outputs**, zero review
  candidates. No possible solution to reproduce independently. This rules out
  only those two exact password models, not the hint's broader interpretation.
- Generator/context reproducer: `research/generate-first-piece-hint-batch.cjs`;
  record IDs, text hashes, attribution, actual reply links, UTC dates and scope:
  `research/first-piece-hint-L9.json`; completed checkpoint:
  `research/checkpoint-L9.json`. Candidate file stays ignored at
  `.gsmg-private/first-piece-L9/candidates.txt`, SHA-256
  `6dcb6f4f5d7c7210934f0a6a435139dd0a30d9d4ef01e3502d6b32771306e646`.
- Sources inspected locally 2026-11-29: the
  [public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved 2026-11-28, and the S22-verified
  [directive page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27. No new web retrieval or external messaging.
- No confirmed solution or worker changes; v2 remains at 128,000. Do not
  repeat direct hashing of this full hint. The open requirement is a concrete
  operation/referent linking the source directives to the unresolved data,
  rather than further permutations of hint labels.

## 2026-11-29 09:16 EST: original-geometry prime-grid sum gate L10

- Tested a concrete bridge between S23's initial-piece context and the S11
  decoded yellowblueprimesmatrixsumlist prefix. Preserve the original 14x14
  grid and assign the first 24 primes to its 24 coloured cells in the already
  demonstrated URL-spiral order. Use the S3 sign model, blue negative/yellow
  positive, with ordinary black=1 and white/near-white=0. This differs from
  L3's reshaped 84-cell DBBI matrix and the inherited binary-grid sums.
  The weighting/sign interpretation remains a hypothesis, not literal source.
- Independently checked the actual image fingerprint, marker positions,
  first-24-prime sequence, black count 86, blue weights 484, yellow weights
  479 and conservation of both row/column totals at **81**. Nothing was changed
  in the image, including its off-white cell. The prime-valued grid's total
  does not reproduce the signed DBBI total 101; no equality was assumed.
- Fixed eight passwords: rows, columns and their two concatenation orders;
  each list concatenated or comma-delimited, then exactly one SHA-256 hex
  digest. No raw, modulo-26, swapped signs or other separators. No exact
  candidate overlaps with L1-L9.
- Completed **8 passwords / 48 decryptions** on the three unchanged targets,
  SHA-256/MD5 EVP, strict PKCS#7. One padding-valid binary result, zero text
  flags, zero structured key candidates or puzzle-address matches. Independent
  OpenSSL reproduced that result byte-for-byte; all material remains local.
  This is not a confirmed solution or evidence validating the prime-grid model.
- Generator `research/generate-prime-grid-batch.cjs`; all lists, inputs and
  model hashes: `research/prime-grid-L10.json`; completed checkpoint:
  `research/checkpoint-L10.json`. Ignored candidate file
  `.gsmg-private/prime-grid-L10/candidates.txt`, SHA-256
  `63266018b0953e218ceb10f857a6d26286b4e516d10b59cca18cb75a1ad10d5c`.
- Sources reused by hash on 2026-11-29: the
  [original grid](https://gsmg.io/img/follow_the_white_rabbit.png), retrieved
  2026-11-27, and S11's independently decoded #8446 from the
  [export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28. No new source retrieval or external messages.
- Worker inputs/sync preserved; v2 still ends at 128,000. Do not repeat these
  sum lists or broaden formatting/sign variants. A further model needs an
  independently testable connection to the unresolved source data.

## 2026-11-29 10:24 EST: Bifid channel binary-payload prediction S24

- Tested whether S5's forced four-letter channel carries a direct binary
  payload, rather than counting the forced pattern as plaintext evidence.
  Fixed the mapping from the actual key-square coordinates: D=00, B=01,
  C=10, E=11. Use even zero-based positions of the complete S5 transform,
  row then column, MSB-first bytes, without deleting BTCSEED. No inversions,
  reversals, offsets or alphabet permutations.
- Independently derived exactly the same 570 bits by interleaving the row
  coordinates of the two 285-symbol halves of the original FAED ciphertext.
  This checks the channel reconstruction from two representations, rather
  than repeating S5's key-order search or L5's literal-letter password gate.
- Result: **71 full bytes plus trailing 11**. The remainder contradicts the
  stated zero-fill model; the bytes fail strict UTF-8, are approximately 31.0%
  ASCII-printable, and contain zero recognized WIF/hex/raw-key candidates or
  puzzle-address matches. No direct text/key payload was established. This
  does not exclude an encrypted payload, another encoding or an intentional
  trailer; the source does not independently prescribe zero filling.
- Reproducer `research/audit-bifid-binary-channel.cjs`; exact mapping, input/
  generator/output hashes and checks: `research/bifid-binary-S24.json`. Full
  bytes stay at `.gsmg-private/bifid-binary-S24/payload.bin`, SHA-256
  `f7b183536c502b773fff37533763332fe470f409fd5d2989d3c0f093439bb34e`.
  Source is the [creator-hosted page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused locally by hash on 2026-11-29, together
  with S5's fingerprinted output. No new external factual claims or retrievals.
- One direct decoding model, zero new AES passwords/decryptions. No confirmed
  solution, no worker/input changes; v2 remains at checkpoint 128,000. Do not
  repeat this fixed mapping or expand its order/alphabet variants without
  additional source evidence.

## 2026-11-29 11:19 EST: fine-grid residual inventory and byte probe S25

- Investigated information discarded by the 25px-cell majority model before
  proposing another key derived from the initial image. Viewed the original
  image and exhaustively classified all pixels, normalizing the previously
  known near-white cell to white. Every one of the **4,900 5x5 blocks** is
  uniform. Against the 14x14 majority grid, **37 blocks / 925 pixels** differ,
  confined to the central overlay's bounds x=160..229,y=150..214 (zero-based).
  This supplies a reproducible inventory of the omitted fine detail.
- One fixed direct-byte model: changed=1, unchanged=0; tight residual crop,
  original top-to-bottom/left-to-right orientation, MSB-first. The 14x13 mask
  yields 182 bits: 22 full bytes plus six zero bits. Bytes fail strict UTF-8,
  are about 18.2% ASCII-printable, and contain zero recognized WIF/hex/raw-key
  candidates or puzzle-address matches. No instruction or key was established.
  No offsets, rotations, inversions or alternative crop sizes were searched.
- The majority-cell background is an assumed underlay; a difference mask is
  not the entire rabbit drawing where its colour matches the background.
  Neither the small lattice nor zero residual bits are independent proof of
  a hidden payload. This negative direct-format result does not rule out
  other steganography or interpretations of the drawing.
- Reproducers: `research/extract-grid-residual.ps1` and
  `research/audit-grid-residual.cjs`; pixel bounds, source/generator hashes,
  exact model and format checks: `research/grid-residual-S25.json`. Full mask
  and bytes remain ignored under `.gsmg-private/grid-residual-S25/`; byte SHA
  `35ae4f8ab8e0b1a72b8f2415bacee2d5af684000f81287b4abed23a0ab82ca71`.
  Source: [original image](https://gsmg.io/img/follow_the_white_rabbit.png),
  retrieved 2026-11-27, reused by hash and visually/pixel-inspected 2026-11-29.
- Fixed an execution portability issue found during reproduction: standalone
  Windows PowerShell could not resolve Get-FileHash in the inherited module
  environment, so the extractor now uses .NET SHA256 directly. Reproduction
  then passed. No source files or existing worker helpers were modified.
- One direct residual model, zero new AES candidates/decryptions, no confirmed
  solution. Worker progress remains at v2 checkpoint 128,000. Do not repeat the
  mask or broaden crop/packing choices without another source instruction.

## 2026-11-29 12:19 EST: separated DBBI payload/marker gate S26/L11

- Tested a new consequence of S2's lossless prime-slot grammar: treat its
  b/be prime tokens as control markers and remove complete tokens before
  reading the ordinary a-i symbols as digits 1..9. Reused the page's demonstrated
  decimal-integer -> hex-byte codec. Unlike S15/L7, this removes the prime
  cells instead of inserting digit zero; no raw-character position deletion.
  Removing control markers is an explicit hypothesis, not a source directive.
- Both known page decimal clues remain exact positive controls. Checked that
  both parses reconstruct the original source and each removes exactly 23
  prime tokens. The 84-cell parse leaves 61 digits / 26 bytes, about 30.8%
  printable; the 83-cell parse leaves 60 digits / 25 bytes, 48.0% printable.
  Both fail strict UTF-8 and contain zero recognized key candidates/matches.
- Also gated ten exact representations: decimal and integer-hex strings,
  raw/one SHA-256 hex, plus SHA-256 hex of integer bytes for each parse. No
  literal invalid-UTF-8 password, arbitrary IV, reversal or offset variant.
  Zero duplicates against L1-L10. **10 passwords / 60 decryptions**, all three
  unchanged envelopes with SHA-256/MD5 EVP and strict PKCS#7: **zero padding
  hits**, zero review candidates. No positive output needed independent
  OpenSSL reproduction; no confirmed solution.
- Generator: `research/generate-stripped-prime-batch.cjs`; full source/parse/
  transform hashes and scope: `research/stripped-prime-L11.json`; completed
  checkpoint: `research/checkpoint-L11.json`. All transformed bytes and exact
  candidates stay ignored in `.gsmg-private/stripped-L11/`. Candidate SHA-256
  `bc03459bc92fee02d531684c0b6095246a3d22c2437eb96db6d2a87fb2d765b9`.
  Source: [verified page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused by hash on 2026-11-29. No new web retrieval.
- Worker and its inputs preserved; v2 log still ends at 128,000. Do not repeat
  the marker-stripped decimal family or reformat these outputs without a new
  constraint. The prime grammar still does not specify the final operator.

## 2026-11-29 13:21 EST: primary issue #78 consistency audit S27

- Retrieved the actual [community issue #78](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/78)
  through the connected GitHub API on 2026-11-29, instead of relying on the
  inherited physical/ghost summary. It is a community proposal dated
  2026-02-19, with zero comments at retrieval; not a creator-endorsed method.
- Its literal binary fragment contains **890 bits = 111 bytes + 2 bits**.
  This contradicts its 730-bit label and the asserted 91/112-byte lengths.
  No unspecified padding or truncation was applied to make its halves fit.
- Two details do reproduce: the sixteen listed strings concatenate to **372
  characters**, and the 65-byte uncompressed public key is a valid secp256k1
  point whose mainnet P2PKH address equals the public puzzle address. Checked
  the public-key address route against the previously validated address helper.
  This is public-key correspondence, not private-key recovery or validation
  of the proposed fragment/XOR/offset interpretation.
- The alleged OP_RETURN statements have no transaction identifiers or raw
  transactions in the issue, so their blockchain provenance is unverified
  here. The post offers multiple unrelated meanings of 140 without an exact
  selection rule. Signature R/S/Z provenance and mathematical validity were
  outside this bounded audit; no nonce or private-key search was attempted.
- Reproducer: `research/audit-issue78.cjs`; retrieved-body/snapshot hashes,
  exact counts and public-key checks: `research/issue78-S27.json`. Full API
  snapshot stays ignored at `.gsmg-private/sources/github-issue-78-2026-11-29.json`.
  Updated `index.html` to state both the reproduced details and the fragment
  inconsistency, rather than presenting an undifferentiated unverified lead.
- Zero new passwords/AES decryptions or worker/input changes. V2 remains at
  checkpoint 128,000; no confirmed solution. Require reproducible fragment
  extraction and transaction provenance before using this issue as a numerical
  constraint. Do not repeat the count/public-key checks on unchanged text.

## 2026-11-29 14:20 EST: exact issue #78 signature verification S28

- Checked one outstanding part of S27: both public R/S/Z tuples in
  [issue #78](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/78)
  **verify mathematically** against its posted secp256k1 public key, already
  shown to match the puzzle address. Canonical DER encoding preserves the
  integer values, including leading-zero/odd-length hexadecimal handling.
  Both R/S pairs are within the curve's scalar range.
- Verified exact posted 32-byte Z values as already computed digests using
  OpenSSL pkeyutl, without -rawin or -digest. Used -pkeyopt digest:sha256 for
  digest-length checking. This follows the
  [OpenSSL 3.5 documentation](https://docs.openssl.org/3.5/man1/openssl-pkeyutl/),
  inspected 2026-11-29, and avoids silently hashing the posted Z a second time.
- Integration controls: Node signs a known message with a public software
  fixture key; Node verifies it; OpenSSL accepts its exact digest and rejects
  a single-bit changed digest. Both controls passed before checking the issue
  tuples. No modified-digest/endian/key search was applied to issue data.
- Reproducer `research/audit-issue78-signatures.cjs`; exact issue-body,
  canonical signature and digest fingerprints, method and counts:
  `research/issue78-signatures-S28.json`. Public-data intermediates stay in
  `.gsmg-private/signature-S28/`. Reused the GitHub snapshot retrieved earlier
  on 2026-11-29; did not refetch or change the proposal.
- These checks authenticate a mathematical relation among the posted data,
  not its blockchain provenance or the issue's nonce-bias/byte-140 claims.
  There is no private-key recovery or confirmed puzzle solution. Zero AES
  candidates/decryptions or nonce searches, no worker/input changes; v2 still
  at 128,000. Next require transaction provenance and a supported cryptographic
  premise before pursuing any signature-based model; do not repeat verification.

## 2026-11-29 15:27 EST: signature transaction provenance S29

- Located S28's two signatures in inputs **0 and 1** of transaction
  [2aa9a4a9...b071b13](https://blockstream.info/tx/2aa9a4a90be819d5122d70c993280785a0508f163521e7b38cebb4db0b071b13).
  The explorer reports block 630001, 2020-05-11 20:02:50 UTC. Exact DER and
  public-key bytes match the issue data. This establishes a concrete source
  for those tuples, beyond their abstract mathematical validity.
- Independently serialized the transaction from explorer JSON, compared it
  byte-for-byte with the separately fetched raw transaction, and recomputed
  its txid. Rebuilt each legacy SIGHASH_ALL preimage using the current input's
  previous P2PKH script and blank other input scripts; both double-SHA256
  results exactly equal the posted Z values. No nonce/private-key search.
- Bounded read-only retrieval: six history pages / 135 unique confirmed
  transactions, matching the explorer's reported count, plus its stats and
  the matched transaction's raw hex. Latest pages contained many incoming
  transactions; the matched historical spend appears on the sixth page.
  Mempool, unrelated addresses, current balances and alleged OP_RETURN
  message provenance were not investigated.
- Reproducer `research/audit-signature-transaction.cjs`; snapshot hashes,
  every paginated URL, exact input matches and preimage checks:
  `research/signature-transaction-S29.json`. Snapshots remain ignored under
  `.gsmg-private/sources/`. No local full node, header chain or Merkle proof
  was used: confirmation status is explorer-reported, while txid/digest binding
  was checked locally. This does not establish a nonce-bias or offset premise.
- Sources retrieved/inspected 2026-11-29: the
  [address-history API](https://blockstream.info/api/address/1GSMG1JC9wtdSwfwApgj2xcmJPAwx7prBe/txs/chain),
  [raw transaction](https://blockstream.info/api/tx/2aa9a4a90be819d5122d70c993280785a0508f163521e7b38cebb4db0b071b13/hex),
  [Esplora documentation](https://github.com/Blockstream/esplora/blob/master/API.md)
  and [signature-hash reference](https://developer.bitcoin.org/devguide/transactions.html#signature-hash-types).
- Zero AES candidates/decryptions or worker/input changes; v2 remains at
  checkpoint 128,000. No confirmed solution. Do not repeat signature/transaction
  reconstruction on unchanged data. A signature-based model still requires
  a supported premise linking these otherwise valid public signatures to a
  puzzle instruction; public availability alone supplies none.

## 2026-11-29 16:22 EST: OP_RETURN message provenance and attribution S30

- Resolved another checkable issue #78 claim using finite history snapshots.
  Both quoted messages exist as exact normalized UTF-8 OP_RETURN payloads:
  [ying-yang message transaction](https://blockstream.info/tx/5c10a19c6ac342810d75546bfb9bfc671c75d5d74a2f0531ada14ca03d2bf177)
  (reported 2025-05-24 04:36:24 UTC) and
  [140-investment message transaction](https://blockstream.info/tx/2b6f8b68f6174e432a2cdd33ce1e46d365e4cef3a51272432baf35fed86bb449)
  (reported 2025-05-23 22:25:59 UTC).
- Both are incoming payments to the address called donation address by the
  issue. Neither spends that receiving address. This does not authenticate
  the receiver/creator as the message author; ownership of sending keys and
  any common ownership were not determined. The literal comments do not
  themselves prescribe XOR, nonce bias, repeated hashing or byte offset 140.
- Scanned all 135 puzzle-address confirmed transactions cached in S29 and
  all four confirmed transactions in the newly retrieved quoted-address
  snapshot, each complete against its explorer count. All **88 OP_RETURN
  outputs** parsed as push-only data. Neither claimed full payload matched
  the puzzle-address history; both matched the other address's history.
  This exact-match result does not exclude paraphrases or other encodings.
- `research/audit-opreturn-claims.cjs` handles direct pushes and PUSHDATA1/2/4,
  with positive fixtures and malformed/non-push rejection checks, strict UTF-8,
  then case/whitespace normalization for full-payload equality. Metadata,
  scope, every snapshot URL/hash and message fingerprints:
  `research/opreturn-claims-S30.json`. Unrelated message payloads stay private.
- Sources retrieved/inspected 2026-11-29: the linked transactions above and
  [quoted-address history API](https://blockstream.info/api/address/1JK27jtvE1wS4VG9k7Zpo8wBufMbYwy3r8/txs/chain),
  plus S29's cached puzzle-address history. Confirmation is explorer-reported;
  no independent full-node/inclusion proof or unrelated-address traversal.
- Zero AES candidates/decryptions, no constructed/broadcast transaction,
  worker/input changes or confirmed solution. V2 remains at 128,000. Do not
  repeat these exact-message checks. Any use as a creator-prescribed operation
  requires independent authorship/instruction evidence, not a donation comment.

## 2026-11-29 17:25 EST: key-independent Morbit obstruction S31

- Tested a specific encoding model suggested by FAED's exact nine-symbol
  alphabet: standard Morbit substitutes the nine dot/dash/x pairs. This is a
  hypothesis from the data shape, not a creator clue or a repeat of S20's
  fixed-width ternary byte packing. Consulted the original
  [ACA Morbit reference](https://www.cryptogram.org/downloads/aca.info/ciphers/Morbit.pdf),
  retrieved 2026-11-29. Its worked WISECRACK example reproduces ONCE UPON A
  TIME using the independently transcribed table.
- Found a simple exact obstruction: **each of FAED's nine symbols has an
  interior doubled occurrence**. A bijection onto all nine pairs must assign
  one label to xx. That label doubled creates interior xxxx, which violates
  the model's x-between-letters / xx-between-nonempty-words grammar. Boundary
  padding cannot repair an interior occurrence. Therefore **zero of the 9! =
  362,880 fixed bijections** satisfy the stated complete-message model;
  no permutation enumeration or English-scoring search was needed.
- This rules out that precise conventional Morbit interpretation only. It
  says nothing about Pollux's many-to-one mapping, a transposition, rekeyed
  segments, corrupted text or nonstandard empty-word separators. Those are
  additional models needing independent justification, not automatic repairs.
- Reproducer `research/audit-morbit-obstruction.cjs`; all nine source witness
  positions/counts, worked-example check, source/reference/generator hashes
  and proof scope: `research/morbit-obstruction-S31.json`. The source remains
  the [verified live-page snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused by hash on 2026-11-29. Reference PDF stays
  ignored locally at `.gsmg-private/sources/ACA-Morbit.pdf`.
- Zero new passwords/AES decryptions; no confirmed solution or worker/input
  changes. V2 still ends at 128,000. Do not spend future runs enumerating keys
  for this unchanged Morbit model; it is structurally impossible as defined.

## 2026-11-29 18:32 EST: Pollux separator obstruction S32

- Tested a distinct established nine-label Morse interpretation, rather than
  varying Morbit keys: Pollux maps each label to one dot, dash or divider,
  allowing many-to-one substitution. Consulted the primary
  [ACA Pollux reference](https://www.cryptogram.org/downloads/aca.info/ciphers/Pollux.pdf),
  retrieved 2026-11-29. Its worked numerical example reproduces LUCK HELPS.
  This is a model from FAED's alphabet shape, not a creator-prescribed cipher.
- Enumerated all **512 subsets** of labels that could stand for dividers.
  **503** cause forbidden xxx; of the remaining nine, one is empty and gives
  a 570-symbol unseparated unit. The other eight require a maximum unit length
  of at least **19** (best divider set cf). Therefore none works for the
  stated complete-message model with units of at most eight symbols, even
  allowing dot/dash combinations that are not valid Morse characters.
- This covers all **19,683** mappings of the nine labels to dot/dash/x
  logically, without enumerating the irrelevant dot/dash choices. It is a
  different obstruction from S31's pair-bijection proof. Positive reference
  and synthetic separator/run-length controls passed; each surviving separator
  set has a recorded exact long-run witness.
- Reproducer `research/audit-pollux-obstruction.cjs`; complete subset counts,
  witness locations/hashes, primary-reference and source fingerprints:
  `research/pollux-obstruction-S32.json`. Source:
  [verified Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused locally by hash on 2026-11-29. Reference
  snapshot stays at `.gsmg-private/sources/ACA-Pollux.pdf`.
- Scope excludes untransposed fixed-label messages with the stated divider
  and unit bounds. It does not reject a custom long-unit system, reordered or
  segmented data, changing keys, omitted separators or corruption. No automatic
  search of those repairs is justified. Zero AES candidates/decryptions,
  no confirmed solution or worker changes; v2 remains at 128,000.

## 2026-11-29 19:28 EST: ordered DBBI/grid sum-link prediction S33

- Tested a stronger prediction behind S3's scalar sum equality, before
  proposing further matrix dimensions or password formatting. If the signed
  DBBI addends directly encode the initial grid's bit counts, can consecutive
  nonempty groups reproduce its 14 row counts, 14 column counts or 24 ordered
  URL-byte popcounts? All three target sequences sum to 101 and come directly
  from the verified source image/URL, rather than a guessed matrix shape.
- Dynamic programming counts **all** contiguous partitions while preserving
  source order, consuming every addend once, with no overlap or dropped tokens.
  Reconstructed both signed models from S2 tokens and checked equality with
  S3's values. Hand-derived unique, ambiguous, signed and impossible fixtures
  passed before the source-data checks.
- **Zero complete partitions** for all six parse/target combinations. The
  84-cell total is 101, but even the first row/byte target cannot be reached
  by a source prefix; the column sequence fails by its second target. The
  83-cell total is 262 and also violates total conservation. Thus scalar
  equality does not extend to this specific ordered contiguous-sum model.
- Reproducer `research/audit-contiguous-sum-link.cjs`; target sequences,
  possible boundary-placement counts, exact DP results and source/model hashes:
  `research/contiguous-sum-link-S33.json`. No large boundary enumeration was
  performed; DP covers the possibilities directly. This is separate from
  L3/L10's specific sum-list password gates and does not repeat either batch.
- Sources reused locally by hash: the
  [Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  and [original grid](https://gsmg.io/img/follow_the_white_rabbit.png), retrieved
  2026-11-27, together with S2/S3 artifacts. Audit time is recorded in UTC in
  the artifact; this journal heading uses EST.
- No new AES candidates/decryptions or worker/input changes; v2 remains at
  128,000, no confirmed solution. Do not repeat contiguous regroupings of
  these same target sequences. Noncontiguous assignments, reorderings or
  another operator require an independent rule; this result does not disprove
  every possible DBBI/grid relationship or establish randomness.

## 2026-11-29 20:32 EST: following-run matrix/ASCII gate S34/L12

- Tested matrixsumlist as an operation on **FAED, the run immediately after
  that binary marker**, rather than L3's DBBI matrix or L10's original image.
  Use the demonstrated a-i=1..9 convention, keep all 570 values, and enumerate
  every exact factor rectangle in source row-major order. The total is 3,079.
  There are 16 possible heights including degenerate vectors, hence **32
  row/column sum vectors**. No guessed one-off dimension or discarded tail.
- The independent decoding prediction was direct printable ASCII byte codes.
  Five vectors meet that format: columns of 10x57, 15x38, 19x30, and rows of
  38x15 and 57x10. Printable format alone does not establish English or a key.
  Vectors outside ASCII 32..126 were rejected without shifting, modulo
  reduction or adding missing values. A small hand-derived matrix fixture
  and total conservation for all 32 vectors passed.
- Tested each full printable string in original/upper/lowercase, raw or one
  SHA-256 hex: **26 distinct passwords**, zero overlap with L1-L11. **156
  decryptions** across the three unchanged targets, SHA-256/MD5 EVP, strict
  PKCS#7: **zero padding-valid outputs**, zero review candidates. No possible
  solution needed independent reproduction; no confirmed puzzle solution.
- Generator `research/generate-faed-rectangle-batch.cjs`; all dimensions,
  extrema, list/output fingerprints and representations:
  `research/faed-rectangle-L12.json`; completed checkpoint:
  `research/checkpoint-L12.json`. Transformed bytes and exact candidates stay
  ignored under `.gsmg-private/faed-rectangle-L12/`, candidate SHA-256
  `df40498054ea9dee9182aaff0a61de81dcb259d6b3cfa5645342ad3b2feab342`.
- Source: [verified creator-hosted page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused by hash. Audit timestamp is UTC in artifacts;
  this heading uses EST. The source supplies the marker/run adjacency, but
  does not explicitly specify this direct ASCII interpretation or dimensions.
- No worker/input changes; v2 remains at 128,000. Do not repeat this complete
  direct-ASCII rectangle family or broaden rejected vectors with numerical
  repairs without an independent instruction.

## 2026-11-29 21:28 EST: per-character decimal-ASCII grammar S35

- Tested a precise alternative to the page's known large-integer codec:
  a-i -> 1..9, then consume the complete run as concatenated **individual
  printable ASCII decimal codes 32..126**, without zero padding or delimiters.
  This interpretation is distinct from converting one whole decimal integer
  to hexadecimal bytes, and from L4's literal numeric passwords.
- Exact tokenization finds **zero complete parses** for either raw run.
  DBBI cannot continue beyond digit offset 2; FAED stops at offset 14.
  Codes have disjoint leading ranges (three-digit values begin with 1;
  two-digit values begin with 3..9), so changing token boundaries cannot
  rescue these prefixes. This also excludes directly encoded printable
  Base64/WIF text under the same scheme, without guessing any words.
- Three hand-derived positive fixtures and truncated/leading-zero negative
  fixtures passed. Both known whole-integer page clues separately reproduce
  their documented text, confirming the distinction between codecs. No
  offset, control-byte, padding, prime-removal or Unicode repair was searched.
- Reproducer `research/audit-decimal-ascii-grammar.cjs`; exact models, source/
  generator hashes, full-parse counts and reachable boundaries:
  `research/decimal-ascii-grammar-S35.json`. Source:
  [verified Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused by hash; artifact timestamps use UTC, this
  journal heading EST. No transformed plaintext or key material published.
- Zero new passwords/AES decryptions, no worker/input changes or confirmed
  solution; v2 remains at 128,000. Do not repeat this direct parser or rerun
  the same numeric-string candidates already covered by L4. Other encodings
  require their own source-supported operation.

## 2026-11-29 22:37 EST: FAED one-based prime-zeroing gate S36/L13

- Tested one specific interpretation of original attributed hint #8000,
  which mentions both primes and zeroing characters: replace FAED's **own
  one-based prime positions** with digit zero, other a-i -> 1..9, then apply
  the page's demonstrated decimal-integer -> hex-byte codec. This is distinct
  from L7's parsed DBBI prime-marker cells and preserves all 570 positions.
  No alternative indexing, insertion/deletion or segment search.
- Verified #8000's exact text and account attribution against the fingerprinted
  export. The hint does not explicitly identify FAED, the positions or this
  codec; those remain model choices. Trial division and an independent sieve
  agree on **104 primes** through 570. An initial incorrect 105-count assertion
  was corrected before candidate generation/AES testing. Both known numeric
  page clues still reproduce their exact text.
- The transformed integer is **237 bytes**, fails strict UTF-8, is about
  39.2% ASCII-printable and contains zero recognized key candidates/matches.
  Tested decimal and hex strings raw/one SHA-256, plus SHA-256 of integer
  bytes: **5 distinct passwords / 30 decryptions**, all three unchanged targets,
  SHA-256/MD5 EVP and strict PKCS#7. **Zero padding hits** or review candidates;
  no positive output to reproduce independently, no confirmed solution.
- Generator `research/generate-faed-prime-zero-batch.cjs`; source/hint,
  position-list, generator and output fingerprints:
  `research/faed-prime-zero-L13.json`; completed checkpoint:
  `research/checkpoint-L13.json`. Exact bytes/candidates stay ignored at
  `.gsmg-private/faed-zero-L13/`, candidate SHA-256
  `a270f2b58e642c1e3f1fbb9eeb6449f854ebeb3c3d3450c99cee61d325955278`.
- Sources reused locally by hash: [Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27, and [public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28. Account attribution in a mirror is not cryptographic
  creator authentication. Artifact audit time is UTC; journal time is EST.
- Zero overlap with L1-L12; worker/input changes none, v2 still 128,000.
  Do not repeat FAED prime-zeroing or broaden indexing/representation choices
  without another independent source constraint.

## 2026-11-29 23:39 EST: original ASCII-127 reply and chronology S37

- Used current original GitHub issue discussions to locate a cited ASCII-127
  lead, then checked the full raw export rather than adopting later captions.
  In #32613, the creator-attributed account directly replies to #32600's
  puzzle-context question about which character to imagine oneself as:
  "I think I'll be going for ASCII 127 myself. But not overly dramatic."
  The reply is dated **2024-11-29 10:47:19 UTC** in the export.
- Independently checked [RFC 20's original ASCII table](https://www.rfc-editor.org/rfc/rfc20.html):
  column 7, row 15 is **DEL / Delete**, decimal 127, hex 7f, bits 01111111;
  127 is prime. This verifies the code identity, not a puzzle operation. RFC
  terminology also distinguishes DEL from a control character in its strict
  sense; no modern keyboard shortcut or shell command was inferred.
- Important chronology: solver #25419 already proposed the first-hint /
  last-command / DEL interpretation on **2024-05-06**, months before the
  attributed reply. Solver #32615 repeats it while explicitly replying to
  #32613. Thus the interpretation is not an independently spelled-out creator
  instruction; #32613 does not name a data object, an index, a deletion count
  or the first-hint phrase. Its exact direct-reply context is still useful
  evidence, without promoting it to a solved operator.
- Reproducer `research/audit-ascii127-context.cjs`; exact record links,
  timestamps, text hashes, bounded creator-account keyword search and RFC
  table checks: `research/ascii127-context-S37.json`. Search 127/ASCII has one
  creator-account match in this export; this does not exclude indirect hints
  or missing records. All assertions passed.
- Sources: [original public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved 2026-11-28; RFC retrieved 2026-11-30 UTC. Discovery reference:
  [original issue #104](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/104),
  read 2026-11-30 UTC. This heading uses EST. Raw issue/RFC snapshots remain
  ignored locally; other issue decryption/sweep claims were not adopted.
- Zero AES passwords/decryptions, no confirmed solution or worker changes;
  v2 remains at 128,000. Next DEL-based work requires a concrete rule or
  independent decoding prediction. Do not treat a literal code name or an
  assumed delete-position-127 operation as source-established.

## 2026-11-30 00:39 EST: fixed Bifid-order radix-nine gate S38/L14

- Investigated a public report's claim that the S5-derived alphabet order is
  canonical numerical data. Inspected the curator's
  [Salphaseion notebook](https://github.com/Naddiseo/gsmgio-5btc-puzzle/blob/master/salphaseion.ipynb)
  as static text only. Verified Git blob
  `242cccd7a30af797c6ff811ba051021e65616766` and local SHA-256. The notebook
  uses the known a-i/o -> 1..9/0 translator and does not mention Bifid; it does
  not independently establish the report's numeric mapping. No notebook code
  was executed or community solve/sweep claims adopted.
- Tested a precise mathematical consequence of the already reproduced S5
  square: its first nine positions DBIFHCEGA provide digits 0..8. Interpret
  each complete DBBI/FAED mapped string as one **base-nine integer**, then
  minimal unsigned big-endian bytes. This differs from S20's fixed five-trit
  units. No new key permutation, alternate radix, endian or length padding.
  Leading zero symbols carry no value in this stated integer model.
- Three small independent radix fixtures and full numeral round trips passed.
  DBBI produces 36 bytes, FAED 226; both fail strict UTF-8, with about 30.6%
  and 42.0% ASCII-printable bytes, and no recognized key material/matches.
- Gated mapped digit/hex strings raw or one SHA-256, plus SHA-256 of integer
  bytes: **10 passwords / 60 decryptions**, zero duplicates against L1-L13,
  three unchanged targets, SHA-256/MD5 EVP, strict PKCS#7. **Zero padding hits**
  or review candidates. No positive output needed independent reproduction.
- Generator `research/generate-bifid-radix9-batch.cjs`; mapping, context/source/
  generator and output hashes: `research/bifid-radix9-L14.json`; completed
  checkpoint: `research/checkpoint-L14.json`. Candidate hash
  `bacc5a7b5f96bdd4d5309f699d4f9b9c6f2643b3d3838f50a5c5dd87008930c0`;
  all transformed bytes/candidates stay in ignored `.gsmg-private/bifid-radix9-L14/`.
- Sources: curator notebook retrieved 2026-11-30; the
  [verified creator-hosted page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused by hash, plus S5. The report's terminology
  comes from [community issue #106](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/106),
  not an explicit creator instruction. No confirmed solution or worker/input
  changes; v2 stays at 128,000. Do not repeat this fixed codec or expand its
  alphabet/radix choices without independent evidence.

## 2026-11-30 01:36 EST: seven-bit channel prediction from ASCII-127 lead S39

- Used S37's newly verified ASCII-127 context as a reason to test one specific
  change to S24's fixed binary channel: **seven-bit MSB-first ASCII packing**.
  Kept the complete source, S5 key, even-index channel, row/column bit order,
  and first-bit origin. No key, bit-offset, inversion or channel search.
  This is a hypothesis motivated by the named code, not a stated creator rule.
- The 570 bits yield **81 characters plus residual 011**. There are 61
  printable/space codes, two line feeds, **18 other below-32 codes**, and
  **zero DEL codes**. Removing literal DEL changes nothing; remaining bits
  do not satisfy the proposed zero-fill framing. No recognized WIF/hex/raw
  key or puzzle-address match. This does not establish a direct instruction
  or key payload, and the bytes were not arbitrarily hashed into passwords.
- Hand-derived AZ, residual, DEL and NUL fixtures passed. Reproducer:
  `research/audit-sevenbit-channel.cjs`; exact mapping/source/reference hashes,
  format counts and result fingerprint: `research/sevenbit-channel-S39.json`.
  Full bytes stay ignored at `.gsmg-private/sevenbit-S39/payload.bin`, SHA-256
  `42132b6ecdaf68a252b711a31df6c200d6864e48a9f88a3845c91efdf86ec9c5`.
- Sources reused by hash: the [verified page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27, S5/S37 artifacts and
  [RFC 20](https://www.rfc-editor.org/rfc/rfc20.html), retrieved 2026-11-30 UTC.
  RFC 20 embeds seven-bit codes in eight-bit bytes; it does **not** prescribe
  this packed puzzle stream. Valid ASCII range alone therefore proves nothing.
- Zero AES candidates/decryptions or target changes (fingerprints remain in
  checkpoint L14), no worker/input changes; v2 still 128,000, no confirmed
  solution. Do not repeat this packing or vary alignment/alphabet without
  another independent instruction. Other interpretations of DEL remain open.

## 2026-11-30 02:36 EST: original-poster PNG filter-generation audit S40

- Investigated the concrete numerical claim in solver record #49536, using
  the **1048x1556 original poster**, distinct from the 350x350 grid. Verified
  every PNG chunk CRC, inflated RGBA scanline lengths and filter types:
  **None=1, Sub=91, Up=1,464**. The single None row is zero-based **1416**,
  one-based 1417. The claimed 140 remaining rows includes that row: there
  are **139 rows strictly after it**. These source facts reproduce, but no
  extraction rule follows merely from Sub-count 91 matching DBBI length.
- Tested ordinary filter-selection explanations using the published minimum
  absolute signed-residual heuristic. Across all five filter types it matches
  **1,464/1,556 rows**; at row 1416, None is the **unique** minimum even when
  all five types are allowed. Restricting the available types to the observed
  0/1/2 reproduces **all 1,556** choices. That restriction was selected after
  inspecting the file, so it is not an independently identified encoder or
  proof that the observed encoding is unintentional.
- A separate native Windows System.Drawing PNG round-trip preserves **every
  decoded pixel** but uses None on all rows. This does not match the original
  encoder; it demonstrates that these counts are not pixel invariants. Both
  the mismatching baseline and unrestricted heuristic are retained in results.
  Original source bytes were preserved; only a new ignored copy was encoded.
- Reproducer `research/audit-poster-png-filters.cjs` and native helper
  `research/roundtrip-poster-png.ps1`; CRCs, filter sequence/hash, exact row
  costs, all comparison policies and attribution metadata:
  `research/poster-png-filters-S40.json`. Hand-derived fixtures for all five
  inverse filters and Paeth ties passed. Analysis copies remain ignored in
  `.gsmg-private/png-filters-S40/`.
- Sources: [creator-hosted poster](https://gsmg.io/puzzle), retrieved
  2026-11-27; the [public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved 2026-11-28 (#49536 is solver-authored, not creator-attributed);
  [current PNG filter specification](https://www.w3.org/TR/png-3/) and
  [original filter-selection recommendation](https://www.w3.org/TR/REC-png-961001#Filter-selection),
  inspected 2026-11-30. No new source-image download was needed.
- Zero AES candidates/decryptions, no confirmed payload or solution; worker
  inputs unchanged, v2 still 128,000. Format heuristics cannot prove absence
  of steganography. Do not convert these counts into coordinates, byte-140
  offsets or a key without an independently specified extraction operation.

## 2026-11-30 03:42 EST: exhaustive raw-order binary-label prediction S41

- Tested a different binary model from the reordered S24/S39 Bifid channel:
  one fixed bit per raw a-i symbol in original FAED order. Motivation is the
  page's demonstrated ABBA binary substitution plus the independently decoded
  yinyang clue; neither explicitly prescribes this many-label encoding.
  Enumerated **all 512 assignments**, with first-symbol origin and 7/8-bit
  MSB-first groups. No coordinate transform, deletion, offset or word guessing.
- **No wholly printable mapping**, and none reaches 95% allowed ASCII
  (including tab/LF/CR), in either framing. Seven-bit best is **73/81 = 90.1%**;
  eight-bit best **39/71 = 54.9%**. No recognized WIF/hex/raw-key candidates or
  puzzle-address matches. Incomplete residual bits remain recorded, not repaired.
- A key-independent check strengthens the eight-bit result: **all nine source
  labels occur at complete-byte MSB positions**. If these bytes are strict
  seven-bit ASCII, every label must be zero, yielding only NULs. Thus no
  nonconstant fixed map can produce wholly ASCII text at this origin.
- Source-positive control decodes the actual first binary run to matrixsumlist;
  hand-derived seven-bit AZ and residual fixtures also pass. Reproducer:
  `research/audit-binary-label-substitution.cjs`; full scope/counts, all nine
  MSB witnesses and input/generator/result hashes: `research/binary-label-S41.json`.
  Best-format byte samples stay ignored in `.gsmg-private/binary-label-S41/`;
  no decoded payload or supposed password was published.
- Source: [verified Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused by hash. No new external retrieval was needed.
  Zero new passwords/AES decryptions or target changes (checkpoint L14),
  no worker/input changes, v2 still at 128,000; no confirmed solution.
- This excludes only the defined direct printable-character model, not binary
  ciphertext or a changing/reordered map. Do not repeat it or hash its binary
  outputs into another password family without a separate source-supported rule.

## 2026-11-30 04:46 EST: DBBI/Cosmic block-size link and checksum prediction S42

- Identified a concrete matrix-dimension constraint across verified inputs:
  DBBI's two complete parses contain **83/84 cells**; Cosmic contains **83
  16-byte ciphertext blocks**, or **84** blocks when including its 16-byte
  OpenSSL header/salt. The first envelope block is header/salt, not a stored
  IV. This exact size relation avoids guessing a new rectangle width, but
  does not by itself establish any decoding operator.
- Tested one explicit independently checkable prediction from matrixsumlist
  and the ordinary a-i=1..9 range: each ordinary DBBI cell equals the decimal
  digital root of the corresponding 16-byte row sum. Excluded prime control
  tokens rather than inventing their numeric content. Literal source order,
  exactly those two layouts; no permutations, offsets or changed arithmetic.
- Ciphertext-only/83-cell model matches **5 of 60** ordinary cells, failing
  already at position 1. Whole-envelope/84-cell model matches **9 of 61**,
  failing at position 4. Its header-row match is only an isolated match;
  neither model satisfies the stated checksum prediction. No password was
  derived from these failed comparisons and no significance claim is made.
- Reproducer `research/audit-dbbiblock-checksum.cjs`; full dimensions, target/
  source/parse hashes, comparison fingerprints and mismatch witnesses:
  `research/dbbiblock-checksum-S42.json`. Hand-derived digital-root fixtures
  and an independent repeated-digit-sum computation agree on every actual row.
- Source: [verified creator-hosted page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27, plus exact locally fingerprinted Cosmic envelope and
  S2 parses. No new network retrieval. Zero AES candidates/decryptions or
  KDF changes; worker inputs untouched, v2 still 128,000, no confirmed solution.
- Keep the exact size relation available for an independently constrained
  model, but do not repeat this digital-root test or turn it into a search
  over checksum functions, row selectors or input reorderings without a rule.

## 2026-11-30 05:41 EST: marked-cell/DEL bridge and single-bit deletion S43

- Combined verified observations from S6/S11/S37: the uniquely marked grid
  cell has gray channels FE = 254, and **eight-bit reversal maps 11111110
  to 01111111 = 127 = DEL**. Ordinary white FF is unchanged by reversal.
  Bit reversal is demonstrated in the original binary hint, but applying its
  bytewise component to image channels is still a hypothesis. It is also not
  the only numerical operation relating 254 and 127.
- Solver #66395 already juxtaposes these two bit patterns; this is an
  independent check against the actual marked-cell value and verified ASCII
  identity, not a claim of first discovery. That record's underdefined
  prime-comparison recipe was not used or promoted to creator instruction.
- Tested one explicit consequence: if the marked cell represents DEL,
  remove **its logical bit** at zero-based spiral index **163**, then regroup
  from the original first bit. This differs from S9's selected-byte URL
  deletion and keeps the already demonstrated grid direction/origin fixed.
- Result: 195 bits, **24 full bytes plus 000**, preserving the known host
  prefix but containing **three non-ASCII bytes** and failing strict UTF-8.
  It is not a syntactically valid decoded route. No URL probes, character
  substitutions, extra deletions, offsets or arbitrary output hashing.
- Reproducer `research/audit-offwhite-del-bit.cjs`; input/record/generator
  hashes, exact bit indices and output checks:
  `research/offwhite-del-bit-S43.json`. Payload remains ignored at
  `.gsmg-private/offwhite-del-S43/deleted-bit.bin`, SHA-256
  `cfd28c37d2de9511addc57369ab66b13f44c8b9978086ed5255e1ccd1941ecec`.
- Sources: [original grid](https://gsmg.io/img/follow_the_white_rabbit.png),
  retrieved 2026-11-27; [public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved 2026-11-28 (#8446, #32613, #66395); and S37's
  [RFC 20 check](https://www.rfc-editor.org/rfc/rfc20.html), retrieved
  2026-11-30 UTC. All reused by hash, no new external retrieval.
- Zero AES candidates/decryptions, no confirmed solution or worker changes;
  v2 still 128,000. The numerical bridge remains available as a clue candidate,
  but this bit-deletion route model fails. Do not repeat it or broaden URL
  mutations without an independently decoded operation.

## 2026-11-30 06:42 EST: lossless textarea-format/whitespace audit S44

- Tested whether compact source extraction had discarded a separate layout
  channel or an explicit matrix dimension. The first textarea is **2,149
  characters**: exactly **1,075 compact characters separated by 1,074 single
  ASCII spaces**, one hard line, no leading/trailing whitespace. Reconstructing
  it with a fixed single-space formatter matches the raw source exactly.
- Consequently, the statistically noted FAED 538/32 split has the same
  ordinary space as every other adjacent pair. It has no source newline,
  variable gap or invisible non-ASCII delimiter. This distinguishes S4's
  statistical boundary from an explicitly authored data-field boundary.
- The Cosmic textarea similarly reconstructs exactly: one initial LF, then
  **28 full 64-character lines**, LF-separated, without a trailing LF. No
  non-ASCII characters occur in either field. Tags specify width 100% and
  height 200px, with no rows/cols/wrap attributes or hard DBBI/FAED row grid.
  This does not make browser-rendered wrapping an authored matrix dimension.
- Each 64-character Base64 line represents 48 bytes / three envelope blocks;
  28 lines therefore account mechanically for 84 blocks. This is the same
  envelope-size information observed in S42, not another independent clue.
  No decoding/password operation was inferred from these formatting counts.
- Reproducer `research/audit-textarea-whitespace.cjs`; exact identities,
  raw/compact hashes, whitespace codepoints, tag attributes and tail boundary
  offsets: `research/textarea-whitespace-S44.json`. Every reconstruction and
  fingerprint assertion passed. This tests a previously discarded input channel,
  rather than repeating source authentication or a candidate batch.
- Source: [verified Salphaseion snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27, reused by hash with no refetch. Zero new AES passwords/
  decryptions, unchanged envelope fingerprints, no worker/input changes; v2
  still 128,000, no confirmed solution. This excludes irregular textarea
  whitespace in this snapshot only, not content-level encoding, historical
  versions, other resources or every form of steganography.

## 2026-11-30 07:41 EST: case-route payload comparison and FE remark context S45

- Checked a fresh original context for the FE lead. Creator-attributed #32699
  explicitly replies to #32696 about /PUZZLE versus /puzzle and says the
  distinction is not expected to affect the puzzle. Solver #32700 discusses
  frontend/backend handling; adjacent creator #32701 mentions FE guys without
  an explicit reply link. Solver #32702 then replies with FEFE. This context
  is not an explicit creator instruction or confirmation of an FEFEFE marker;
  possible wordplay remains interpretive.
- Tested the source-version prediction using only the two explicitly named
  routes and the image actually linked by the uppercase route. Current
  [lowercase /puzzle](https://gsmg.io/puzzle) returns the 1048x1556 PNG poster;
  [uppercase /PUZZLE](https://gsmg.io/PUZZLE) returns HTML directly linking the
  [350x350 image](https://gsmg.io/img/follow_the_white_rabbit.png). Both image
  bodies match their previously verified fingerprints. The current HTML is
  static; it cannot establish all details of the historical Vue discussion.
- Extracted the poster's top square from its measured red-separator boundary
  at row 1047, divided into 14x14 bins, and used the same fixed colour
  classifier as the small-grid audit. **All 196 dominant cell classes match**,
  minimum majority 62.86%. Both yield the same known URL, **101 one bits** and
  trailing **0000**. This is logical-payload equality, not whole-image pixel
  equality; the poster has additional artwork and different dimensions.
- Reproducers `research/audit-case-routes.cjs` and
  `research/extract-poster-logical-grid.ps1`; response/context hashes, exact
  source links, measured bounds, payload and attribution checks:
  `research/case-routes-S45.json`. An initial case-only filename collision on
  Windows was corrected with distinct filenames and one lowercase refetch:
  **four GETs total**, including the linked image. Original cached sources
  were untouched; response/analysis files stay in ignored
  `.gsmg-private/case-routes-S45/`. No forms or site JavaScript executed.
- Sources retrieved 2026-11-30: the three linked creator-hosted resources;
  context from the [export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28, #32696/#32699/#32700/#32701/#32702. Mirror attribution
  is not cryptographic authorship. No new AES passwords/decryptions, confirmed
  stage or worker/input changes; v2 remains at 128,000. Do not repeat this
  case comparison or treat frontend terminology as a specified colour operation.

## 2026-11-30 09:51 EST: prime grammar across the adjacent binary word S46

- Tested a concrete explanation for S3's missing 24th marker: perhaps the
  91-symbol DBBI endpoint is premature, since the next 104 source symbols are
  also a/b and share the first textarea's uniform spacing (S44). Continued
  both complete S2 parses in unchanged source order into that exact next word.
  No characters were edited, omitted, reordered or reused.
- The control decodes those 104 a/b symbols as eight-bit ASCII to
  `matrixsumlist`. Their SHA-256 is
  `29b59b580d592d009d10d3513e92b4466c79934cbf1a8b7d5710e23b924626a5`.
  Source, seed token reconstruction, prime positions and S3 colour identities
  pass assertions. Because the continuation starts with a and contains no e,
  there is no cross-boundary be token or extra tokenization branch.
- Both parses reach the 24th prime, **cell 89**, after appending five or six
  symbols respectively. Both produce **b / blue**, contradicting the original
  image's **yellow** 24th marker under S3's fixed b=blue, be=yellow mapping.
  Both then fail the grammar at **cell 97**, where source a cannot be a prime
  token: appended symbol 13 for the 84-cell seed, 14 for the 83-cell seed.
  Neither can consume the whole binary word. The 12/13 shorter nonempty
  prefixes do parse; therefore prime grammar alone does not establish the
  exact endpoint at 91 source symbols. This is a failed boundary-extension
  model, not proof that every possible mixed encoding is excluded.
- Reproducer `research/audit-prime-boundary-extension.cjs`; fingerprints,
  tested prefix lengths, source offsets, failures, counts and unchanged target
  envelope hashes: `research/prime-boundary-extension-S46.json`. Source:
  [creator-hosted Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused by verified hash; no new network requests.
  Exactly two seed continuations; no AES passwords/decryptions or KDF operation.
  No possible plaintext/key material published. No worker/input changes;
  latest v2 checkpoint remains 128,000. No solution is confirmed.
- Next: require a separate source constraint for a missing-marker operation or
  a new DBBI/FAED generation model. Do not repair colour mismatches by changing
  arbitrary symbols, extending/restarting this grammar, or trying passwords
  derived from the failed continuation.

## 2026-11-30 10:54 EST: joint Bifid/header and statistical-tail model S47

- Tested a new prediction joining two previously separate observations: S4's
  exact 538/32 FAED boundary and S5's fixed-square BTCSEED prefix. If that
  boundary separates independently Bifid-encoded fields while preserving the
  proposed header, decoding the 538-symbol prefix separately should retain
  BTCSEED. Used exactly the existing `DBIFHCEGAKLMNOPQRSTUVWXYZ` square, with
  periods 538 and 32, compared with the existing whole-period-570 control.
  No period/key/offset/alphabet search or password representation was added.
- The whole-message control reproduces the exact S5 output fingerprint and
  seven-letter header. The segmented model retains **only the first header
  letter** and has decoded SHA-256
  `c1bd136d3e9fff28c706930b3ce7f604ce3a715fde0fb91c81f3a24db46c37f9`.
  Thus the statistical suffix and noticed header do not corroborate this
  specific independent-field model. They are not separately verified layers;
  this does not exclude other tail roles or prove Bifid generally unintended.
- Both transforms re-encode exactly to their source chunks using the inverse
  algorithm. A hand-derived two-letter fixture checks both directions. This
  checks implementation consistency, not semantic correctness. All derived
  text is kept in ignored `.gsmg-private/bifid-tail-S47/`; tracked artifacts
  contain hashes, lengths and header-match counts rather than new plaintext.
- Reproducer `research/audit-bifid-tail-segmentation.cjs`; inputs, generator
  hash, two models, checks and unchanged envelope fingerprints:
  `research/bifid-tail-segmentation-S47.json`. Source:
  [creator-hosted Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27; verified cached bytes reused without a network request.
  No AES passwords/decryptions or KDF operation; original worker/inputs
  untouched, latest checkpoint still 128,000. No solution is confirmed.
- Next: seek an independently specified operator for DBBI/FAED or the tail.
  Do not sweep Bifid periods to recover an already noticed word, or use the
  failed segmentation as grounds for new unstructured password batches.

## 2026-11-30 11:52 EST: door-tuple date prediction and reply-chain audit S48

- Tested a previously unexamined numeric lead in the original mirrored chat:
  creator-attributed #6884 describes another door with brace tuple **1,4,21**.
  Before interpreting this as DBBI/FAED indices, checked the prediction that
  these are a date. The record's Unix timestamp is **2021-04-01T06:57:38Z**:
  day/month/two-digit-year matches all three numbers exactly.
- Crucially, #7528 directly replies to #6884 asking whether this is a usable
  hint given its April-first date. Creator-attributed #7529 directly replies
  to #7528 by invoking what happens on April first. Solver #7531 then calls it
  a joke. The exact date and explicit two-hop reply chain strongly support
  that reading; the solver's conclusion alone is not the evidence. This is
  not a source-backed 1/4/21 selection rule, and no index variants were tested.
- Reviewed all **six** creator-account messages matching case-insensitive
  `door` in this export: #1710, #3923, #4590, #6884, #8000, #66903. The general
  additional-door lead remains real context. December #8000 still mentions
  primes and zeroing, but has no reply link identifying the April tuple;
  it cannot silently reauthenticate those numbers. July 2026 #66903 replies
  directly to #66901's social/laptop discussion, not a newly decoded stage.
  Exact keyword coverage is not coverage of synonyms, other accounts or
  records absent from the mirror.
- Reproducer `research/audit-door-date-hint.cjs`; date checks, reply links,
  record timestamps/text hashes, source/generator fingerprints and unchanged
  ciphertext envelope hashes: `research/door-date-hint-S48.json`. Source:
  [public Telegram export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28; verified cached bytes reused without new requests.
  Attribution is to the mirrored account, not independently proven authorship.
  No plaintext/key publication, AES passwords/decryptions or KDF operation;
  worker/inputs unchanged and latest checkpoint remains 128,000.
- Next: continue requiring a concrete source object/operator for the unresolved
  additional-door and prime/zeroing leads. Do not turn the date tuple into a
  new candidate family or treat a social hidden-door remark as puzzle progress.
  No solution is confirmed.

## 2026-11-30 12:48 EST: yin-yang milestone versus cover recognition S49

- Checked a concrete source interpretation before building on it: does the
  acknowledged Cosmic Duality book cover already constitute reaching the
  creator's later yin-yang milestone? S13/S14 verified the cover identification;
  this run audits the later milestone claims rather than repeating that work.
- Original mirrored record #8311 acknowledges the cover in a direct reply to
  #8310 on **2022-12-11**. Attributed #9599 on **2023-08-06** says reaching
  yin-yang should permit solving the same day. Attributed #39224 on
  **2025-04-28** still says the author does not think anyone has found it,
  with an estimated two hours after reaching it. This chronology does not
  support equating the earlier cover recognition with a completed layer.
  It does not prove nobody privately solved it: the author may not know.
- Also checked attributed #9607's explicit reply to solver #9605, which asks
  whether another URL remains and proposes a broad brute force. The response
  says the information is already available. Its context supports avoiding a
  presumption of missing external information, but its combined question and
  terse answer do **not** prove that no additional URL exists. Attributed
  #32579's later microstep/same-day remark likewise specifies no algorithm.
- Exhaustive creator-account keyword check for explicit English yin/ying-yang
  spellings returns only #9599 and #39224 in this snapshot. This is a bounded
  spelling search, not coverage of synonyms, attachments or missing records.
  Expected solve durations are neither demonstrated timings nor operands;
  no literal timing, cover-name or book-text password batch was generated.
- Reproducer `research/audit-yinyang-milestone.cjs`; chronology, exact reply
  links, record text hashes, source/generator hashes and unchanged target
  envelope fingerprints: `research/yinyang-milestone-S49.json`. Source:
  [public Telegram export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28; verified cached bytes reused without new requests.
  Mirror attribution is not independently proven authorship. No new AES
  passwords/decryptions, KDF operation or published derived plaintext/key;
  worker and inputs untouched, latest checkpoint remains 128,000.
- Next: a yin-yang proposal must predict a reproducible transformation or open
  an authenticated target, rather than merely identify the already known cover.
  Do not turn estimates into indices or use them to justify a broad URL search.
  No solution is confirmed.

## 2026-11-30 13:52 EST: direct whole-number encoding without a zero label S50

- Tested a distinct encoding constraint from the raw source alphabet. Both
  unresolved runs use all nine a-i labels and omit o/zero, while zero is
  available in the nearby already-decoded decimal word fields. Model these
  nine nonzero labels directly as values 1-9 with recurrence **N=9*N+digit**,
  then encode the resulting integer as minimal unsigned big-endian bytes.
  This preserves the source's alphabetical digit values without borrowing
  S5's square or introducing a tenth label. It differs from S38's ordinary
  0-8 Bifid-position radix-nine model and S20's blockwise trit packing.
- Scope: exactly **two full-stream decodes**, original order, no segmentation,
  reversals, offsets, key permutations or radix search. Seven hand-derived
  fixtures and inverse conversion back to both exact inputs pass. Source hash
  and each nine-label alphabet are asserted. These checks validate the stated
  recurrence; they do not prove the creator intended it.
- DBBI gives **36 bytes**, SHA-256
  `15cfa0c4fd37fa2a3cf4a8bd71ee21c8e6efd4737ee4434aac69c473fc7f77d5`,
  14/36 allowed ASCII bytes. FAED gives **226 bytes**, SHA-256
  `1897795eef2a1b58f87b5a5a10c741bdbc3f66b82bb18150587390f2c225ad97`,
  86/226 allowed ASCII bytes. Both fail strict UTF-8 and contain no recognized
  WIF, 64-hex key token or raw 32-byte key. No puzzle-address match results.
  This rejects a direct text/recognized-key reading, not every binary layer.
- Reproducer `research/audit-zeroless-integer.cjs`; input/generator hashes,
  recurrence, fixtures, counts, key-inspection aggregates and unchanged target
  envelope hashes: `research/zeroless-integer-S50.json`. Derived bytes remain
  ignored in `.gsmg-private/zeroless-S50/`. Source:
  [creator-hosted Salphaseion page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27, reused by verified hash without refetch. No AES passwords,
  decryptions or KDF operation; no worker/input changes, latest v2 checkpoint
  remains 128,000. No solution is confirmed.
- Next: seek an operator tied to another actual source constraint. Do not
  expand this fixed no-zero model with alphabet/radix permutations or convert
  unstructured output into arbitrary raw/hashed password variants.

## 2026-11-30: cross-image prediction for the off-white patch S51

- Tested a new prediction for S6's FEFEFE anomaly, distinct from S45's logical
  colour-class comparison: does the full poster preserve the exact near-white
  value in the same cell, or is it confined to the small image? Reused the
  verified original poster and small-image palette artifact. No source pixels
  were edited and no source images were refetched.
- Exact RGB census of the poster's 1047x1047 top square gives **5,625 FEFEFE
  pixels**, one **filled 75x75 rectangle**, inclusive bounds **x=300..374,
  y=525..599**. These are exactly three times the small image's 25x25 patch
  bounds (using exclusive right/bottom edges for scaling); count is nine times
  its 625 pixels. The poster grid has the same five RGB values as the small
  grid. The tested off-white value is preserved, not lost in coarse classes.
- Fixed floor-divided cell bins put small edge strips into adjacent bins,
  because the source square is 1047 rather than 1050 pixels. An eight-pixel
  inset avoids that boundary overlap: only the predicted cell, zero-based
  row 7 / column 4, has any FE interior pixels, and all **3,422/3,422** of its
  interior pixels are FEFEFE. Neighboring bin counts are not additional gray
  cells. Rectangle area equals the complete FE pixel count.
- Reproducers `research/audit-poster-offwhite.cjs` and native pixel helper
  `research/measure-poster-offwhite.ps1`; complete compact palette, affected
  bins, bounds, source/helper/generator hashes and unchanged envelope hashes:
  `research/poster-offwhite-S51.json`. Native measurement stays ignored in
  `.gsmg-private/poster-offwhite-S51/`. Sources: [poster](https://gsmg.io/puzzle)
  and [small grid](https://gsmg.io/img/follow_the_white_rabbit.png), retrieved
  2026-11-27 and reused by verified fingerprints. Only the top grid square is
  censused; no claim is made about the footer's palette or hidden data.
- The successful preservation prediction rules out this being exclusive to
  the small file. Both images may share an ancestor, so this is **not** two
  independent witnesses of author intent. It identifies no DEL operator,
  deletion index or new route. Zero passwords/AES decryptions/KDF operations;
  worker and inputs unchanged, latest v2 checkpoint still 128,000.
- Next: retain the shared FE patch as source evidence, but require a separate
  operator/payload prediction. Do not repeat S43's failed marked-bit deletion
  or S9's route mutations. No solution is confirmed.

## 2026-11-30 15:58 EST: alternative short Salphaseion assembly S52 / L15

- New source-backed target hypothesis from [original issue #122](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/122),
  retrieved 2026-11-30 using the GitHub connector. The live-page snapshot's
  first 64-character Base64 fragment alone decodes to **48 bytes**, including
  Salted__ and salt, leaving **32 ciphertext bytes**. The source's binary
  enter marker separates it from another 64-character fragment. Concatenating
  those fragments gives the existing 96-byte envelope, but exact byte matching
  that concatenation does not independently prove the intended assembly.
- The [contributor response](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/122#issuecomment-6757145825)
  prefers joining by analogy to another puzzle, rather than citing a creator
  confirmation. Its unscoped test report and the issue's quoted 79-byte
  plaintext hash are not authenticated solutions. No community code executed.
  Creator page [source](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  was retrieved 2026-11-27 and reused by verified hash. Issue and comment cache
  remains private; hashes and attribution scope are in the compact artifact.
- Short-envelope SHA-256 is
  `f35efe2236bf60310e7b645ad297b70c6fd1670e5717d7601f5319e69d489b1b`,
  salt **3ab585348552415d**. Asserted exact equality to the first 48 bytes of
  the existing 96-byte target, retaining the first fragment's terminal z.
  Other three original target fingerprints and core tester remain unchanged.
  The new padding boundary is after ciphertext block two rather than five;
  old failures at block five do not exhaust this hypothesis.
- Bounded batch L15 reuses exact, hash-checked completed L1-L14 input files,
  deduplicated to **617 distinct UTF-8 passwords**, without inventing new
  variants. Candidate-lines SHA-256:
  `49d8a47912114b2ccf67ce8e06a119d17c55557affd190d9a11e859bd9a46b88`.
  AES-256-CBC with EVP_BytesToKey, one iteration, SHA-256 and MD5, strict PKCS#7:
  **1,234 decryptions, one valid-padding result, zero text-review candidates,
  zero structured keys/address matches**. The one binary result independently
  matches OpenSSL byte-for-byte. It is a padding coincidence, not a solved gate.
- New bounded/resumable runner `research/test-short-salphaseion.cjs` imports
  the unchanged validated core tester; manifest hashes all fourteen prior
  input/checkpoint identities and refuses changed inputs on resume. Completed
  checkpoint `research/checkpoint-L15.json`; source interpretation, fingerprints
  and aggregate verification `research/short-target-S52.json`. All padding
  plaintext/password records remain ignored under `.gsmg-private/short-L15/`.
  The original dictionary worker/inputs and progress sync were untouched;
  latest v2 checkpoint is still 128,000.
- Next: keep both finite target assemblies explicit when testing a genuinely
  new justified password. This finite negative batch does not choose between
  the readings; do not repeat L1-L14 passwords on the short target. No rule
  has been established for interpreting the remaining 48 bytes separately.
  No solution is confirmed.

## 2026-11-30 16:57 EST: reproduce issue #108 without assuming its chain S53

- Checked [original issue #108](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/108)
  and its comments, retrieved 2026-11-30 via the GitHub connector. It claims
  two Base64 corrections and an MD5 decryption yielding 79 binary bytes,
  then interprets fixed 32/32/15-byte slices as keys and downstream data.
  Reproduced its exact claimed password/parameters rather than accepting or
  dismissing the claim from its title or the comments' opinions.
- The issue's entire quoted fixed blob **already equals our unedited verified
  96-byte source envelope**. Source Base64 positions 18 and 51 already contain
  J and s, the purported replacement characters. No edit was applied. This
  establishes the state of our 2026-11-27 snapshot, not all historical versions
  of the page; it does not establish that a correction was ever necessary.
- Exact public-claim password fingerprint:
  `a35346830e8e94ea068ec6606a59f2bd7b21c2ad1fe042a05c9b75b740b85f28`.
  AES-256-CBC, EVP_BytesToKey **MD5**, one iteration, strict PKCS#7 yields
  **79 bytes**, SHA-256
  `1449a2178eea7c0e3fabac8c1ad2afa294be4fc1800c594a025a056e88c626bf`.
  Independent OpenSSL decryption matches every byte. Output fails strict
  UTF-8 and the text-review heuristic. Its hash differs from the separate
  unverified 79-byte hash quoted in issue #122; equal length is not identity.
- All three issue-quoted 32/32/15-byte fields match the corresponding output
  slices, and the quoted checksum-valid WIF encodes the first 32-byte slice.
  Those matches are reproducible arithmetic, but a WIF constructed from the
  same bytes is not independent authentication. Testing each 32-byte slice
  as a scalar with both compressed/uncompressed addresses gives **zero prize
  address matches**. Arbitrarily selected binary chunks can be valid scalars;
  the four address constructions are not evidence of meaningful key structure.
  No claimed downstream chain has been verified in this run.
- Reproducer `research/audit-issue108-decryption.cjs`; exact parameters,
  password/source/generator fingerprints, source-position comparison, aggregate
  field/key checks and independent verification: `research/issue108-decryption-S53.json`.
  Issue cache and all decrypted bytes/key-like chunks stay ignored in
  `.gsmg-private/sources/` and `.gsmg-private/issue108-S53/`; no new plaintext,
  password or private key is published. One exact Node decryption plus one
  independent OpenSSL reproduction per audit invocation; no candidate sweep.
  Creator [page snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27 and reused by verified hash; envelope fingerprint remains
  `9e2831e1b34b5f34796df47ccaf6530d48d371c61a6bff84d60db1064fa7a258`.
- Next: treat this as a verified binary result with an unverified meaning.
  Any proposed continuation must authenticate an independently sourced object
  or match a prize key, rather than recursively re-encode these same bytes.
  Do not repeat the exact MD5 claim or introduce arbitrary ciphertext edits.
  Worker/inputs unchanged, latest checkpoint remains 128,000; no solution or
  confirmed solved stage is established.

## 2026-11-30 17:54 EST: reproduce BYTENPHASE and audit header constraints S54

- Audited the explicit proposal in [issue #115, comment 6085276517](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/115#issuecomment-6085276517),
  retrieved 2026-11-30 via the GitHub connector. Unlike the issue's original
  unexplained string, that comment supplies exact input, operations and outputs.
  Its 570 letters match the verified creator-page FAED snapshot exactly.
- Reproduced its fixed pipeline: discard initial FAE, sum the remaining
  567 symbols in 63 groups of nine with a-i=1..9, reduce each sum modulo 26,
  Vigenere-subtract THEPROBLEMIS, set aside YIN, XOR alternating characters
  pairwise as A=0..Z=25, fill six rows by five columns, down-first inward spiral.
  The published 63-letter intermediate and 30-value output match exactly.
  The two XOR values above 25 are preserved, not repaired modulo 26.
- Found the formula discrepancy also identified by a later commenter: the
  actual key has **12 letters**. The written modulo-11 formula does not produce
  the published output; modulo 12 does, including the noticed public prefixes
  YIN and BYTENPHASE. All full derived outputs remain private. This verifies
  arithmetic, not a reason to discard FAE, choose nine, XOR, or choose 6x5.
- Independently checked the later comment's underdetermination assertion with
  finite constraints. YIN fixes the first three key letters to THE. The ten
  spiral-prefix values constrain six **disjoint key-position pairs**, with
  **26, 1, 1, 12, 7, 20** allowed assignments respectively. Their product is
  **43,680 compatible twelve-letter keys**. Enumerating exactly those assignments
  verifies that every one preserves both headers and that all **43,680**
  20-value remainders differ. THEPROBLEMIS is included. No other pipeline
  choices or English-key prior enter this count; it is not a significance
  probability or a proof that the proposed key is wrong.
- Reproducer `research/audit-bytenphase.cjs`; source/comment/generator hashes,
  period comparison, intermediate fingerprints, pair constraints and exhaustive
  counts: `research/bytenphase-S54.json`. Full intermediate text and numeric
  output stay ignored in `.gsmg-private/bytenphase-S54/`. Source comment cache
  remains private. Creator [page snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27 and reused by verified hash, without refetch. No community
  code executed; only the explicitly described arithmetic was implemented.
- No AES password variants generated or decryptions performed. In particular,
  the later comment's claimed 144-decryption batch is not adopted as reproduced
  evidence, and the 43,680 possible remainders were not tested as passwords.
  All original ciphertext fingerprints and worker inputs remain unchanged;
  latest dictionary checkpoint is still 128,000.
- Next: the key's thematic motivation alone does not validate all the other
  operations. Require an independent prediction or justification for those
  choices before treating the remainder as payload. Do not optimize keys for
  the same short words, sweep preprocessing or generate a mass password batch
  from the compatible keys. No solution or verified stage is confirmed.

## 2026-11-30 19:03 EST: audit the claimed four-tail-byte table resolution S55

- Independently reproduced the exact construction in [issue #103](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/103),
  retrieved 2026-12-01 UTC (2026-11-30 EST) via the GitHub connector. This is
  verification of one explicit public claim, not another subset/XOR search.
  Its seven named token digests XOR to a 32-byte raw password; the duplicated
  matrixsumlist cancels exactly. Interpretive labels remain interpretive.
- Raw-byte password fingerprint:
  `c8bf762e473d3d012c51d78eac67c049cfffe3f8c7c0f89f5d1d5f8822844fed`.
  Unchanged Cosmic target, AES-256-CBC, EVP_BytesToKey MD5, one iteration,
  strict PKCS#7: **1,327 binary bytes**, SHA-256
  `4f7a1e4efe4bf6c5581e32505c019657cb7b030e90232d33f011aca6a5e9c081`,
  matching the issue. Three separate OpenSSL MD5 invocations independently
  reproduce the binary-password KDF, and OpenSSL AES then matches the complete
  plaintext. It fails UTF-8/text triage; no semantic structure is authenticated.
- Reproduced precisely the postulated row-major 103x103 MSB-first bit matrix,
  row sums plus column sums shifted by seven, byte masking, ordinal-minus-80
  base38 conversion and minimal big-endian output. All 103 digits are valid
  (ordinals 80..117); output is **68 bytes**, with signed final bytes
  **-4, 12, 27, 2**, exactly as claimed. Seven input bits are discarded and
  **are not all zero**; they are not demonstrated zero padding. The output
  size is at the **68-byte maximum** already implied by 103 base38 digits
  (541-bit capacity), rather than independent evidence for two 32-byte keys
  and four riddle values.
- The selected first and second 32-byte chunks each form valid scalars, but
  both compressed/uncompressed address checks give **zero prize matches**.
  Assigning the tail to X/H/Y/Q is a later interpretation, not an independent
  solution of the original riddles. This does not establish that assignment,
  a meaningful key pair, or a creator-intended intermediate layer.
- Reproducer `research/audit-issue103-construction.cjs`; parameters, source and
  generator hashes, KDF/AES agreement, framing/size facts, tail values and key
  check aggregates: `research/issue103-construction-S55.json`. Source issue
  cache and complete binary artifacts remain ignored under `.gsmg-private/`.
  No plaintext, scalar or raw derived password is published. Counts per audit
  invocation: one Node decryption, three independent OpenSSL digest calls and
  one independent AES reproduction; zero password, dimension or shift variants.
  Original Cosmic envelope SHA-256 remains
  `b18950551a4dd0cb8a9378f0906ba18c03a15f0ee83eb98c6bc90165c5f79805`.
- Next: require an independent source constraint before treating these signed
  numbers as resolved operands or continuing a chain based on these bytes.
  Do not repeat this exact construction or scan frames to manufacture keys.
  Worker/inputs unchanged; latest checkpoint remains 128,000. No solution or
  confirmed solved stage is established.

## 2026-11-30 19:57 EST: fixed matrix/base38 bit-order controls S56

- Tested a specific evidential claim arising from S55: does obtaining valid
  base38 digits and 68 bytes distinguish the proposed construction from generic
  data? Used the already verified private binary artifact, checking its full
  SHA-256 before analysis. No AES operation or XOR/password recipe was rerun.
- Preserved exactly the **10,609 used bits**, including their **5,193 ones**,
  and generated **2,000 fixed-seed Fisher-Yates bit-order shuffles**. Applied
  the exact same 103x103 row-major layout, column shift seven, byte mask,
  ordinal-minus-80 digit rule and minimal big-endian base38 conversion to every
  control. No dimensions, offsets, radices, shifts or output targets were varied.
  Seed **5335364d**, final PRNG state **52c63040**; rejected out-of-range
  random integers before choosing shuffle indices. A small hand-derived sum
  fixture and all-zero/all-one rejection fixtures pass.
- **616/2,000 (30.8%)** controls have all 103 base38 digits valid. **615/2,000
  (30.75%)** also give a 68-byte result; the remaining valid control yields
  67 bytes. The observed original output fingerprint exactly matches S55.
  Valid digit range and that length therefore occur commonly under this
  fixed conditional bit-order null; they do not independently authenticate
  the proposed key pair or riddle operands. Exact tail numbers and prize-key
  semantics were not scored or searched.
- Reproducer `research/audit-base38-matrix-controls.cjs`; input/generator/prior
  artifact hashes, complete counts, seed/state and scope:
  `research/base38-matrix-controls-S56.json`. Hypothesis source:
  [issue #103](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/103),
  retrieved 2026-12-01 UTC in S55; no new network requests. Source binary remains
  private; control outputs and keys were neither persisted nor published.
  Completed bounded run, zero AES decryptions/passwords/KDF operations; original
  envelope fingerprints, worker and inputs unchanged. Latest checkpoint remains
  128,000.
- This is a conditional structural baseline, not a globally corrected p-value
  or a model of every encryption. It does not account for how the community
  selected this recipe and does not prove that every feature is unintended.
  Next: require a source constraint or independently authenticated output rather
  than digit-range/length plausibility. Do not optimize frames, search controls
  for keys, or repeat these unchanged shuffles. No solution is confirmed.

## 2026-12-01 12:50 EST: earliest-hint chronology and edit history S57

- Tested whether chronology independently identifies the roses/additional-door
  hint as the source page's first-hint referent. Unlike S23's first-piece reply
  context, this check searches the **entire creator-account hint keyword set**
  and the earlier mistake-correction announcements. No candidate was generated.
- There are **42** current creator-account messages matching case-insensitive
  hint. By record creation time the earliest is #867, **2019-05-17**, currently
  describing a typo bypass. #879 mentions the preceding day's hint; #881
  discusses a future 2020 hint. Record #898, **2019-05-18**, acknowledges a
  T correction and has **no edit metadata**. The roses record #1710 has
  creation time **2020-01-14**, after announcement #1703 on January 13.
- Important qualification: **five of these six context records have later
  edit metadata**. In particular #867 was edited in 2025, #881 in 2026, and
  #1710 in 2024. Their current exact wording cannot simply be dated to record
  creation; original revisions are not present. The unedited #898 supports
  earlier correction/hint context, but no explicit reply or literal page link
  establishes which record the first-hint directive names. Earliest current
  keyword match is not proof of earliest-ever puzzle hint.
- Thus neither assuming roses is the first-ever hint nor replacing it with
  the typo announcement is justified by this chronology. The correction also
  does not authenticate unrelated later Base64-edit claims. The exact source
  directive is still present in the verified page snapshot; its referent
  remains unresolved. No typo-letter or alternate-hint password family added.
- Reproducer `research/audit-earliest-hint.cjs`; source/generator hashes,
  exact keyword scope, timestamps, record text hashes, edit flags and unchanged
  target envelope fingerprints: `research/earliest-hint-S57.json`. Sources:
  [public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28, and [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27; both cached inputs reused by verified hash, no refetch.
  Mirror attribution/edit metadata do not independently prove authorship or
  recover original wording. Zero AES decryptions/passwords/KDF operations;
  original worker/inputs unchanged, latest checkpoint still 128,000.
- Next: require an explicit contextual link or an independent operational
  prediction before selecting a first-hint answer. Do not repeat S23/L9's
  hashes, hash correction text, or infer an insertion/deletion operator from
  these announcements alone. No solution is confirmed.

## 2026-12-01 13:06 EST: pinned transcription versus later edit/typo claims S58

- Tested a cross-source prediction prompted by S53/S57: does the pinned
  community README already contain the current source characters and roses
  wording? Used the existing clone at commit
  `fb92dd15487c6e2d275adb8c923698b7166c328e`, with declared author/committer
  dates **2021-05-25**. No network request, page refetch or decryption.
- Verified README against its Git object, blob SHA-1
  `3b75f64dc0394c3a7174bf5783a2d3b5db168600`. Object SHA-256 is
  `442270a145641d6f75337bf0e12338889d22f029dc613d13f0a4d651875dae6a`;
  the previously recorded working-copy hash differs solely through CRLF/LF
  conversion. Normalized complete contents match exactly.
- Removed only quote prefixes, Markdown bold markers and whitespace from the
  first Salphaseion transcription. **All 1,075 compact characters exactly match
  the verified 2026-11-27 creator-page snapshot**, including DBBI, FAED, numeric
  fields, directives and both Base64 fragments. The small blob already has
  **J at position 18 and s at 51**. The pinned roses quotation also exactly
  matches current export record #1710 despite that record's 2024 edit metadata.
- This supplies separate documentary corroboration for the wording/characters;
  it does not establish the original wording of every edited chat record,
  settle the first-hint referent, or authenticate any ciphertext correction.
  Git hashes establish content identity; **declared commit dates are not
  independently authenticated publication timestamps**. The README remains a
  community transcription, not a historical creator-server response.
- Reproducer `research/audit-pinned-transcription.cjs`; hashes, extraction rule,
  exact comparisons, dates and unchanged target fingerprints:
  `research/pinned-transcription-S58.json`. Source:
  [pinned README](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/README.md),
  existing local clone reused; creator page retrieved 2026-11-27 and export
  retrieved 2026-11-28. Zero AES decryptions/passwords/KDF operations. Worker
  and inputs unchanged, latest checkpoint remains 128,000.
- Next: retain these exact byte/text constraints when evaluating source-edit
  claims. Do not infer arbitrary Base64 repairs or a unique hint referent from
  the dates, and do not repeat this unchanged transcription comparison.
  No solution is confirmed.

## 2026-12-01 14:09 EST: exact sign-assignment audit for total 101 S59

- Tested a remaining interpretation of S3's numerical observation: does the
  84-cell signed DBBI total matching the original grid's **101 one bits**
  identify a unique or strongly constrained sign arrangement? This is a new
  statistic, distinct from S3's marker-order alignment/shuffle audit. No new
  source, alternative parser, numeric mapping or password was introduced.
- For each existing complete parse, held every ordinary value and all 23 prime
  positions fixed. Enumerated every sign assignment with the observed number
  of positive be markers. The total is ordinary sum plus twice the positive
  prime sum minus the unsigned sum of all prime positions. Dynamic programming
  and separate exhaustive subset enumeration agree on **every coefficient**;
  a three-weight hand fixture also passes.
- **84-cell parse:** ordinary sum 341, unsigned prime sum 874, seven positive
  markers. Total 101 requires positive-prime sum 317. Exactly **1,948 of
  245,157 assignments (0.7946%)** meet this condition. The observed equality
  remains true and is relatively restrictive under this conditional model,
  but it does not uniquely determine the marker sequence or an operator.
- **83-cell parse:** ordinary sum 336, same prime positions, eight positives.
  Every possible signed total is even, so **zero of 490,314 assignments** can
  reach odd target 101. This is a parity obstruction, not a failed key search.
- The mapping and equality were noticed after earlier exploration. These exact
  conditional frequencies are **not** globally corrected significance values;
  they hold token values/counts fixed and do not account for parser discovery,
  variable-length tokenization or the selection of this grid statistic. No
  alternative sign pattern was used to derive plaintext or a password.
- Reproducer `research/audit-prime-sum-collision.cjs`; input/generator hashes,
  formula, exact counts, parity and dual-enumeration checks:
  `research/prime-sum-collision-S59.json`. Source inputs are the existing S2/S3
  artifacts and extracted [creator grid](https://gsmg.io/img/follow_the_white_rabbit.png),
  retrieved 2026-11-27, with DBBI from the verified
  [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  of the same retrieval date. No network request, AES decryption, password or
  KDF operation. Original target fingerprints and worker inputs unchanged;
  latest v2 checkpoint remains 128,000.
- Next: retain the equality as a constrained observation while seeking an
  independent explanation for its operands and downstream use. Do not treat
  101 as a solved answer or sweep the matching sign patterns into passwords.
  No solution is confirmed.

## 2026-12-02 12:28 EST: additive Polybius-square obstruction S60

- Tested a specific matrix-number addition model prompted by the literal
  matrixsumlist clue and the established source a-i digit mapping: standard
  Nihilist substitution, as defined by the [American Cryptogram Association](https://www.cryptogram.org/downloads/aca.info/ciphers/NihilistSubstitution.pdf),
  retrieved 2026-12-02. This is a bounded hypothesis, not a claim that the clue
  explicitly names this cipher. No new key or password family was searched.
- The model adds two one-based 5x5 decimal row/column coordinates and writes
  the result modulo 100 in two digits. Exhaustively generating the 25x25
  coordinate pairs gives **81 possible ciphertext values**. Their ones digit
  can never be 1: two column digits in 1..5 add to 2..10. The square's letter
  order and repeating-key period cannot change this necessary condition.
- The official twelve-pair worked example reproduces exactly under its given
  square and key, including the wrapped pair. Applied the unchanged source
  alphabetical digits, without dropping, reordering or relabeling anything.
  **DBBI:** 45 complete pairs, three forbidden values and one unpaired final
  digit. **FAED:** 285 pairs, **52 forbidden values**, with initial pair **61**
  already impossible. Thus all square/key-period choices are excluded under
  this specific standard model, without enumerating keys.
- Reproducer `research/audit-nihilist-obstruction.cjs`; official PDF/source
  hashes, complete allowed-value set, fixture result, violations and unchanged
  AES envelope fingerprints: `research/nihilist-obstruction-S60.json`.
  Creator [page snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27 and reused by verified hash. The reference PDF is cached
  privately; only source definitions were read, no external code executed.
  Zero AES passwords/decryptions/KDF operations; worker/inputs untouched,
  latest v2 checkpoint still 128,000.
- Next: do not optimize keys for this failed family or insert zeros/change
  offsets to force a parse. A transposition, relabeling or different additive
  rule requires a new independent source constraint and is not excluded by
  this audit. No solution is confirmed.

## 2026-12-02 13:27 EST: literal hexadecimal-nibble framing S61

- Tested one remaining fixed encoding interpretation using the established
  a-i=1-9 values: each numeric digit is a literal hexadecimal nibble, and
  consecutive pairs form bytes. This uses the whole unchanged fields. It is
  distinct from the known whole-decimal-integer word decoding, S38/S50's
  whole radix-nine integers, and S20's ternary-coordinate packing. The source
  conventions motivate checking the format; they do not prescribe this model.
- **DBBI:** 91 nibbles leave one unmatched nibble, so a complete byte-field
  interpretation fails without editing the input. No zero padding, truncation,
  offset or alternate alphabet was introduced.
- **FAED:** 570 nibbles produce **285 bytes**, SHA-256
  `d7a4db56b402289498e7dfcd15634dc06fe8fc6b20300c18b8391095c41bf397`.
  Strict UTF-8 fails; **196/285 (68.77%)** bytes meet the existing ASCII/text
  allowance, and there are no recognized WIF, hex-key or raw 32-byte key
  candidates. The direct text/recognized-key prediction fails. This does not
  exclude every possible intermediate binary layer.
- Standard ASCII AB provides a positive encoding fixture, and decoding then
  re-encoding all FAED bytes reconstructs its exact original symbols. Reproducer
  `research/audit-literal-nibbles.cjs`; source/generator/output hashes, framing
  checks and unchanged target fingerprints: `research/literal-nibbles-S61.json`.
  Full derived bytes remain ignored in `.gsmg-private/nibble-S61/`.
  Source: [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused by verified hash; no network request.
- Zero AES passwords/decryptions/KDF operations; worker and inputs unchanged,
  latest checkpoint remains 128,000. Next: require a separate source constraint
  for a different codec/operator; do not repair framing, permute the labels or
  turn this binary output into arbitrary hashed passwords. No solution confirmed.

## 2026-12-02 15:31 EST: conservation bounds for direct group-sum text S62

- Tested a shape-independent necessary condition for a literal matrixsumlist
  interpretation of the existing signed DBBI models. Every complete grouping
  preserves total **101** or **262**. A direct printable ASCII sum is at least
  32 and a letter code is at least 65. Thus total 101 permits at most **three
  printable characters or one letter**, regardless of grouping, even though
  individual source values may be negative. Changing rectangle dimensions
  cannot evade this conservation bound.
- Counted **every nonempty contiguous partition** of each complete signed
  vector with direct ASCII group sums using dynamic programming. No particular
  matrix shape, desired word, offset, modulo rule or reordered data was chosen.
  Three fixtures cover ordinary letters, multiple partition lengths and a
  signed cancellation. This is distinct from S33's grid-popcount target lists
  and L3's single 6x14 reshape/password variants.
- **84-cell model:** printable partitions number **1, 17, 3** at lengths
  **1, 2, 3** respectively; the only all-letter partition has length one.
  **83-cell model:** printable partitions number **319, 1,852, 912** at lengths
  **3, 4, 5**; all-letter partitions number **141**, all length three. Counts
  are partitions, not necessarily distinct texts. Neither model produces a
  complete all-letter string of at least four characters under this rule.
- Reproducer `research/audit-sum-text-bound.cjs`; model/generator hashes,
  conservation bounds, exact counts and unchanged AES target fingerprints:
  `research/sum-text-bound-S62.json`. No decoded partition text, candidate list
  or password was emitted. Source model: existing verified S2/S3 artifacts,
  DBBI from the [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27; no refetch, AES operation or KDF operation.
- Scope matters: interleaved columns are not contiguous partitions, although
  the total-101 bound applies to all lossless groupings. Short punctuation or
  digit strings, numerical passwords and modular alphabets are not excluded.
  Next: do not sweep grouping shapes for a long direct-ASCII word or repair
  sums with arbitrary offsets. Another operator needs an independent source
  constraint. Worker/inputs unchanged; latest checkpoint remains 128,000.
  No solution is confirmed.

## 2026-12-02 16:02 EST: conditional terminal-command model S63 / L16

- Made one explicit, falsifiable interpretation of the literal first-hint /
  last-command directive: **if** the roses/additional-door hint is the referent,
  its terminal nonempty line could supply the command to hash. This is a
  conditional hypothesis, not a resolution of S57's ambiguity. S58 separately
  corroborates that hint's exact wording in the pinned community transcript.
  This differs from L9's hashing of the complete hint or an interpretive label.
- Extracted the terminal line directly from verified record #1710; used only
  its exact UTF-8 spelling/punctuation and its lowercase letters-only form.
  Applied SHA-256 once, taking lowercase hexadecimal as the UTF-8 passphrase,
  as in the known solved-stage convention. No raw phrase, double hash, synonyms,
  other hints or terminal words were added.
- Both candidate passwords are new against the hash-checked **617** prior
  L1-L14 inputs and completed short-target coverage L15. Candidate-file SHA-256:
  `400ed21334951c010bdaded2d3b1a9fb73167aa172310d31cd410f1623e1bf7a`.
  Tested the three original envelopes plus the S52 short Salphaseion envelope,
  AES-256-CBC, EVP_BytesToKey one iteration with SHA-256 and MD5, strict PKCS#7:
  **two passwords, 16 decryptions, zero valid padding, zero review/key results**.
  No output needed independent reproduction; the imported known-answer-validated
  core tester is unchanged. No negative result is described as a verified solve.
- Bounded resumable runner `research/test-terminal-hint-command.cjs`;
  complete manifest/source/material hashes, deduplication scope, all four target
  fingerprints and final counts: `research/checkpoint-L16.json`. Candidate file
  remains ignored at `.gsmg-private/terminal-L16/candidates.txt`; any future
  padding-valid outputs would be saved privately and checked with OpenSSL.
- Sources: [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27; [public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28, with #1710 wording checked against S58's pinned transcript.
  Verified caches reused without requests. No worker/input/sync changes;
  latest checkpoint remains 128,000.
- Next: retain first-hint and command semantics as unresolved. Do not repeat
  these two hash forms, expand punctuation/case variants or choose different
  hint lines merely because this conditional reading failed. No solution confirmed.

## 2026-12-02 17:57 EST: source-derived 3x3 matrix image test S64

- Tested a precise matrix model rather than another key search. First-occurrence
  order across raw DBBI is **DBIFHCEGA**, nine letters suitable for a 3x3 matrix;
  FAED's 570 symbols form **190 triples**. Together with matrixsumlist this
  motivates a Hill-style hypothesis, without establishing author intent.
  The key construction is fixed, distinct from the earlier 5x5 Bifid transform.
- Consulted [Jay Daigle's primary course notes](https://jaydaigle.net/assets/courses/2021-spring/4981/2020-01-28_6-hill-cipher.pdf),
  retrieved 2026-12-02, for matrix multiplication modulo 26 and the invertible
  determinant requirement. Checked exactly two justified letter conventions:
  ordinary Hill A=0 and the source's alphabetical A=1; each with row/column
  vector notation. No key permutation, block offset, affine term or modulus
  scan. The notes' worked modular product and a hand-derived 3x3 fixture pass.
- **A=0:** determinant **-12**, gcd with 26 is 2; **A=1:** determinant **-16**,
  same gcd. Both are noninvertible as standard Hill keys. Went beyond that
  condition: even if a singular encryption map were allowed, is the actual
  ciphertext in its image? Enumerated all **17,576** residue triples per fixed
  model, without selecting any as plaintext.
- For A=0 only **4,394** ciphertext triples are representable, and **123/190**
  actual FAED triples are impossible. For A=1 the figures are **8,788** and
  **85/190**. Both row/column conventions fail at the **first source triple**.
  Separately enumerating all eight input parity triples gives exactly the
  same rejection positions as full modulo-26 enumeration. Thus failure is
  not merely inability to invert a valid-looking ciphertext.
- Reproducer `research/audit-source-hill-key.cjs`; matrices, determinant/image
  facts, source/reference/generator hashes, fixtures and unchanged AES envelope
  fingerprints: `research/source-hill-key-S64.json`. Creator
  [page snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27 and reused by verified hash. Reference PDF cached
  privately; no external code executed. Four fixed models, zero passwords,
  AES decryptions or KDF operations. No candidate plaintext published.
- Scope: this excludes that source key as an encryption matrix for unchanged
  FAED triples. It does not exclude every matrix cipher or independently
  justified key/modulus. Next: do not repair this model by shuffling keys,
  adding offsets or changing modulus without a new source constraint.
  Worker/inputs unchanged; latest checkpoint remains 128,000. No solution confirmed.

## 2026-12-03: standard digraph-square obstruction S65

- Tested a bounded alternative to the existing 5x5 square/key lead: standard
  single-square Playfair on the complete unchanged streams. The creator does
  not name that cipher; this is a necessary-condition check before any key
  search, not evidence that the model is intended.
- Read the [American Cryptogram Association definition](https://www.cryptogram.org/downloads/aca.info/ciphers/Playfair.pdf),
  retrieved 2026-12-03 UTC. Its standard preparation separates identical
  plaintext letters. Same-row/column shifts and rectangle substitution then
  preserve distinct output coordinates. Hence **no key square** can yield an
  identical-letter ciphertext digraph under those rules.
- Five hand-derived fixtures cover row, column, rectangle and wrap behavior;
  all **11 official worked pairs** reproduce. Enumerating the **600 unequal
  coordinate pairs** gives 600 distinct outputs and zero identical outputs.
  Relabeling square positions cannot change the geometric obstruction; this
  does not require enumerating letter-key permutations.
- Original-order pair framing gives **DBBI: six identical pairs**, first CC
  at zero-based pair 4, plus one unpaired final symbol. **FAED: 37 identical
  pairs**, first GG at pair 2. Both complete-field models therefore fail
  independently of a guessed key. No ciphertext symbols were inserted,
  dropped, reversed or relabeled.
- Reproducer `research/audit-playfair-obstruction.cjs`; source/reference and
  generator hashes, proof/checks, exact counts and unchanged target hashes:
  `research/playfair-obstruction-S65.json`. Creator
  [page snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27 and reused by verified hash. Reference PDF cached
  privately, no external code executed. Zero passwords/AES decryptions/KDF
  operations; original worker and inputs unchanged, latest checkpoint 128,000.
- Next: do not search standard Playfair squares or repair pairs to evade the
  failure. This does not exclude multi-square variants, nonstandard handling
  or independently justified preprocessing; none was tested. No solution confirmed.

## 2026-12-03 08:36 EST: verify the published ownership signatures S66

- Checked [issue #121's ownership claim](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/121),
  retrieved 2026-12-03 through the GitHub connector. This is a cryptographically
  testable claim rather than an unexplained solved label. Did not adopt its
  balance/payout assertions or contact anyone.
- Both claimed compressed P2PKH component addresses exactly match the two
  32-byte chunks of S55's already public/reproducible 68-byte construction,
  whose cached hash was verified before use. Neither is the puzzle prize
  address. No AES/XOR construction was rerun or scalar search performed.
- Independently verified **both exact signed-message ECDSA signatures** with
  OpenSSL against those known secp256k1 public keys. Used the
  [Bitcoin Core message-hash format](https://github.com/bitcoin/bitcoin/blob/master/src/common/signmessage.cpp),
  its [CompactSize string serialization](https://github.com/bitcoin/bitcoin/blob/master/src/serialize.h),
  and [BIP 137's compact signature header](https://github.com/bitcoin/bips/blob/master/bip-0137.mediawiki),
  retrieved 2026-12-03 and cached by content hash. Exact UTF-8 statement and
  prefix lengths are below 253, within the explicit single-byte length case.
- Both signatures have 65 bytes and compressed-P2PKH header 31. **Two original
  verifications pass; both changed-message controls fail.** Separately checked
  each recovery header using the already-known component scalar, modular
  signature arithmetic and native secp256k1 ECDH; both match. Scalars and
  computed nonce values were never emitted. This is known-public-key verification
  plus header validation, not a Bitcoin Core RPC or general recovery library.
- The signatures are **valid**, but prove access to those publicly reproducible
  component scalars, not knowledge of the prize key or a completed puzzle.
  Signature validity must not be confused with authentication of the component
  derivation, exclusive identity or authority to receive the prize.
- Reproducer `research/audit-issue121-signatures.cjs`; source/specification/
  generator fingerprints, message/signature hashes, address correspondences,
  verification controls and unchanged ciphertext target hashes:
  `research/issue121-signatures-S66.json`. Issue/reference caches and verifier
  artifacts stay ignored under `.gsmg-private/`. No plaintext/scalar/nonce,
  payout destination or new signature is published by this research.
- Four OpenSSL verification calls, zero passwords/AES decryptions/new signatures/
  transactions/external messages. Original worker and inputs untouched, latest
  checkpoint still 128,000. Next: any claimed completion requires evidence
  relating to the actual prize key, not signatures from the same unverified
  intermediate chunks. Do not repeat these unchanged signature checks.
  No solution is confirmed.

## 2026-12-03 09:36 EST: joint Bifid-channel field representation S67

- Tested a new, fixed direct-text prediction using **both** S5 alternating
  channels, unlike S24/S39's even-channel-only bit framing. The four-state
  channel needs two bits and the square's 25-state channel needs five. Coupled
  with the attributed ASCII-127 context, this motivates one seven-bit field
  interpretation; it does not establish the creator's intended operation.
- Kept the original key and complete 570-symbol output. For each existing
  even/odd pair, used S24's unchanged row/column bits as the high two bits,
  and the odd letter's square position 0..24 as the low five bits. Exactly
  **285 codes** result, with no removed prefix, offset, swapped fields, altered
  alphabet or key search. Three hand-derived field fixtures pass.
- Independently derived identical codes directly from the row/column values
  of paired original FAED halves. Inverting the fields reconstructs the entire
  original FAED string exactly. This checks implementation consistency and
  confirms that the operation is a reversible recoding, not added evidence
  that the Bifid output is a solved layer.
- Output SHA-256:
  `8092a08099c3eeb413535d2be75ff5b2732af1cf0146b48ab8b0fefff71f1ed3`.
  Counts: **213 graphic ASCII**, **10 TAB/LF/CR**, **62 other control codes**;
  **78.25%** meet the existing text allowance, and no recognized key is found.
  This fails the direct readable-text/key prediction. UTF-8 validity is forced
  by seven-bit packing. Code 127 is structurally unavailable (maximum 120),
  so its absence is not independent evidence against the model.
- Reproducer `research/audit-joint-bifid-fields.cjs`; exact field rule, source/
  generator/reference hashes, inverse checks, counts and unchanged target
  fingerprints: `research/joint-bifid-fields-S67.json`. Bytes remain ignored
  in `.gsmg-private/joint-bifid-S67/`. Sources: verified S5/S37 artifacts,
  [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27, and [RFC 20](https://www.rfc-editor.org/rfc/rfc20.html)
  previously retrieved 2026-11-30 UTC. No source refetch or community code run.
- Zero AES passwords/decryptions/KDF operations; original worker/inputs unchanged,
  latest checkpoint still 128,000. Next: do not swap fields, discard controls
  or hash this output to manufacture candidates. Another binary/intermediate
  role remains possible but requires a new source constraint. No solution confirmed.

## 2026-12-03 10:37 EST: two conditional component-share reconstructions S68

- Tested a narrow implication of the [component ownership claim](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/121)
  verified in S66: **if** the two published/reproducible component scalars are
  shares of the prize key, do either of two explicit reconstructions match?
  No creator instruction establishes this share interpretation. This is a
  conditional target test, not acceptance of the original component derivation.
- Kept the exact first two 32-byte chunks from S55's verified cached 68-byte
  output. Checked their compressed addresses against S66's signed addresses
  before combining them. Used exactly **bytewise XOR** and **big-endian scalar
  addition modulo the secp256k1 order**. No hashing, concatenation, offsets,
  order permutations, repeated combinations or new source object was added.
- Both results are valid scalars. Each was checked against the known prize
  address with compressed and uncompressed public keys: **two reconstructions,
  four address checks, zero matches**. Three fixtures check XOR, addition and
  reduction at the order boundary. Separate OpenSSL CLI public derivation
  agrees with native ECDH for both candidates; the interfaces can share
  OpenSSL code, so this is not a claim of unrelated crypto implementations.
- Reproducer `research/audit-two-share-models.cjs`; source/generator hashes,
  candidate/public-key fingerprints, exact operation scope, verification checks
  and unchanged ciphertext hashes: `research/two-share-models-S68.json`.
  Scalar/key containers remain ignored in `.gsmg-private/share-models-S68/`;
  no secret, nonce or newly derived address is published. No signatures made,
  AES passwords/decryptions, transactions, KDF operation or external messages.
- Sources: [issue #103](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/103),
  retrieved 2026-12-01 UTC for S55, and issue #121, retrieved 2026-12-03 for S66.
  Verified artifacts reused offline without refetching or repeating those
  decryptions/signature checks. Original worker/inputs untouched; latest
  checkpoint remains 128,000.
- Next: these negatives exclude only the two exact operations, not every
  combination. Require an independently sourced reconstruction rule before
  expanding that space; valid component signatures alone do not supply one.
  No solution is confirmed.

## 2026-12-03 11:32 EST: literal nested-object claim check S69

- Checked [original issue #88](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/88),
  retrieved 2026-12-03 via the GitHub connector. It describes a hidden blob in
  cc at offset **158**, with salt **5bbd88ac32481bca** and **1,152 ciphertext
  bytes**. It calls the object a hidden blob without explicitly specifying a
  Salted__ header or fully defining cc. Tested one precise interpretation:
  a literal nested OpenSSL salted envelope in S55's reproduced Cosmic binary.
- Verified cached binary identity:
  `4f7a1e4efe4bf6c5581e32505c019657cb7b030e90232d33f011aca6a5e9c081`,
  **1,327 bytes**, matching the issue's cited hash prefix. S55's decryption
  was not repeated. Exact-byte and hexadecimal searches find **zero Salted__
  markers and zero occurrences of the quoted salt anywhere** in this file.
  Positive controls find the genuine source target's header and salt at
  expected positions and accept its envelope format.
- A hypothetical 16-byte-header/salt plus 1,152-byte ciphertext span at 158
  ends at exclusive offset **1,326**, leaving one byte. It fits numerically,
  but neither its header nor salt matches, and it fails literal envelope
  parsing. Numeric fit does not identify a nested cryptographic object.
- Reproducer `research/audit-nested-blob-claim.cjs`; source/input/generator
  hashes, claimed versus inferred fields, exact searches and unchanged target
  fingerprints: `research/nested-blob-claim-S69.json`. Issue cache and binary
  remain ignored locally. No header/salt was inserted, source byte changed,
  password guessed, AES operation or KDF operation performed.
- Scope: this rejects the literal interpretation in the verified cached file,
  not all possible meanings of cc. It does not exclude unsalted ciphertext,
  obfuscation or another artifact/transform. Next: require an exact file hash
  and extraction rule before a nested-password batch; do not manufacture the
  envelope from the claim's numbers. Original worker and inputs untouched,
  latest checkpoint remains 128,000. No solution confirmed.

## 2026-12-03 12:41 EST: shared-null joint prime constraints S70

- Tested how S3's approximate marker alignment and S59's sum-101 observation
  relate, rather than treating their earlier frequencies as independent.
  Those audits used different nulls. This run fixes the original grid, the
  **84-cell parse**, ordinary values, prime positions and seven positive
  markers, then enumerates the same **245,157** sign assignments as S59.
- The alignment event uses exactly S3's existing family: omit one of 24 grid
  markers, either direction, either color assignment, score at least **22/23**.
  Its 96 nominal choices give **48 unique target masks**. No new alignment
  frame, threshold, parser, sign rule or target total was optimized.
- Exact counts: **86** assignments meet alignment, **1,948** sum to 101, and
  **one** meets both: the observed source assignment. The remaining cells of
  the contingency table are 85 alignment-only, 1,947 sum-only and 243,124 neither.
  Thus the joint conditional frequency is **1/245,157**, while multiplying
  the two marginal frequencies yields a different number (ratio about **1.46**).
  Sum equality conditional on alignment is **1/86**. Do not multiply the
  original two audits' reported frequencies or call either an independent solve.
- Direct family scoring and a separately generated Hamming-neighborhood set
  agree for every assignment. Population/sum counts reproduce the S59 exact
  counts without rerunning its independent enumeration implementations.
  This audit adds a joint constraint check, not a second sample of the same
  original shuffle experiment.
- The mapping, parse, statistics and target were selected after exploration.
  Uniqueness under this conditional model is a constrained observation, **not
  a globally corrected significance result**, a generation rule or plaintext.
  The 83-cell model remains unable to sum to odd 101 by S59's parity argument;
  this does not provide an unconditional probability over parser selection.
- Reproducer `research/audit-joint-prime-constraints.cjs`; input/generator
  hashes, family, exact table and checks: `research/joint-prime-constraints-S70.json`.
  Sources: existing S2/S3/S59 artifacts, from [creator grid](https://gsmg.io/img/follow_the_white_rabbit.png)
  and [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27. No source refetch, alternative assignment output,
  candidate password, AES decryption or KDF operation. Original worker/inputs
  unchanged; latest checkpoint remains 128,000.
- Next: seek an independent explanation or operational prediction for this
  constrained relationship. Do not repair source markers or promote 101 to
  a password based on the joint count. No solution is confirmed.

## 2026-12-03 13:37 EST: zero-prime cells followed by sum lists S71 / L17

- Tested one source-motivated composition: interpret attributed #8000's prime /
  zeroing statement as zeroing the parsed prime-marker cells, then apply the
  literal matrixsumlist operation. The hint does not explicitly join these
  operations; this remains a conditional model. It differs from L7's whole-
  decimal decoding after zeroing, L3's signed 6x14 sums, and L12's raw FAED sums.
- For **both** complete DBBI parses, zeroed exactly the 23 prime logical cells,
  preserving ordinary a-i=1..9 values and original order. Enumerated all **14
  exact factor rectangles**, with row and column sums: **28 vectors**. Totals
  are 341 and 336 respectively. A separate nested-loop aggregation matches
  every vector and its conserved total.
- Six vectors are wholly printable ASCII; **one** passes the already-used
  minimum four-consecutive-alphanumeric text filter: the 84-cell model's four
  row sums in a 4x21 rectangle. No dimension was chosen to match a desired word,
  no modulo/offset applied, and no case or punctuation was repaired. That
  printable output is a hypothesis candidate, not semantic confirmation.
- Tested only its exact ASCII text and one SHA-256 hexadecimal form, deduplicated
  against **619** prior distinct inputs plus completed four-target coverage.
  Candidate-file SHA-256:
  `740ce58712972f5f11452c283bdc8b812151e1602e178250846430d4290d371d`.
  Four documented target envelopes, AES-256-CBC, EVP_BytesToKey one iteration,
  SHA-256 and MD5, strict PKCS#7: **two passwords, 16 decryptions, zero valid
  padding, zero review/key results**. Core tester remains unchanged; no possible
  plaintext output needed independent reproduction.
- Reproducer `research/test-zeroed-matrix-sums.cjs`; complete manifest with
  source/generator/material hashes, dimensions/filter counts, deduplication,
  target fingerprints and final state: `research/checkpoint-L17.json`.
  All numeric/text vectors and candidate strings stay ignored under
  `.gsmg-private/zero-matrix-L17/`; no newly derived text/key published.
- Sources: [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27 via S2/S3 artifacts, and [public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved 2026-11-28, #8000 attribution/text checked against the cached export.
  No source refetch. Original worker, inputs and sync untouched; latest
  checkpoint remains 128,000.
- Next: do not repeat these two forms, expand zeroing objects or repair rejected
  vectors just because this composition failed. Other interpretations require
  an independent source constraint. No solution is confirmed.

## 2026-12-03 14:41 EST: published XOR envelope and header-forcing property S72

- Followed the explicit extraction rule in [issue #108](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/108),
  cached 2026-11-30 for S53, rather than guessing a repair to S69's missing
  literal header. The stated rule takes **1,168 bytes at offset 158** from the
  reproduced Cosmic binary and repeats its published eight-byte XOR mask.
  Checked cache and input hashes; no offsets, masks or lengths were varied.
- This **does** yield a format-valid OpenSSL envelope: **1,152 ciphertext
  bytes**, salt **5bbd88ac32481bca**, complete-envelope SHA-256
  `f0bd54d102d8d930fbbd0c5f8e4d7b7ffd64cab5d192a3751374d688c5115add`.
  The XOR inverse restores the exact source span. The published slice leaves
  one original trailing byte outside the constructed envelope. This explains
  why S69's literal search found neither marker nor salt; it does not contradict
  that scoped result.
- The published mask equals **exactly the unique eight-byte value obtained by
  XORing the source prefix with Salted__**. Such a mask can force that header
  on any suitably sized arbitrary span. Two extreme arbitrary-byte fixtures
  also form parseable envelopes under the same header-forcing construction.
  Parsing a marker/salt/block length is a format check, not authentication;
  matching a salt reported from the same construction adds no independent gate.
- This does not show how the mask was historically chosen or prove that the
  transform is unintended. Known-header mask recovery can be legitimate, but
  this model still needs an independent source constraint or authenticated
  downstream result. No nested password was tested, and the constructed object
  was not added to the canonical target list.
- Reproducer `research/audit-header-forcing-mask.cjs`; exact source rule,
  generator/input/cache hashes, constructed-object fingerprint and controls:
  `research/header-forcing-mask-S72.json`. Constructed bytes remain ignored
  in `.gsmg-private/header-mask-S72/`. Sources: issue #108/S53 cache and S55's
  independently reproduced binary; no new requests or repeated AES decryption.
  Zero passwords/AES decryptions/KDF operations; original target hashes,
  worker and inputs unchanged, latest checkpoint remains 128,000.
- Next: distinguish literal extraction from a transform that creates a known
  format. Require an independent validation criterion before expanding this
  chain, and do not infer a solved stage from the new envelope header.
  No solution is confirmed.

## 2026-12-03 15:45 EST: direct material from the second Base64 fragment S73

- Tested a specific alternative to S52's fragment assembly hypotheses. The
  first 64-character Base64 fragment is a complete **48-byte envelope with
  32 ciphertext bytes**. The binary enter delimiter separates it from a second
  **48-byte raw fragment**, exactly the combined size of a 32-byte AES256 key
  and 16-byte IV. That size fit motivates a conditional direct-material test;
  it does not identify the intended source interpretation.
- Used **only** second-fragment bytes 0..31 as key and 32..47 as IV, original
  order, to decrypt the short first fragment's ciphertext with AES-256-CBC and
  strict PKCS#7. **No KDF or header salt is used in this model.** No reversal,
  alternative split, derived hash, altered data or additional target was tried.
  Material fingerprint:
  `bab0c6d922a323c893f071b3b70885d00ae885914dbd70568dd6a032bc05ed70`.
- The one source decryption **fails padding**, and the separate OpenSSL CLI
  decryption agrees. An OpenSSL-encrypted aligned positive fixture decrypts
  exactly in Node; a preceding-block bit change deliberately makes the final
  full-block padding invalid and is rejected. These check the direct-key
  interface, rather than reusing the password/KDF assumption for validation.
- Reproducer `research/audit-source-key-iv.cjs`; input/generator/material hashes,
  precise layout/KDF statement, fixture checks, counts and original target
  fingerprints: `research/source-key-iv-S73.json`. No raw key/IV or decrypted
  output is published. Source: [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused by verified hash. No source refetch.
- Counts: one Node source decryption, one CLI source reproduction, one fixture
  CLI encryption and two fixture Node decryptions; one source layout and zero
  password variants. Worker/inputs unchanged, latest checkpoint remains 128,000.
  Next: this excludes only the stated direct-material layout, not every meaning
  of the two fragments. Do not swap fields, truncate material or add KDF guesses
  without a separate source constraint. No solution is confirmed.

## 2026-12-03 16:50 EST: prime-index zeroing in the original URL spiral S74

- Tested one direct-route prediction combining the attributed return-to-first-
  piece hint (#1710) with the prime/zeroing statement (#8000). These do not
  explicitly prescribe a shared operator; the new source object is justified
  conditionally by the first-piece reference, not by varying an earlier failed
  zeroing model. The original image and established reading order were retained.
- Reproduced the baseline **gsmg.io/theseedisplanted** from the original 14x14
  grid in its known down-first inward spiral, with blue/black=1 and yellow/
  white=0. Then cleared one-based **prime logical cell indices**, without
  removing bits or changing byte boundaries, direction or origin. Trial division
  and an independent sieve agree on all **44 primes through 196**.
- Only **20** prime positions originally contain one and change. The result is
  **24 bytes**, SHA-256
  `63c5fe151d6bba3bdb5b4db7118f90d73bae3f78ce55a738008b50971bde8ab4`,
  with a **non-whitespace control as its first byte**, so it fails the direct
  original-host route prediction. No derived URL was requested or repaired.
  Seven-bit/UTF-8 validity is automatic when only clearing bits of ASCII;
  preservation of the original four zero residual bits is also forced.
- Reproducer `research/audit-grid-prime-zero.cjs`; source/generator/hint hashes,
  baseline and prime-generator checks, counts and unchanged target fingerprints:
  `research/grid-prime-zero-S74.json`. Derived bytes remain ignored under
  `.gsmg-private/grid-prime-zero-S74/`. Sources:
  [creator grid](https://gsmg.io/img/follow_the_white_rabbit.png), retrieved
  2026-11-27, and [public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28, #1710/#8000. Verified caches reused without requests.
- Zero passwords/AES decryptions/KDF operations or route GETs. Original worker
  and inputs untouched, latest checkpoint 128,000. Next: do not change indexing,
  reading direction or substitute route characters merely to restore the host
  prefix. A different data/operator link needs independent source support.
  No solution is confirmed.

## 2026-12-03 17:48 EST: creator-listing gap versus direct source continuity S75

- Investigated a new provenance question rather than rerunning cipher tests:
  could the handoff's claimed creator listing/live-comments link provide newer
  primary hints? [That itch.io URL](https://gsmg-io.itch.io/puzzle) returns
  **HTTP 404**, with an explicit not-found page. The historical link cannot
  currently supply comments. This is not evidence of when or why it changed.
- Tested whether that failure also affects the actual puzzle inputs. Fresh,
  direct PowerShell GETs of [Salphaseion](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  [poster](https://gsmg.io/puzzle) and [small grid](https://gsmg.io/img/follow_the_white_rabbit.png)
  all return **HTTP 200**, with matching content types and exact byte identity
  to the verified 2026-11-27 snapshots. Body sizes are **4,536**, **29,931**
  and **1,958** bytes. All three original fingerprints remain unchanged.
- The listing failure therefore does not establish that the puzzle-specific
  sources are unavailable or replaced. Search-index snippets were not treated
  as current HTTP responses. Updated only the handoff's misleading live-comments
  label to retain the historical link with its observed 404 status.
- Capture date **2026-12-03**. Five direct PowerShell GET attempts total: two
  for the listing (the first surfaced the HTTP error; the second saved its
  decoded UTF-8 body) and three puzzle resources. One additional web-tool
  listing retrieval was inaccessible. No page scripts, login, forms or comments
  were executed/submitted. Previous snapshots were never overwritten.
- Reproducer `research/audit-source-availability.cjs`; captured response/status
  metadata, original/current body hashes, exact comparisons and target
  fingerprints: `research/source-availability-S75.json`. Its replay reads cached
  captures without refetching. Bodies/metadata remain ignored under
  `.gsmg-private/source-availability-S75/` and `.gsmg-private/sources/`.
- This is a point-in-time source verification, not a permanent-deletion or
  domain-ownership claim. No new hint or solution was found. Zero passwords,
  AES decryptions or KDF operations; worker/inputs unchanged, latest checkpoint
  still 128,000. Next: continue from exact preserved inputs, and do not poll
  unchanged availability again unless another source gap affects the research.

## 2026-12-03 18:49 EST: Bifid prefix/tail dependency test S76

- Tested whether S4's e/g-free final 32 FAED symbols could be a deterministic
  byproduct of S5's noticed BTCSEED prefix, rather than a separate source
  constraint. Retained the exact verified 570-symbol source, existing square
  `DBIFHCEGAKLMNOPQRSTUVWXYZ` and whole-message period. No key/period search.
- Traced each decoded coordinate analytically. Output index i depends on
  source indices floor(i/2) and floor((570+i)/2). The first seven output
  symbols use only source indices **0-3 and 285-288**. The tail **538-569**
  affects only output column coordinates at indices **506-569**, all zero-based.
  Thus the source boundary maps to the last **64** decoded symbols, rather
  than a separately decoded 32-symbol plaintext field.
- Exhaustively changed each of the 32 tail positions to each of its eight
  other a-i labels: **256** classical-transform perturbations. Every change
  preserves the entire noticed header and changes only its predicted one or
  two output positions. Their union exactly matches the analytic 64-position
  support. **64** substitutions insert e or g, breaking the tail restriction
  while preserving the header: the proposed deterministic explanation fails.
- Under this fixed square, omitted e/g correspond to coordinate pairs (1,1)
  and (1,2). Their absence constrains 32 consecutive pairs of output column
  coordinates from (506,507) through (568,569). This localizes the restriction;
  it does not provide plaintext, a password, or evidence that Bifid is intended.
  Disjoint dependencies do not establish statistical independence under S4's
  count-preserving null, and no new significance claim is made.
- Reproducer `research/audit-bifid-tail-dependencies.cjs`; exact source,
  generator and prior-artifact hashes, baseline/hand-derived fixture checks,
  dependency ranges, counts and target fingerprints:
  `research/bifid-tail-dependencies-S76.json`. Source:
  [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27; verified cache reused without network requests. No
  mutated source or derived plaintext is saved or published.
- Zero password candidates, AES decryptions or KDF operations. Original worker
  and inputs unchanged; latest checkpoint remains 128,000. Next: any proposed
  Bifid tail interpretation must account for this coordinate-pair localization
  and make an independent prediction. Do not repeat these perturbations or
  promote them to password variants. No solution is confirmed.

## 2026-12-03 19:46 EST: allowing interior-window selection in the FAED null S77

- Addressed a specific unresolved limitation of S4, rather than repeating its
  suffix experiment: if the analyst may select **any contiguous interval**
  and **any omitted pair**, how unusual is the final 32-symbol restriction?
  Kept the verified 570-symbol source and all nine observed symbol counts.
  For each pair, scored its longest absent interval with the same exact
  finite-population negative-log absence probability as S4. Maximizing over
  those 36 intervals is equivalent to scanning every pair and every window,
  since that score increases with interval length for a fixed pair.
- The strongest observed interval remains **indices 538-569**, zero-based,
  the e/g-free final **32 symbols**, score **12.22431227520472**. No stronger
  interior interval appears. This confirms its within-source location without
  assigning a plaintext field or encoding to it.
- In **10,000** independently seeded Fisher-Yates permutations preserving all
  counts, **206** have an interval/pair score at least as large. The smoothed
  Monte Carlo frequency is **207/10001 = 2.0698%**. The same 206 controls exceed
  the original suffix threshold because the observed maxima coincide. S4's
  suffix-only **0/10,000** result remains correct for its narrower family;
  it should not be quoted as accounting for arbitrary window selection.
- This weakens the statistical case for treating the boundary as intentional.
  It does not prove noise, establish a posterior probability of intent, or
  supply a global correction over all earlier puzzle searches. No changed
  threshold, alternative null, extra seed or password family was optimized.
- Reproducer `research/audit-faed-window-selection.cjs`; exact source/generator/
  prior-artifact hashes, counts, seed `53373757`, observed interval, complete
  Monte Carlo counts and unchanged target fingerprints:
  `research/faed-window-selection-S77.json`. Gap handling is checked against
  independent all-substring enumeration for three fixture pairs, plus a
  hand-derived finite-population probability. Source:
  [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27; verified cache reused without network requests.
- Zero passwords, AES decryptions or KDF operations; no candidate/plaintext
  generated or published. Worker and inputs unchanged, checkpoint 128,000.
  Next: a tail-field interpretation needs a source-supported encoding rule or
  independent prediction, not the suffix-only frequency. Do not repeat these
  completed null families. No solution is confirmed.

## 2026-12-03 20:53 EST: checking the table-dismissal attribution in issue #106 S78

- Tested a concrete new provenance claim encountered while consulting the
  repository's recently updated public discussions. [Issue #106](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/106)
  labels two February 2021 statements as author-confirmed and infers that the
  hash-delimited X2SH table is not part of the solution. Neither the label nor
  that inference was adopted without checking original records.
- Scanned all **61,798** records of the verified public Telegram export for
  both statements, normalizing punctuation/spacing but preserving hash marks.
  Both match only **#5789**, which explicitly starts with a summary label and
  is from **user750026879**, distinct from the creator-attributed
  **user9815232**. The summary has no explicit reply target. Its only explicit
  reply in this export, **#5793**, is also from another account and asks about
  Salphaseion; there is no explicit creator endorsement of the summary.
- Unix timestamps place #5789 creation at **2021-02-13 04:43:22 UTC** and its
  edit at **2021-02-13 13:24:12 UTC**. The export's unzoned display string shows
  February 12 for creation; these are not interchangeable timestamps. Neither
  timestamp makes the sender the creator or authenticates the summary's claims.
- The direct-creator-statement hypothesis therefore fails for these available
  records. The summary may accurately describe solver progress, or rely on
  material not retained here. The claimed screenshot corpus is not supplied
  in the issue body; missing/deleted or off-platform evidence is not ruled out.
  The brief hash notation also does not itself spell out the complete table.
  This is insufficient evidence to mark that table creator-confirmed irrelevant,
  and equally does not prove it relevant or validate any proposed X/H/Y values.
- Reproducer `research/audit-table-red-herring-attribution.cjs`; export/claim/
  generator hashes, matching record identifiers, account comparison, explicit
  reply audit, UTC dates and unchanged target fingerprints:
  `research/table-red-herring-attribution-S78.json`. Issue/comments retrieved
  **2026-12-04 UTC** (December 3 EST) through read-only GitHub calls and cached
  privately. [Export source](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved 2026-11-28, reused by verified hash. No external code executed or
  external messages sent. Broad sweep and solution claims in other issues
  were not treated as completed tests or evidence of a solution.
- Zero passwords, AES decryptions or KDF operations. Original worker and inputs
  unchanged, checkpoint 128,000. Next: retain S16-S19's unresolved table role;
  require a specific attributed primary record/image before dismissing it or
  selecting numeric operands. Do not repeat this attribution check unchanged.
  No solution is confirmed.

## 2026-12-03 21:50 EST: reproducing the archived stereo-difference audio clue S79

- Tested the handoff's previously inherited audio claim against actual audio
  bytes, rather than hashing the already-known phrase again. Retrieved the
  [community archive MP3](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/evidence/decentraland/puzzlepiece.mp3)
  on **2026-12-04 UTC**, **212,031 bytes**, SHA-256
  `ef17a96dce37b4dd7cbf79f210c5cbaf37fcae60e5faf8004de4e0832bd0dfee`.
  Its Git blob identity is **5103e8f1d4b378a646548156ba23ed523b23e5a9**,
  matching both that repository's tree and the contents metadata for
  [lelicopter/mp3hacker test.mp3](https://github.com/lelicopter/mp3hacker/blob/master/test.mp3).
  The latter metadata check is not a second download or historical timestamp.
- Verified cached export records **#5335, #6706 and #6707**. They document the
  solver-reported method and the link between the older repository's test file
  and the parcel audio. #6707 is from a solver and has a later edit timestamp,
  so neither its creation date nor matching current copies establish fresh
  creator-hosted provenance. No Decentraland login, wallet connection or parcel
  interaction was performed; the community archive's code was not executed.
- Decoded locally with FFmpeg **9.0.2**, obtained through **imageio-ffmpeg 0.8.2**
  in an ignored project-local tools directory. Original audio is stereo 44,100
  Hz, decoded to **229,248 samples/channel**, about **5.198 seconds**. The log
  warns duration is estimated from bitrate; no decode-error warning appears.
- Compared **(L+R)/2** with **(L-R)/2**, using a symmetric Hann window, 2,048-point
  FFT, hop 128 and a fixed 75 dB display range. Visual inspection shows the sum
  obscured by noise and the difference exposing hexadecimal digit groups:
  **48 41 53 48 54 48 45 54 45 58 54**, whose ASCII decoding is **HASHTHETEXT**.
  Thus the inherited method reproduces on these archived bytes. The phrase was
  already known during inspection; this is a visual reading, not blind OCR.
  Three vertical disturbances remain and were not treated as extra instructions.
- Reproducer `research/audit-audio-spectrogram.py`; source/generator/decoder hashes,
  exact transform parameters, export context dates, channel-algebra fixtures,
  visual transcription and original AES fingerprints:
  `research/audio-spectrogram-S79.json`. Audio, decoder tools, log and comparison
  figure stay ignored under `.gsmg-private/audio-S79/`. The script requires the
  existing NumPy/Matplotlib installation plus the recorded local decoder package.
  Updated the handoff to state the hexadecimal intermediate and archive caveat.
- Zero password candidates, AES decryptions or KDF operations. Original worker
  and inputs unchanged, latest checkpoint 128,000. This reproduces a historical
  clue, not an unknown layer or a new password. Next: use it only as evidence
  for the existing hash-text instruction; do not repeat keyword/hash variants
  already covered or infer that the MP3 disturbances encode another layer.
  No solution is confirmed.

## 2026-12-03 22:54 EST: half-prize context versus a claimed door event S80

- Tested a stronger reading suggested by the abbreviated half-prize quotation
  in [issue #106](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/106):
  does that source record a completed second-door opening that triggers a
  cryptographic split? This is a new claim check, separate from S78's sender
  attribution audit of two February 2021 summary statements.
- Located creator-attributed **#3923** and inspected **16** fixed contextual
  records, including explicit reply links. #3923 discusses bitcoin's value at
  the next halving and speculates about what one might find after opening a
  second door. It does not report that anyone has already opened it, or give
  a key-sharing operation. It has a later edit timestamp, so the exact present
  wording cannot be dated solely from the original May 2020 creation time.
- Monetary context is explicit: adjacent solver #3922 objects to removing part
  of the prize; creator #3903 gives an unedited halving greeting. Separate
  unedited creator-attributed records **#5069** and **#8364** state recurring
  prize reductions at Bitcoin halvings. #8364 explicitly replies to #8361's
  question about prize amounts, which itself replies to creator #8360. These
  reply edges are checked; unrelated adjacency is not treated as endorsement.
- Creator #3902 also explicitly acknowledges solver #3901's prize-half remark.
  That preserves the primary source's wordplay context rather than assuming
  every half reference is a key split. The available remarks do not settle
  whether a further door, additional prize or second meaning exists; monetary
  policy does not exclude such possibilities. They supply no reconstruction
  rule for S68's already-tested component keys or any new numerical operands.
- Reproducer `research/audit-half-prize-context.cjs`; exact export/claim/generator
  hashes, 16 context identifiers/text hashes, sender attribution, edit/UTC dates,
  reply edges and original target fingerprints:
  `research/half-prize-context-S80.json`. Sources: the issue cached **2026-12-04
  UTC** and [public Telegram export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  cached **2026-11-28**. Verified local copies reused without source refetches.
  No current balance or blockchain event is inferred from these old records.
- Zero passwords, AES decryptions or KDF operations. Original worker/inputs
  unchanged, checkpoint 128,000. Next: keep the door unresolved and require a
  reproduced gate or explicit operator before inferring a key split. Do not
  repeat this context check or reinterpret the abbreviated quote as a recorded
  solve event. No solution is confirmed.

## 2026-12-03 23:52 EST: Architect numerals versus DBBI marker counts S81

- Tested one new cross-source count prediction using authenticated source
  text, without modifying the DBBI grammar or repeating its shuffle controls.
  The previously reproduced Architect layer refers to **over twenty-three
  ciphers, sixteen encryptions and/or seven intertwined passwords**, directly
  after its prime-basics wording. Compared the numerals **23/16/7** with the
  total and two category counts in S2's two complete prime-slot parses.
- The **84-cell** parse has **23** prime markers, **16 b** and **7 be**, matching
  that numeral tuple under the proposed total/b/be correspondence. The
  **83-cell** alternative instead has **23/15/8**. Recomputed prime-slot counts
  directly from the lossless token vectors and checked them against S2, with
  both joined token streams exactly matching the verified source.
- The alternatives share the first **82 logical cells**. All parsing ambiguity
  is in the final source **be**: one be marker at cell 83, or b at cell 83
  followed by ordinary e at cell 84. This makes the count distinction precise;
  it is not a search over different earlier marker assignments.
- The source's qualifiers matter: it says **over** twenty-three, and neither
  parse has more than 23 prime markers. It also retains **and/or** and does not
  explicitly identify ciphers/encryptions/passwords with all markers/b/be.
  Therefore the numerical match is a real exploratory concordance, not a
  literal creator-prescribed count rule, authenticated plaintext layer, or
  seven recovered password values. No global significance is assigned to a
  relation noticed after earlier exploration.
- Reproducer `research/audit-architect-marker-counts.cjs`; source/generator/
  prior-artifact hashes, exact phrase offset/hash, qualifier flags, both
  recomputed count tuples, ambiguity description and unchanged AES fingerprints:
  `research/architect-marker-counts-S81.json`. Sources:
  [live upstream stage](https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself),
  retrieved 2026-11-28 and authenticated in S16/S21, and
  [Salphaseion](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27. Verified caches reused; no solved AES gate rerun.
- Zero passwords, AES decryptions or KDF operations. Derived historical text
  remains private; only the relevant already-public clue is summarized here.
  Worker and inputs unchanged, checkpoint 128,000. Next: a useful extension
  needs an independently supported category-to-operation mapping or a target
  decryption. Do not hash the count strings, remove the qualifiers, or treat
  this as solving the missing grid marker and color mismatch. No solution is
  confirmed.

## 2026-12-04 00:56 EST: one seven-row matrix-sum gate S82/L18

- Tested one new, explicitly conditional matrixsumlist interpretation using
  S81's authenticated seven-password numeral as a constraint on the number of
  sum fields: retain the S3 signed **84-cell** DBBI vector and reshape in source
  order as **7 rows x 12 columns**. This differs from L3's **6x14** model and
  L17's zeroed-prime/direct-ASCII model. The source does not explicitly specify
  seven rows; this hypothesis test does not promote the numeral match to fact.
- Computed the seven signed row sums, concatenated their signed decimal values
  without separators, then applied **exactly one SHA256**, using the lowercase
  ASCII hex digest as the EVP password. The source's hash instruction motivates
  that representation. No raw, comma, modular-letter, reordered, column-sum or
  dimension variants were added. Material and password stay ignored locally.
- Independent nested indexing agrees with the slice/reduce row sums, whose
  conserved total is **101**. Source token reconstruction and the signed vector
  exactly match the completed S2/S3 artifacts. Checked completed prior input
  manifests and removed duplicates against **621** distinct prior passwords
  from L1-L14/L16/L17; L15 tests the old union on another target and adds no new
  password. This proposal is **one new password**, not a repeat of that union.
- Tested AES-256-CBC, EVP_BytesToKey, one iteration, **SHA256 and MD5**, strict
  PKCS#7, against the three original envelopes and S52's short Salphaseion
  assembly: **8 decryptions, zero valid padding, zero text/key review results**.
  No possible solution occurred, so no independent positive reproduction was
  triggered. The retained OpenSSL verification path would compare every byte
  of any padding-valid result before considering structure or key matches.
- Reproducer `research/test-seven-row-sum.cjs`; completed, manifest-bound
  `research/checkpoint-L18.json` records source/generator/core/key-inspector
  hashes, all prior input hashes, row-material/input hashes, target fingerprints,
  cursor and counts. Private files are under `.gsmg-private/seven-rows-L18/`.
  No other research tester process was active before this bounded batch.
- Sources: [Salphaseion](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27, and [authenticated upstream stage](https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself),
  retrieved 2026-11-28 and reproduced in S21. Verified caches/artifacts reused;
  the validated core tester is unchanged. Original worker/inputs untouched,
  latest checkpoint 128,000.
- Result excludes this one serialized row-sum password under the tested gates,
  not every meaning of seven or matrixsumlist. Next: do not vary separators,
  row order, signs or dimensions merely to bypass failure; another test needs
  an additional source constraint. No solution is confirmed.

## 2026-12-04 01:55 EST: tracing the specific passport-scene remark S83

- Investigated a new source pointer rather than repeating film-quote passwords:
  does the passport-expiry reference have direct creator-record support, and
  does it supply an exact operand? Creator-attributed **#8516** is an unedited
  explicit reply to **#8515**, a solver-posted animation. Its UTC creation time
  is **2023-05-02 19:12:43**. This specific film reference has documentary support;
  it is separate from the inherited, unsupported Architect-monitor proposal.
- The remark identifies a passport expiry but contains **no numeric date**.
  The referenced file metadata names **matrix-keenu-reeves.mp4**, **137,842
  bytes**, **13 seconds**, **166x102**. The export explicitly omitted its file
  content. Its filename alone does not verify the actual scene or visible date.
  The later adjacent creator **Hope** record #8518 has no explicit reply target;
  no connection to the passport or a password is assumed from adjacency.
- Audited all explicit replies to #8516: **#8517, #8521 and #17260** are solver
  records, not a creator clarification supplying the date. The last is a
  later pointer back to the earlier comment, not an attached original frame.
- Checked the community archive's complete **1,502-entry** recursive tree,
  **fe688de7fba9636e05dc78e5c28331f36699b569**, retrieved **2026-12-04 UTC**.
  The listing is not truncated and has **zero exact filename matches**. Its
  differently named Merovingian clip was not substituted as the reply target.
  Filename absence does not exclude a renamed copy or an original elsewhere;
  no arbitrary video downloading or famous-date substitution was attempted.
- Reproducer `research/audit-passport-scene-context.cjs`; exact export/inventory/
  generator hashes, reply edges, metadata, dates and unchanged target fingerprints:
  `research/passport-scene-context-S83.json`. Sources: [Telegram export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28 and reused by verified hash, and
  [archive tree](https://api.github.com/repos/AppleLamps/GSMG-CLEAN/git/trees/main?recursive=1),
  retrieved 2026-12-04. Cached inventory stays ignored locally. No external code
  executed, messages sent, or possible key/plaintext published.
- Zero passwords, AES decryptions or KDF operations. Original worker/inputs
  unchanged, checkpoint 128,000. Result: the direct scene-reference portion
  is supported; the exact numerical-content portion remains unverified due to
  missing media. A social comment also need not be a puzzle instruction.
  Next: only a specifically identified source scene/date would justify a new
  numerical test. Do not guess dates, infer an unsupported Hope reply, or run
  film-quote sweeps. No solution is confirmed and no user action is required.

## 2026-12-04 02:52 EST: visible passport date in a film-frame reproduction S84

- Followed S83's specific source gap with one bounded visual check: is the
  referenced kind of passport date actually legible in an available film
  image, rather than only a remembered movie fact? Discovery results led to
  [Euronews' April 8, 2024 article](https://www.euronews.com/2024/04/08/the-matrix-25-years-on-and-a-new-viral-conspiracy-emerges)
  and its [credited frame reproduction](https://static.euronews.com/articles/stories/08/35/93/32/808x454_cmsv2_65fc7d40-a0ab-53eb-953d-5a6776a5ff68-8359332.jpg).
  Retrieved both on **2026-12-04 UTC**. The publisher credits the frame to
  Warner Bros./YouTube; this is not a new capture from a rights-holder video.
- Viewed the unchanged **808x454 JPEG**, **45,336 bytes**, SHA-256
  `fb4893121e365be6a70b8e3cb68b0168932ec4b9ee937b6fc3d328a084f69222`.
  Its printed expiry field is clearly **11 SEP/SEP 01**; the separate issue
  field reads **12 SEP/SEP 91**. The September 11, 2001 interpretation fits
  those two-digit years and film context, but the expiry field itself does not
  print a four-digit year. The expected date was already known from discovery
  results, so this was visual verification rather than a blind reading.
- This supplies concrete numerical content in the reproduced film frame.
  It does **not** recover the specific 13-second animation in Telegram #8515,
  prove that animation contains this frame, or show that the creator's social
  remark #8516 prescribes a puzzle operand. An image credited by a secondary
  host is not independent authentication against the complete original film.
  No claim about a real-world prediction or conspiracy is drawn from the prop.
- Reproducer `research/audit-passport-film-frame.cjs`; frame/article/prior-audit/
  generator hashes, exact visual transcription, unresolved source-link flags
  and original AES fingerprints: `research/passport-film-frame-S84.json`.
  Cached article and image stay ignored in `.gsmg-private/passport-S84/`.
  The replay verifies hashes and the article's frame/attribution linkage; the
  visual observation is documented explicitly and is not represented as OCR.
- Zero passwords, AES decryptions or KDF operations. No date-format, number,
  hash or quote candidates generated. Original worker/inputs unchanged, latest
  checkpoint 128,000. Next: an explicit media/source link and a source-supported
  date-to-operation rule are still required before using this date. Do not
  repeat the frame check, infer a Hope reply, or launch date/quote sweeps.
  No solution is confirmed and no user action is required.

## 2026-12-04 04:00 EST: compatible animation and theory-of-everything context S85

- Tested a new, specific source question: does media associated with the
  creator-attributed theory-of-everything remark identify a concrete physics
  or cipher operation? Solver **#8308** compares solving the puzzle with
  discovering that theory; creator **#8309** explicitly replies. Later creator
  **#8354** calls it a valid path, but that record is edited and has no explicit
  reply link. Creator media **#8358** explicitly replies back to **#8308**.
- The export omits #8358's bytes but retains **21,797 bytes**, **220x302**,
  nominal **1 second**, with a generic animation filename. The complete cached
  **1,502-entry** archive tree has exactly **one** entry of that byte size:
  [animation (4).gif.mp4](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/newest-puzzle-9.15.26-creator-attachments/video_files/animation%20%284%29.gif.mp4).
  Downloaded it **2026-12-04 UTC** and verified Git blob
  **bc563ef2684bf5841aa7dc1ee4674db51ba7f131** and SHA-256
  **b0f69ac99881b2e0e9224cfd40f902e223cba5b2ab40500c9c2dbbb35a32d469**.
- FFmpeg reports **220x302**, **10 fps**, **0.70 seconds**, yielding **seven**
  frames. Dimensions and bytes match the export; its integer-second duration
  is compatible with rounding. This is a strong metadata-compatible candidate,
  not cryptographic proof of identity: the export has no file hash or explicit
  mapping to the renamed archive path. No other candidate media were tried.
- Decoded and visually inspected all seven frames in a private contact sheet.
  Each shows the same reaction caption, **YOU DON'T SAY...**, with minor actor
  motion and no displayed equation or cipher recipe. This adds social/reaction
  context rather than identifying a specific theory, physicist or algorithm.
  It does not prove the phrase irrelevant or exclude secondary wordplay.
- Reproducer `research/audit-theory-media.py`; source/export/generator/inventory/
  decoder hashes, exact reply edges and edit dates, compatible metadata, decoded
  frame count, visual record and unchanged AES fingerprints:
  `research/theory-media-S85.json`. Source [Telegram export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved 2026-11-28 and reused by hash; archive media retrieved 2026-12-04.
  Media, decoder log, inventory and contact sheet remain ignored under
  `.gsmg-private/theory-media-S85/`. Existing locally installed FFmpeg/Pillow
  decode the bytes; no community repository code is executed.
- Zero passwords, AES decryptions or KDF operations. Original worker and inputs
  unchanged, checkpoint 128,000. Next: require an explicit transformation or
  independent target reproduction before a physics/theory keyword batch; do
  not repeat this attachment inspection unchanged. No solution is confirmed
  and no user action is required.

## 2026-12-04 04:56 EST: FAED margins as a forward DBBI payload S86

- Tested a distinct structural prediction motivated by the page's matrixsumlist
  instruction and a [community forward-validation proposal](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/runs/2026-09-14_dbbi_forward_validation/manifest.json),
  retrieved **2026-12-04 UTC**. Independently implemented the explicit raw-digit
  branch; no community code or claimed conclusion was adopted. The test asks
  whether complete FAED-derived matrix margins supply DBBI's ordinary payload
  before insertion of prime markers, rather than acting as passwords or text.
- Fixed representation: original **570** FAED symbols, **a-i=1..9**, source-order
  row-major exact rectangles. Enumerated all **16** factor widths, each with
  row sums, column sums, rows-then-columns and columns-then-rows, in forward
  and whole-list reverse order. Unpadded signed-free decimal serialization
  gives **128 ordered models**, **119 distinct serialized lists**. No modulus,
  selected margin, digit deletion, leading padding or alternative data codec.
- Compared each whole list with both completed DBBI parses' ordinary payloads:
  **61 digits** for 84 cells and **60 digits** for 83 cells. Of **256 comparisons**,
  **none even matches the required length**, and none reconstructs the full
  source field. Thus this exact forward model fails before a password/AES test.
  The measured restriction is stronger than failing to notice a short word.
- Prime-marker templates were copied from the observed parses solely as a
  favorable necessary-condition test: even granting those markers, the payload
  fails. This is not independent generation/authentication of marker signs.
  A planted **2x2** fixture recovers its full encoded field and rejects a terminal
  mutation; each actual ordinary payload also re-inserts to the exact source
  and rejects a terminal mutation. Independent index accumulation verifies
  row/column margins for every rectangle.
- Reproducer `research/audit-faed-to-dbbi-margins.cjs`; verified source/generator/
  parser/proposal hashes, counts, payload hashes and original AES fingerprints:
  `research/faed-to-dbbi-margins-S86.json`. Detailed comparisons stay ignored in
  `.gsmg-private/faed-to-dbbi-S86/`. Original [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27 and reused by verified hash. The community manifest also
  describes another representation; that was not executed or ruled out here.
- Zero passwords, AES decryptions or KDF operations. Original worker/inputs
  unchanged, checkpoint 128,000. Next: do not repair the failed length condition
  with padding, truncation, moduli or offsets; another construction requires an
  additional source constraint. No solution is confirmed or user action needed.

## 2026-12-04 06:01 EST: declared integer-byte branch of forward margins S87

- Completed the other representation explicitly declared in the community
  forward-validation manifest already consulted before S86: apply the page's
  independently solved decimal-integer codec to full FAED, then compute matrix
  margins. This supplies a separate source constraint rather than padding or
  truncating S86's failed raw-digit sums. No archive code was executed.
- Fixed transformation: **a-i=1..9**, all **570** digits as one unsigned decimal
  integer, then its minimal big-endian bytes. Result: **237 bytes**, SHA-256
  **7f14db2d90301b8e1d16ff014ad3e84ba75350ef828ad9b8a8a26b1e69302de9**.
  Node BigInt/hex conversion and an independent Python int/to_bytes conversion
  agree byte-for-byte; the known page word codec and an elementary byte fixture
  also pass. No output text interpretation or password is attempted.
- Enumerated the **four** exact factor rectangles of 237 bytes, source-order
  row-major, rows/columns/both orders and whole-list forward/reverse, with
  unpadded decimal serialization. The **32 ordered models** give **23 distinct
  lists**. Across both DBBI ordinary-payload targets, **64 comparisons** yield
  **zero matching lengths** (60 or 61 digits) and zero complete payload matches.
  No marker insertion can repair a wrong ordinary-payload length under this rule.
- Together S86 and S87 cover both declared representations for these fixed
  margin rules: **160 ordered models / 320 full-payload comparisons**, all
  failing before AES. This is not an exclusion of other encodings, selected
  margins, moduli or differently arranged inputs; those require new evidence.
- Reproducer `research/audit-faed-byte-margins.cjs`; source/generator/proposal/
  parser/prior-audit hashes, exact byte conversion, independent checks, counts,
  ordinary-payload hashes and original AES fingerprints:
  `research/faed-byte-margins-S87.json`. Derived bytes/comparison details remain
  ignored under `.gsmg-private/faed-byte-margins-S87/`. Sources:
  [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27 and reused by verified hash, and
  [community manifest](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/runs/2026-09-14_dbbi_forward_validation/manifest.json),
  retrieved 2026-12-04 and reused from the cache saved for S86.
- Zero passwords, AES decryptions or KDF operations. Original worker/inputs
  unchanged, checkpoint 128,000. Next: do not add codecs, offsets, padding or
  trimmed margins merely to force the DBBI length. Both declared branches are
  complete; another forward model needs an independent source constraint.
  No solution is confirmed and no user action is required.

## 2026-12-04 07:04 EST: one decimal Beaufort cross-stream model S88

- Tested a new fixed relation between the two unexplained runs: use full raw
  **DBBI** as a repeating decimal key for full **FAED**, then apply the solved
  page integer codec to the complete result. The page's decimal alphabet and
  S21's authenticated Beaufort layer motivate this conditional composition.
  They do not explicitly designate DBBI as a key; that is the tested hypothesis.
- Exact rule: map a-i to **1..9** in both streams; key length **91**, ciphertext
  length **570**, start at source offset zero. Compute **P_i=(K_(i mod 91)-C_i)
  mod 10**, retaining every resulting digit, including zeros. Convert that
  entire decimal integer to minimal unsigned big-endian bytes. No key period,
  phase, orientation, prefix, alphabet or modulus search is performed.
- The result is **237 bytes**, SHA-256
  **6cab1b27f08cceb22a4e0f5f4e78fca25212fc1ba33f1ddc74a481de73e9666c**:
  **invalid strict UTF-8**, no text-review flag, **zero recognized key candidates
  and zero prize-address matches**. It is not a structured direct payload under
  this fixed reading. These bytes were not hashed into a password batch.
- Independently implemented the full arithmetic and integer-byte conversion in
  Node and Python: exact byte match. Two hand-derived digit fixtures pass;
  Beaufort's full involution recovers the original ciphertext digits, and the
  integer-byte round trip restores the full digit width. These establish the
  implementation, not author intent. This is one model in two implementations.
- Reproducer `research/audit-decimal-beaufort-dbbi.cjs`; source/generator/prior-
  artifact hashes, exact formula, phase and sizes, output fingerprints, checks,
  result counts and unchanged AES fingerprints:
  `research/decimal-beaufort-dbbi-S88.json`. Complete digits, bytes and key/text
  inspection stay ignored in `.gsmg-private/decimal-beaufort-S88/`. Sources:
  [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27, and [upstream stage](https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself),
  retrieved 2026-11-28 and reproduced in S21. Verified caches reused.
- This differs from L8's letter Beaufort with THEMATRIXHASYOU modulo 26 and
  from S86/S87's complete margin generation. Zero password candidates, AES
  decryptions or KDF operations. Original worker/inputs unchanged, checkpoint
  128,000. Next: do not change key phase, reverse a field or alter the modulus
  merely to improve readability. Another relation needs a source constraint.
  No solution is confirmed and no user action is required.

## 2026-12-04 08:08 EST: exact New Year tiny-hint representation S89

- Audited a distinct creator-attributed binary record, **#53342**, which labels
  a tiny hint within a New Year greeting. Tested whether it carries a separate
  unencoded formatting/Unicode channel, or needs the whole-bitstream reversal
  used for #8446. This is a different source record, not a re-decode of #8446.
- The exact exported text is **77 eight-bit groups / 616 bits**, separated by
  single ASCII spaces with no leading/trailing whitespace or other characters.
  Direct source-order ASCII gives **77 printable bytes**, including encoded
  word spaces; canonical binary re-encoding restores the entire source exactly.
  Its sole plain-text entity duplicates the text, with no hidden entity payload.
  Whole-bitstream reversal instead introduces non-ASCII values.
- The decoded quoted label is **tiny hint**, and the final encoded characters
  are literally **<3.**, hex **3c332e**, rather than an external Unicode heart.
  There is no extra unencoded zero-width/Unicode/spacing channel in this text.
  That does not settle whether the ordinary wording or emoticon has another
  intended meaning, and does not prescribe indexing by numbers below three.
- Solver **#53345** explicitly replies to the binary record with a full
  normalized matching transcript. A later direct reply **#62319** links a
  CyberChef input whose decoded Base64 exactly equals the source binary text;
  verified that input locally without opening/executing the recipe. All six
  explicit replies are from other accounts; none is a creator clarification.
  Their interpretation and reaction metadata are not creator instructions.
- UTC creation is **2026-01-01 03:20:03**, edited **03:22:22**; the export display
  date is December 31. The later edit is retained and no first-hint referent is
  chosen by chronology. Full decoded greeting remains ignored locally.
- Reproducer `research/audit-new-year-binary.cjs`; export/source/generator/
  decoded-text hashes, exact format checks, date/reply metadata, round-trip and
  transcript/link-input comparisons, plus unchanged AES fingerprints:
  `research/new-year-binary-S89.json`. Source [public export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28 and reused by verified hash. No network or external code.
- Zero passwords, AES decryptions or KDF operations. Original worker/inputs
  unchanged, checkpoint 128,000. Next: use the exact source form for any future
  hypothesis; do not generate greeting/date/emoticon password variants or
  assign an indexing rule without an independent source constraint. No solution
  is confirmed and no user action is required.

## 2026-12-04 09:04 EST: source ownership in the conditional Hill-name margin S90

- Independently tested the source-accounting claim in a new
  [community report](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/runs/2026-09-13_dbbi_accounting/REPORT.md),
  retrieved **2026-12-04 UTC**: does the signed **84-cell**, row-major **7x12**
  column-sum/modulo-26 construction leave a final e available to append to an
  eight-character proposed key? This is distinct from L18's row-sum password
  and S64's first-occurrence DBBI Hill matrix. No archive code was executed.
- Recomputed all twelve column sums and the full rendered sequence, confirming
  the report's noticed **HILL** prefix under A=0. Full candidate-bearing text
  remains private. Tracked every physical source character through token ranges,
  logical cells and columns: **all 91 characters are consumed exactly once**.
  The final e, physical range **[90,91)**, is cell **84**, row **7**, column **12**,
  value **5**, already contributing to the displayed result.
- Column 12 contains **7+7+5+6+6+6+5 = 42**, rendering **Q** modulo 26.
  Reserving the final cell changes that sum to **37**, rendering **L**.
  Appending it while keeping the original remainder is reuse, not recovery of
  an unconsumed character. Reuse may be a valid puzzle rule, but a separate
  rationale is required; a nonexistent leftover cannot justify it.
- Also tested one diagnostic tied to the independently measured source mismatch:
  replacing DBBI's negative prime **73** by the poster's positive sign changes
  only column **1**, by **146**, from **-45** to **101**. Its rendered initial
  letter changes **H to X**, destroying the noticed cipher-name prefix. No
  source was edited or normalized. This shows an exact dependency of that
  lead on retaining the mismatch; it does not resolve which source role is right.
- Reproducer `research/audit-dbbi-last-cell-ownership.cjs`; page/generator/parser/
  alignment/proposal hashes, full ownership coverage, independent column
  accumulation, endpoint arithmetic, diagnostic and original AES fingerprints:
  `research/dbbi-last-cell-ownership-S90.json`. Detailed source ownership and
  candidate renderings stay ignored under `.gsmg-private/dbbi-ownership-S90/`.
  Original [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32)
  retrieved 2026-11-27 and reused by verified hash. Community report cached
  privately; its other constructions were not executed or ruled out here.
- Zero passwords, AES decryptions or KDF operations. Original worker/inputs
  unchanged, checkpoint 128,000. Next: the shape, sign convention, modulus and
  Hill interpretation remain conditional. Do not append e as unused material
  or repair a sign silently; a key interpretation needs a source-supported
  operation and a complete authenticated result. No solution is confirmed
  and no user action is required.

## 2026-12-04 10:10 EST: two-field Hill worked-example constraint S91

- Tested one new interpretation of S90's complete twelve-letter conditional
  margin: treat its **HILL** prefix as an algorithm label and the remaining
  **eight letters** as two four-letter known-plaintext/ciphertext fields for
  a **2x2 Hill** key. This avoids appending the already-used final e or assuming
  either four-letter field is itself an invertible key. The underlying margin
  and worked-example reading remain hypotheses, not creator instructions.
- Fixed **A=0**, **modulo 26**, consecutive digraphs as column vectors. Tested
  both natural example directions, with no field permutation, extra character,
  affine shift or alternative modulus. Exhaustively enumerated all 26x26 row
  coefficients and independently solved the same constraints by CRT modulo
  **2** and **13**; the complete row solution sets agree.
- Written order has **two solutions per key row**, hence **four matrices**.
  All have determinant **2 modulo 26**, gcd **2**, so none is invertible.
  Reversed example direction has **zero matrices**: its parity constraints are
  inconsistent. Merely finding matrices fitting a noticed example would not
  authenticate them even if they had been invertible.
- Checked whether singular keys could nevertheless produce the actual full
  FAED ciphertext, rather than rejecting them solely by invertibility. Their
  exact images over all **676 plaintext digraphs** exclude respectively
  **116, 135, 174 and 97** of the source's **285** ciphertext pairs. Independent
  parity-image constraints identify exactly the same impossible positions.
  Thus none can represent the complete FAED under this model, even allowing
  a many-to-one map. No partial plaintext or forced readable fragment is used.
- A planted invertible example recovers its known key; a held-out pair agrees
  and a one-value mutation fails the check. Reproducer
  `research/audit-hill-example-pairs.cjs`; source/derivation/generator/reference
  hashes, exact conventions, both row solution counts, matrix fingerprints,
  determinants, image sizes, impossible-pair counts and AES fingerprints:
  `research/hill-example-pairs-S91.json`. Candidate matrices and detailed failed
  positions remain ignored under `.gsmg-private/hill-example-S91/`.
- Sources: [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27; [community interpretation report](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/runs/2026-09-13_dbbi_accounting/REPORT.md),
  retrieved 2026-12-04; [instructor Hill notes](https://jaydaigle.net/assets/courses/2021-spring/4981/2020-01-28_6-hill-cipher.pdf),
  retrieved 2026-12-02. Verified caches and S90's rendering hash reused.
- Zero passwords, AES decryptions or KDF operations. Original worker/inputs
  unchanged, checkpoint 128,000. Next: do not shuffle fields, append e or alter
  conventions to manufacture an invertible worked example. A different key
  interpretation requires an independent source rule. No solution is confirmed
  and no user action is required.

## 2026-12-04 11:10 EST: structural dependence of the HILL prefix S92

- Tested a new evidence question raised by S90: are the four noticed letters
  four independent constraints in that fixed construction? Kept the 84-cell
  model, 7x12 geometry, modulo-26 rendering and all ordinary digits unchanged;
  the conditional family assigns exactly seven positive signs among the same
  23 prime markers. No shape, word, alphabet or password search.
- Only primes **2, 3, 13, 37, 61, 73** affect the first four columns. Column 4
  has no prime marker and its **L is fixed** under this null. The **I** and the
  first **L** each select the negative signs at **2** and **3**. The leading H
  requires **+61**, **-37** and **-73**. Prime **13** is invisible in the entire
  rendered sequence: flipping its sign changes one column sum by **26**.
- Verified these five necessary/sufficient sign conditions against **every
  one of 245,157** assignments. Exactly **18,564 = C(18,6)** preserve the noticed
  prefix, a conditional frequency of **7.5723%**. The prior fixed total-101
  count reproduces **1,948**; **287** assignments satisfy both, so **14.7331%**
  of sum-101 assignments preserve HILL. The original full rendering matches
  S90's hash and a prime-13 sign flip leaves that entire rendering unchanged.
- This does not test whether the ordinary digits were authored to make the
  word, and does not erase the observed prefix. It shows why treating the
  four letters as independent uniform draws would exaggerate evidence in this
  fixed-frame model. Shape, modulus, word and ordinary values were already
  selected; these are exact conditional counts, not globally adjusted
  significance or posterior probabilities of intent. No preferred alternative
  assignment is selected, saved as a key or used for a password batch.
- Reproducer `research/audit-hill-prefix-constraints.cjs`; source/generator/
  prior-artifact hashes, prime-column dependencies, closed-form/enumeration
  agreement, exact joint counts and unchanged AES fingerprints:
  `research/hill-prefix-constraints-S92.json`. Source [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27, reused by verified hash. This evaluates the new HILL
  statistic, not another repetition of the completed sum-only or color null.
- Zero passwords, AES decryptions or KDF operations. Original worker/inputs
  unchanged, checkpoint 128,000. Next: keep these dependencies explicit and
  require a complete, independently authenticated operation; do not mine sign
  assignments for a preferred rendering or quote a four-independent-letter
  probability. No solution is confirmed and no user action is required.

## 2026-12-04 12:08 EST: screenplay provenance of the 23/16/7 tuple S93

- Tested a new provenance question behind S81's numerical concordance: were
  those three numerals introduced for the puzzle, or inherited from its source
  speech? Retrieved the [Matrix Reloaded screenplay scan](https://www.horrorlair.com/movies/scripts/matrixreloaded.pdf)
  on **2026-12-04 UTC**, SHA-256
  **713d1a593b8025b8a746059b8effe24e5b05f2ea785424b71c328e0468238d07**.
  Its cover declares **October 27, 2001**; that is documentary metadata on a
  third-party-hosted scan, not an independently authenticated timestamp.
- The PDF has **142 pages** and no extractable page text in the pypdf check.
  Used the PDF skill's Poppler rendering workflow and directly inspected the
  cover plus **PDF page 128 / printed page 121**. The selection paragraph
  visibly contains the numerals **23/16/7**, describing people and the female/
  male subdivision. Those values are already present before the puzzle rewrite.
- Compared that one paragraph with S21's hash-verified authenticated rewrite.
  The numerals and order are unchanged; the creator replaces the three category
  nouns with ciphers/encryptions/intertwined passwords and adds the over/and-or
  qualifiers. The word prime is also already in the screenplay; the following
  noun changes from program to basics. No whole-screenplay diff, new quote
  password or reinterpretation of unrelated scenes was attempted.
- The measured DBBI 23/16/7 match remains real. Inheritance does not prove it
  accidental: the puzzle could be designed to echo the film. It does show why
  the numbers cannot by themselves be cited as three newly introduced counts,
  an exact current-puzzle inventory, seven mandatory recovered passwords, or
  a prescribed matrix shape. The changed nouns/qualifiers need their own bridge.
  Corrected the handoff's unsupported two-answer combination inference.
- Reproducer `research/audit-architect-numeral-provenance.cjs`; exact PDF/page/
  cover/rewrite/generator hashes, page numbering, manual-inspection method,
  comparison fields and unchanged AES fingerprints:
  `research/architect-numeral-provenance-S93.json`. The script binds the manual
  readings to those exact captured bytes and does not claim automatic OCR.
  PDF/renders remain ignored under `.gsmg-private/architect-provenance-S93/`.
  Rewrite source: [upstream stage](https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself),
  retrieved 2026-11-28 and reproduced in S21. Verified local cache reused.
- Zero passwords, AES decryptions or KDF operations. Original worker/inputs
  unchanged, checkpoint 128,000. Next: separate inherited numerals from adapted
  wording and require an independent source rule before a new layout/count
  hypothesis. This does not identify which screenplay copy the author used.
  No solution is confirmed and no user action is required.

## 2026-12-04 13:08 EST: bounded archive lookup for independent first-hint context S94

- Tested a new historical-source path to resolve the first-hint ambiguity:
  could an early capture of the handoff's inherited itch.io listing recover
  context predating later Telegram edits? This differs from S75's current HTTP
  availability check; the live listing and verified puzzle inputs were not
  fetched again. The original first-hint referent remains unresolved.
- Two Wayback CDX requests on **2026-12-04 UTC** returned **HTTP 200** and exact
  empty JSON arrays: [exact listing, 2019-2020, successful HTML captures](https://web.archive.org/cdx/search/cdx?url=gsmg-io.itch.io%2Fpuzzle&output=json&filter=statuscode%3A200&filter=mimetype%3Atext%2Fhtml&collapse=digest&fl=timestamp%2Coriginal%2Cdigest&from=2019&to=2020),
  and [listing-path prefix, 2019-2021, all statuses/types, limit 50](https://web.archive.org/cdx/search/cdx?url=gsmg-io.itch.io%2Fpuzzle%2A&output=json&fl=timestamp%2Coriginal%2Cstatuscode%2Cmimetype%2Cdigest&from=2019&to=2021&limit=50).
  No capture timestamp or historical page content was recovered in those scopes.
- A separate [nearest-capture availability request](https://archive.org/wayback/available?url=https%3A%2F%2Fgsmg-io.itch.io%2Fpuzzle&timestamp=20190518)
  returned **HTTP 502**, not a usable availability result. It is recorded as
  a failed request, not a negative snapshot finding. Exact endpoint queries,
  request times, statuses and body hashes are preserved separately.
- Also checked the verified [pinned community README](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/README.md):
  it contains no itch.io link. This does not prove that the URL never appeared
  elsewhere, but supplies no affirmative creator provenance for it. Discovery
  searches likewise supplied no original listing document; unrelated results
  were not adopted as evidence. Corrected the handoff's stronger historical-
  creator label to inherited link, creator provenance unverified.
- Reproducer `research/audit-first-hint-archive.cjs`; exact request/status/body/
  generator/reference hashes, query scopes, failure distinction and unchanged
  AES fingerprints: `research/first-hint-archive-S94.json`. Replay reads captures
  without requests. Captures remain ignored in
  `.gsmg-private/first-hint-archive-S94/`. No page scripts or comments executed.
- Empty scoped index results do not establish that no old page ever existed,
  that no captures exist outside the queries, or that another archive lacks
  content. No first-hint choice is made by chronology or absence. Zero passwords,
  AES decryptions or KDF operations; original worker/inputs unchanged, checkpoint
  128,000. Next: require an affirmatively sourced different link/capture before
  another retrieval route, and do not repeat unchanged queries. No solution is
  confirmed and no user action is required.

## 2026-12-07: Base64 wrapping versus independent short-target evidence S95

- Tested a new structural explanation for S52's assembly ambiguity: does the
  first 64-character fragment forming a short salted CBC envelope favor that
  interpretation independently, or is it forced by conventional encoding?
  [OpenSSL's official enc documentation](https://docs.openssl.org/3.5/man1/openssl-enc/),
  consulted **2026-12-07**, documents 64-character Base64 lines unless -A is
  supplied. Verified the behavior directly with the installed CLI rather than
  assuming the creator's particular tool/version.
- Format arithmetic: **64 Base64 characters = 48 bytes**. Subtract **8 magic
  bytes + 8 salt bytes** and **32 ciphertext bytes** remain, exactly two AES
  blocks. Thus every sufficiently long salted AES-CBC stream with that header
  yields this syntactically valid first-line prefix, independent of its actual
  intended end. No decryption or authentic plaintext is needed for the property.
- Tested **six synthetic format cases** with 1, 2, 3, 4, 5 and 83 arbitrary
  ciphertext-sized blocks. All five cases long enough for a 64-character line
  give that same 48-byte prefix shape; for two blocks it is the whole input,
  while longer inputs continue. These fixtures test format, not encryption.
- On the exact source bytes, default encoding reproduces the **two 64-character
  small fragments** and all **28 Cosmic lines**. Both complete Base64 outputs
  decode byte-for-byte to their original envelopes. Cosmic's first line also
  parses as a 48-byte envelope, demonstrating the same forced property on a
  separate long source object. It was not made a new target or decrypted.
  The no-wrap -A control returns the small fragments concatenated as one
  **128-character** string without newlines. Node's Base64 output agrees.
- Binary enter is compatible with a line-break reading, but this is not proof
  of author intent or a mandate to abandon the short assembly. The narrower
  conclusion is that short-prefix syntax/block alignment supplies no separate
  evidence of intentional completeness. Updated the handoff with that caveat;
  existing targets, completed tests and assembly labels remain intact.
- Reproducer `research/audit-base64-prefix-framing.cjs`; exact source/generator
  hashes, installed OpenSSL version, per-fixture lengths, source-line matches,
  no-wrap/round-trip controls and original target fingerprints:
  `research/base64-prefix-framing-S95.json`. Source [creator page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved 2026-11-27, reused by verified hash. No page refetch.
- **Nine Base64 encodings**, **two Base64 decodings**, **zero AES encryptions,
  AES decryptions, passwords or KDF operations**. Original worker/inputs unchanged,
  checkpoint 128,000. Next: retain both documented assemblies, seek independent
  content or creator evidence, and do not introduce more targets merely from
  first lines of other blobs. No solution is confirmed or user action needed.

## 2026-12-07: reproducing the specific published Chain4 checksum S96

- Audited one exact public downstream claim, using the already reproduced S72
  constructed envelope; no new target, offset, XOR mask or nested-password
  search. [Issue #108](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/108)
  reports a 1,151-byte result with SHA-256
  **e4269ed5fbb202a81e5e1aa6b5190fdd1ea126b2c8547ea7cdbdf45387ea135b**.
  The original [recipe comment](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/pull/68#issuecomment-3704010992),
  retrieved **2026-12-07**, supplies the complete **32-byte raw password**.
- Corrected an initial truncated reading before drawing a conclusion: four
  preliminary raw/hex, SHA256/MD5 trials used **E_C alone**, only the first
  **15 bytes**. None padded, but those negatives do not test or refute the
  full published claim. Re-reading the source showed that it explicitly
  concatenates E_C with further components. Pilot code/checkpoint remain
  private and their hashes/counts are preserved in the final audit.
- Used the exact full 32-byte public value, checking that its first 15 bytes
  equal S53's reproduced outer-small-blob field. The final **17 bytes** are
  supplied by the recipe, not independently derived in this run. Tested only
  the two already-supported EVP digests, AES-256-CBC, one iteration, strict
  PKCS#7, against the exact S72 **1,168-byte envelope / 1,152-byte ciphertext**.
- **Raw bytes with MD5 reproduce the stated 1,151-byte SHA-256 exactly**.
  SHA256 fails padding. Separately derived the MD5 EVP material through **three
  CLI digest calls**, then decrypted with CLI AES: key/IV and every output byte
  match Node. The output fails strict UTF-8 and has **zero text-review flags,
  recognized key candidates or prize-address matches**. Full bytes stay private.
- This establishes computational reproducibility of that published artifact.
  It does not establish creator intent, prove the constructed header/mask or
  the preceding unverified chain correct, or turn a published matching checksum
  into independent semantic authentication. No claimed internal block layout
  or further decryption recipe is adopted from the source.
- Reproducer `research/audit-chain4-claim.cjs`; completed, manifest-bound checkpoint
  `research/chain4-claim-S96.json` includes source/recipe/core/generator/input
  hashes, raw-password fingerprint, exact encodings, both final results,
  independent reproduction and preliminary correction. All recipe bytes,
  possible plaintext, pilot records and inspections stay ignored under
  `.gsmg-private/chain4-claim-S96/` and `.gsmg-private/sources/`. Replays refuse
  changed inputs and do not repeat completed decryptions. Core tester unchanged.
- Counts: **four preliminary + two full-recipe Node decryptions**, **one
  independent CLI AES decryption**, **three CLI digest calls**, **one reproduced
  published checksum**, **zero structured/prize results**. The constructed
  object remains outside canonical targets. Original worker/inputs unchanged,
  latest checkpoint 128,000; no other research tester was active before the audit.
- Next: require independent evidence for the remaining password components and
  construction rule, or a complete authenticated result, before continuing a
  purported chain. Do not infer a solved layer from binary padding/checksum
  agreement or start a nested-password sweep. No solution is confirmed and
  no user action is required.

## 2026-12-07: literal Chain4 marker versus size-only framing S97

- Tested one specific structural claim in the [same published recipe](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/pull/68#issuecomment-3704010992),
  retrieved 2026-12-07: does the S96 artifact carry its stated **+- marker** and
  **35x32-byte** payload structure? Reused the exact frozen **1,151 bytes**,
  SHA-256 **e4269ed5fbb202a81e5e1aa6b5190fdd1ea126b2c8547ea7cdbdf45387ea135b**;
  no AES, KDF, password or construction step was rerun.
- **The literal ASCII marker is present exactly at offset zero**, once in the
  whole stream, bytes **2b2d**. That is a reproducible binary observation beyond
  valid padding or a reported checksum; it should not be dismissed as though
  only a byte count had matched. The marker was explicitly stated in the cached
  source before inspection, rather than selected by this run from visible bytes.
- The size claim supplies less independent information: **35 x 32 = 1,120**
  bytes leaves a **31-byte** prefix, including the two marker bytes and **29**
  other bytes. This follows from the known **1,151-byte** length, itself the
  fixed 1,152-byte ciphertext minus its one-byte padding suffix. Splitting and
  reassembling at that conditional boundary preserves all bytes, but cannot
  authenticate that boundary. The cited comment gives no separate widths or
  independently testable schema for its unspecified header and operand.
- Recorded uniform two-byte and count-preserving prefix baselines as reference
  arithmetic only. They are **not** significance or false-positive estimates
  for the published discovery: its password, construction and marker-selection
  search history is not fixed or known. Neither a real marker nor unknown
  selection history proves or disproves the intended binary-layer hypothesis.
- Reproducer `research/audit-chain4-framing.cjs`; source/prior/generator/payload
  hashes, literal marker/occurrence check, conditional partition accounting,
  full reassembly and original AES fingerprints:
  `research/chain4-framing-S97.json`. Full payload remains ignored under
  `.gsmg-private/chain4-claim-S96/`; no unknown header, operand, payload block
  or key material was published, interpreted or selected for a search.
- Zero new passwords, AES decryptions or KDF operations. Original worker/inputs
  unchanged, checkpoint 128,000. Next: require independently specified binary
  fields or a complete authenticated result; do not treat the short marker or
  forced size partition as a rule for new slicing/key/password combinations.
  The remaining password components and header-forcing construction retain
  their existing provenance limits. No solution is confirmed or user action needed.

## 2026-12-07: WIF-password step and full intermediate-password reconstruction S98

- Reproduced the next specifically published component relation in the
  [original recipe](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/pull/68#issuecomment-3704010992),
  retrieved **2026-12-07**. It explicitly uses the **uncompressed WIF of K_C1**
  as the password to the small blob with salt **b45a5e3d827593ca**. This is one
  source-identified password and one canonical target, not an encoding or key
  combination search.
- Took the source-designated first 32 bytes of S53's frozen output, encoded
  uncompressed mainnet Base58Check WIF and matched the published string exactly.
  Independently decoded its checksum/version/compression form and recovered
  the same scalar. Verified completed prior input hashes: the exact WIF is
  absent from the **622** distinct reproduced prior candidate lines. No other
  research tester process was active before this bounded step.
- Tested its **51 ASCII bytes** under the two supported EVP digests, AES-256-CBC,
  one iteration and strict PKCS#7. **MD5 produces 79 bytes**, SHA-256
  **b40fce72ef5638e4f79b3233e653f8a5dbdb0d4ae2009d2d3da2c98b70f4d004**;
  SHA256 fails padding. Three independent CLI MD5 derivation calls and CLI AES
  reproduce the key/IV and all output bytes. No text-review flag results.
- Under the recipe's stated **32/32/15** field scheme, the final **15 bytes**
  match the middle 15 bytes of S96's public password. The designated first two
  E_B bytes, at **[64,66)** of S55's already-reproduced Cosmic output, match its
  last two bytes. Concatenating S53's E_C, this E_S, and those two E_B bytes
  therefore reconstructs **all 32 bytes**, SHA-256
  **eb68a2fb466b6c00a5b54ea30ca4f4965f272be67046613085ec08958e196f7b**,
  exactly equal to the supplied value used in S96. That earlier decryption was
  not repeated; exact password identity closes this computational dependency.
- This replaces S96's copied remaining-component assumption with a reproduced
  relation. It does not authenticate the field scheme, upstream token choices,
  constructed mask or creator intent. Also checked the two newly decrypted,
  source-designated 32-byte scalar slices against the prize in both public-key
  forms: **zero matches**. Arbitrary 32-byte slices are not scanned, and valid
  scalar form itself is not evidence of an intended Bitcoin key.
- Reproducer `research/audit-chain2-components.cjs`; completed manifest-bound
  checkpoint `research/chain2-components-S98.json` includes source/core/generator/
  prior-input/target hashes, exact WIF encoding, both KDF outcomes, independent
  crypto checks, component fingerprints and full reconstruction equality.
  Decrypted bytes and candidate-key inspections stay ignored under
  `.gsmg-private/chain2-components-S98/`. No component secret, WIF, candidate
  address or possible plaintext is published.
- Counts: **two Node AES decryptions**, **one independent CLI AES decryption**,
  **three CLI digest calls**, **one reconstructed-password match**, **two named
  scalar slices checked / zero prize matches**. This is target-specific coverage;
  it does not imply the WIF was tested on every other envelope. Original worker
  and inputs unchanged, checkpoint 128,000; canonical target list unchanged.
- Next: require independently supported binary-field/operand semantics or a
  complete authenticated result before continuing the unverified chain; do
  not repeat these completed decryptions or start block/key combination searches.
  The public intermediate relations now reproduce computationally, but no prize
  key or confirmed puzzle solution has been found.

## S99 — 2026-12-07: issue #56 readable-output claim, bounded necessary check

- Retrieved the [original issue #56](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/56)
  and all five comments via the GitHub connector at **2026-12-07 18:49 UTC**.
  Frozen source cache SHA-256:
  `84657551c69abbc8d301c44fe11107d5fa4ed8de9550d1afe3fd09f5e2260559`.
  The issue's current wording names exactly S55's **1,327-byte** binary output,
  SHA-256 `4f7a1e4efe4bf6c5581e32505c019657cb7b030e90232d33f011aca6a5e9c081`,
  then asserts several readable decoded lines and an unfunded-address narrative.
  Creation and last-update timestamps are recorded separately; exact current
  wording is not dated solely by creation. Comment reactions are not evidence.
- Bounded hypothesis: that exact hash-named output directly contains the three
  complete quoted lines. The script pins the bytes and verifies the phrases
  occur in the source before searching. **Zero of three** occurs literally or
  with ASCII case folding; the whole output also fails strict UTF-8 decoding.
  Python independently matches Node's input hash and all six search outcomes.
  This is a direct-inclusion exclusion, not proof against an unspecified
  downstream transformation. No additional transformation is sufficiently
  specified there to reproduce those asserted lines.
- Read all six source records for the needed Chain4 field semantics. The body's
  header mention describes the ordinary outer `Salted__` AES envelope; neither
  it nor the five comments defines Chain4's residual header/operand widths.
  This bounded source check does not establish that no schema exists elsewhere.
  A comment supplies a different token/key claim; it has not been tested here
  and is not adopted as a new recipe or a solved result.
- Reproducer: `research/audit-issue56-plaintext.cjs`; completed artifact:
  `research/issue56-plaintext-S99.json`. Source and raw binary remain ignored.
  Counts: **three phrases, six Node searches, six independent Python searches,
  six source records, zero AES decryptions and zero new passwords**. KDF: none
  in this experiment; input is S55's frozen, independently reproduced
  AES-256-CBC / EVP_BytesToKey MD5 result. Canonical ciphertext fingerprints
  remain recorded in the artifact; no target or worker input changed.
- No separate research batch was active before the check. Original dictionary
  checkpoint remains 128,000 / 1,538,994 attempts. No worker or sync started.
- Next: obtain an exact independently supported downstream transformation or
  binary header/operand definition before further chain interpretation. Do not
  treat narrative text, donation requirements or an unfunded-address story as
  cryptographic evidence. No prize key or confirmed puzzle solution found.

## S100 — 2026-12-07: exact published alternative audio-token XOR claim

- Tested one explicit [issue #56 comment recipe](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/56#issuecomment-5285528019),
  using the source frozen on **2026-12-07 18:49:03 UTC** in S99, cache SHA-256
  `84657551c69abbc8d301c44fe11107d5fa4ed8de9550d1afe3fd09f5e2260559`.
  Its numbered tokens replace S55's `yourlastcommand` with **HASHTHETEXT**.
  That audio text was independently observed in S79, giving a concrete source
  constraint for this single substitution; its use here and `secondanswer`
  remain community interpretations. This is an audit of the exact published
  claim, not an endorsement of its final-result label.
- Parsed all seven numbered tokens in order, hashed each UTF-8 token with
  SHA-256 and XORed the 32-byte digests. The repeated `matrixsumlist` cancels.
  **The supplied XOR value matches exactly**, independently derived by Python.
  Raw password SHA-256:
  `a7772dec233cfd8aecad045ef8b29b983392daa7b147ead48ff97f1c6e6750e2`.
  No raw password/key bytes are published in the research artifacts.
- Tested that one raw 32-byte password on the canonical **1,328-byte Cosmic
  ciphertext**, complete envelope SHA-256
  `b18950551a4dd0cb8a9378f0906ba18c03a15f0ee83eb98c6bc90165c5f79805`.
  AES-256-CBC, EVP_BytesToKey one iteration, separately MD5 and SHA256:
  **both fail strict PKCS#7**. Independent OpenSSL digest calls reproduce both
  key/IV pairs; independent CLI AES decryptions also reject both padding suffixes.
  No readable plaintext, padding hit or possible solution resulted.
- Reproducer `research/audit-alternative-token-S100.cjs`; completed
  manifest-bound checkpoint `research/alternative-token-S100.json` pins exact
  generator, tester, source, token-list, password and target hashes. A matching
  completed replay exits without decrypting again. Counts: **one distinct raw
  password, two Node AES attempts, two CLI AES attempts, five CLI digest calls,
  one independent Python XOR derivation; zero token or encoding variants**.
  Coverage is target-specific, not an addition to the 622-password all-target
  candidate union. No other source recipes were executed.
- No worker, sync or other research batch was active before this bounded test;
  no new background process was started. Original inputs remain unchanged,
  checkpoint 128,000 words / 1,538,994 attempts.
- Next: require an independently justified binary-field transformation or
  operand definition before continuing the reproduced chain. Do not repeat
  this raw XOR/target/digest combination, scan encodings, or interpret a correct
  reported XOR checksum as evidence of a decrypted gate. No confirmed puzzle
  solution or prize key has been found.

## S101 — 2026-12-07: the published 246/905 entropy boundary, with length controls

- Followed the binary-field source lead in [PR #68's original comment](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/pull/68#issuecomment-4321970110),
  retrieved **2026-12-07 20:56:36 UTC**. Source cache SHA-256
  `6020bce3f00fa0f1c46e0b830dceb5f00687641a57ebfdd4a8bbc8a380dcc9f3`.
  It calls the 246/905 partition of the 1,151-byte Chain4 artifact a structural
  anchor, citing a lower prefix entropy and a higher tail entropy. Its earlier
  source excerpt supplies no separate header/operand widths. No community
  script was executed; only this precisely stated numerical claim was tested.
- Pinned frozen S96 output SHA-256
  `e4269ed5fbb202a81e5e1aa6b5190fdd1ea126b2c8547ea7cdbdf45387ea135b`.
  The exact prescribed suffix **[246,1151)** has the claimed SHA-256
  `9f06936a48d393c858a6fdce281540946e8f5365d632ad756c280b400c9d632c`.
  Empirical Shannon byte entropies reproduce: **7.1501041** for 246 prefix
  bytes and **7.7899330** for 905 suffix bytes, difference **0.6398289 bits/byte**.
  Python independently verifies the suffix hash and both entropies within 1e-12.
- That comparison has a substantial sample-size confound: plug-in byte entropy
  is downward biased at small sample sizes. Under IID uniform bytes, exact
  binomial expectations are **7.1444260** at n=246 and **7.7811417** at n=905,
  already predicting a **0.6367157** gap without a structural boundary.
- Independently of the uniform-byte model, shuffled the actual 1,151 bytes
  **10,000** times, preserving every byte count and using the same fixed split.
  Seeded xorshift32 / rejection-sampled Fisher-Yates; no boundary optimization.
  Mean gap **0.6388947**, central 95% reference interval **[0.5311980,0.7524476]**.
  **4,900/10,000** shuffled gaps are at least as large as observed (smoothed
  fraction **0.490051**). The observed difference is ordinary under this
  conditional reference. This is not a global discovery p-value: the original
  selection history is unknown. It neither proves nor excludes other structure.
- Result: the checksum and numeric observation reproduce, but the cited entropy
  gap does **not** independently support an intended 246-byte header, a 905-byte
  semantic payload, or a key-operand acceptance gate. Do not convert this
  arithmetic partition into new key slices or password combinations.
- Reproducer `research/audit-chain4-entropy.cjs`; completed artifact
  `research/chain4-entropy-S101.json` pins source/input/generator hashes, reference
  model and seed. Counts: **one source-prescribed split, 10,000 byte permutations,
  zero passwords, zero AES decryptions**. KDF: none; read-only analysis of S96's
  already independently reproduced bytes. Canonical ciphertexts unchanged.
- Original dictionary worker remains stopped at 128,000 / 1,538,994 attempts;
  no tester/worker/sync batch was active at orientation and none was started.
  Raw binary and possible key-like material remain private.
- Next: require an exact independently supported binary format or downstream
  transformation; do not repeat this entropy control or search for a better
  boundary. No confirmed puzzle solution or prize key has been found.

## S102 — 2026-12-07/08: distinguish raw entropy from a BIP39 mnemonic checksum

- Followed [issue #123's exact block claim](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/123):
  “0/35 checksums” at offsets 207 and 31. Retrieved the issue, the
  [original BIP39 specification](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki),
  [English wordlist](https://github.com/bitcoin/bips/blob/master/bip-0039/english.txt)
  and [published Trezor vectors](https://github.com/trezor/python-mnemonic/blob/master/vectors.json)
  on **2026-12-07 22:02:40 UTC**; execution completed **2026-12-08 18:29:27 UTC**
  after the session resumed. Exact source/cache hashes are in the artifact;
  cached contents were read as data and no community script was executed.
- The specification distinguishes **256-bit raw entropy** from its checksum-
  bearing representation: append **8 SHA256 checksum bits**, then group the
  resulting **264 bits into 24 word indices**. Thus a raw 32-byte entropy block
  has no pre-existing BIP39 checksum to fail. A complete packed 24-word encoding
  requires 33 bytes. This dimensional fact is independent of puzzle framing.
- Implemented just entropy/mnemonic encoding and checked **all 24 published
  English known-answer vectors**, including exact mnemonic and entropy recovery.
  No PBKDF2 seed or wallet derivation was performed. Read the source-prescribed
  35 consecutive 32-byte blocks from S55 offset 207 and S96 offset 31:
  **all 70 entropy blocks encode and round-trip correctly**. Independent Python
  using an integer/bit-index implementation matches all 70 encodings through
  an aggregate fingerprint; no mnemonic words or raw entropy were published.
- Frozen parent input hashes:
  S55 `4f7a1e4efe4bf6c5581e32505c019657cb7b030e90232d33f011aca6a5e9c081`;
  S96 `e4269ed5fbb202a81e5e1aa6b5190fdd1ea126b2c8547ea7cdbdf45387ea135b`.
  Each prescribed suffix is exactly 35×32 bytes. This arithmetic does not prove
  either offset is an intended boundary. All arbitrary entropy can acquire a
  correct checksum by encoding; these successful round trips do not identify
  intended seeds, Bitcoin keys, plaintext or a solved layer.
- The issue does not specify the codec used for its checksum test or what
  “both orientations” means. Its precise 0/35 procedure is **not reproduced or
  falsified** here. The audit prevents adopting it as a rejection of standard
  raw entropy. No 33-byte reinterpretation, alternate boundary, orientation,
  seed passphrase, derivation path or prize-address search was added.
- Reproducer `research/audit-bip39-block-claim.cjs`; completed artifact
  `research/bip39-block-claim-S102.json` records source/generator/parent hashes,
  fixtures and counts. **Two specified offsets, 70 raw-entropy round trips,
  70 independent Python encodings, zero AES decryptions, zero seed/key
  derivations, zero addresses checked.** KDF: none; frozen binary input only.
- At orientation no duplicate worker, sync or research batch was active. The
  original dictionary checkpoint was unchanged at 128,000 / 1,538,994 attempts;
  its inputs were preserved. All possible key-like bytes remain local.
- Next: obtain a source-backed binary representation and downstream semantics;
  do not accept or reject blocks using generic BIP39 encodability or an
  unspecified checksum test. No confirmed solution or prize key found.

## S103 — 2026-12-08: corpus-bounded origin of the secondanswer label

- S22 established that the literal page suffix does not itself contain the
  label `secondanswer`. This run checks a different source and question: who
  actually uses that label in the full frozen public Telegram export?
  [Export source](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**, SHA-256
  `22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505`.
- Case-insensitive literal search for **secondanswer** and **second answer**
  across all **61,798** message text fields, flattening entity arrays without
  changing whitespace: **six matching records**, **zero attributed to
  user9815232**, the account used for creator-attributed records in this export.
  Independent Python scanning reproduces all six IDs in chronological order.
  Export account attribution is not cryptographic identity authentication.
- Earliest matching current text is solver record **#47765**, created
  **2025-08-23 13:16:10 UTC**, edited 13:17:37 UTC. It challenges the claimed
  recipe by comparing SHA256 of the concatenation to a quoted XOR value.
  Explicit reply **#47766 -> #47765** correctly distinguishes the two operations.
  Recomputed both: each matches its quoted value, and they differ. This resolves
  that local arithmetic dispute without validating the recipe or repeating AES.
- Traced the explicit earlier question edge **#47763 -> #47717**. The linked
  solver announcement #47717, created 06:57:54 UTC and edited 06:59:20 UTC,
  shares **jackdevs66/GSMG5_CDuality**. No creator instruction is supplied by
  these records. The adjacency of other responses is not treated as a reply
  edge or proof of their referent. The six matches are #47765, #62295, #65496,
  #65882, #68249 and #68261; metadata and text fingerprints are in the artifact.
- Scope: earliest **observed current text in this export**, not the historical
  first use. Edits, omitted/deleted messages, attachments, aliases, alternate
  spellings and external sources remain outside this literal search. Zero
  creator-attributed exact matches is not proof that the creator never referred
  to a second answer in another form. The community discussion does not fill
  the missing source-backed operand instruction.
- Reproducer `research/audit-secondanswer-provenance.cjs`; completed artifact
  `research/secondanswer-provenance-S103.json` pins corpus/generator/text hashes,
  exact searches, UTC creation/edit dates and explicit reply edges. Counts:
  **one 61,798-record corpus, two literal queries, six matched records, two
  digest-construction checks, zero new passwords and zero AES decryptions**.
  KDF/ciphertext: none newly applied; S55's prior XOR fingerprint matches the
  recomputed historical value. All target ciphertexts unchanged.
- At orientation no duplicate worker/sync/research batch was active; original
  worker log remains 128,000 / 1,538,994 attempts and inputs were preserved.
- Next: return to a new source-backed DBBI/FAED encoding constraint instead of
  repeating this provenance search, hashing interpretive labels or extending
  community block/key combinations. No confirmed solution or prize key found.

## S104 — 2026-12-08: does the noticed Bifid header identify its period?

- Returned to the source-backed DBBI/FAED relation instead of extending the
  unverified binary chain. S5 reproduces a Bifid output starting BTCSEED using
  the DBBI-derived square and whole-message period; it had not established
  whether the header distinguishes that period from shorter standard blocks.
  This run tests exactly that conditional identifiability question, without
  scoring English or creating new password candidates.
- Reused the [creator-hosted page snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved **2026-11-27**, pinned SHA-256
  `a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77`.
  Exact DBBI/FAED hashes and baseline S5 artifact hash are in the new artifact.
  Confirmed that deduplicating the complete DBBI followed by the J-omitted
  alphabet yields exactly the frozen S5 square; no alternative key was chosen.
- Fixed source start at zero and used standard Bifid per-block coordinate
  splitting, including a final short block at its actual length. Exhausted
  periods **1..570**, the complete set of distinct period lengths for this
  570-symbol input. A period above 570 is equivalent to the same one-block
  case, not an additional identifiable value.
- **Only period 570 preserves the full noticed BTCSEED header.** Counts of
  periods preserving its first 1 through 7 letters are respectively
  **219, 32, 16, 5, 3, 1, 1**. Thus even its first six letters already isolate
  the single-block case within this fixed-square, fixed-start model.
- Validated the hand-derived BA -> AF two-character fixture and its inverse,
  reproduced the complete S5 output fingerprint, and re-encoded all **570**
  decoded variants back to the exact original ciphertext. Independent Python
  evaluates all periods and confirms the sole header-preserving value.
  No full alternative decoded stream is saved or published; none is tested
  as a password. This is a model constraint, not a new solved plaintext.
- The result supports a precise conditional statement: **if** the prior
  source-derived square and noticed header are meaningful, this standard
  model requires whole-message fractionation. It does not independently
  establish those premises, intended Bifid, global statistical significance,
  an English continuation or a prize key. Joint square/offset selection lies
  outside this experiment and is not justified as a next search.
- Reproducer `research/audit-bifid-period-identifiability.cjs`; completed artifact
  `research/bifid-period-identifiability-S104.json` pins source/generator/baseline
  hashes, fixed model, all header matches and verification counts. **570 period
  models, 570 full re-encoding checks, 570 independent Python period checks,
  zero new passwords and zero AES decryptions.** KDF: none. Canonical target
  envelopes remain unchanged.
- No duplicate worker/sync/tester was active at orientation; original dictionary
  log remains 128,000 / 1,538,994 attempts. Inputs and private outputs preserved.
- Next: require a source-backed interpretation of the remaining whole-period
  output or another independent encoding constraint before generating candidates.
  Do not repeat this period audit or search other squares/offsets just to improve
  words. No confirmed puzzle solution found.

## S105 — 2026-12-08: exact source information behind the Bifid header

- Following S104's conditional whole-period constraint, asked how much of the
  noticed BTCSEED header is already imposed by the conspicuous source prefix
  FAE, rather than treating seven letters as seven independent observations.
  Fixed the existing S5 square, period 570 and source start zero; no candidate
  key, offset, period, output word or English score was searched.
- Reused the [verified creator-hosted page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved **2026-11-27**, source SHA-256
  `a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77`;
  FAED SHA-256
  `066191b4aafc114fbca7f0d168382f40129c4ff18490375b689741081d5ef3c2`.
- Algebraically translated the seven output letters into necessary and sufficient
  source conditions, all indices zero-based: **[0,1,2] = fae**, **[285,286,287]
  = aie**, and **positions 3 and 288 each in bdfhi** (the allowed source
  symbols occupying the square's first row). Thus eight source positions carry
  six exact-letter constraints and two row-membership constraints. All are
  satisfied by the frozen source.
- Independently varied each of those eight source positions over its nine-symbol
  alphabet (**72** checks), confirming exactly which changes preserve the
  header. This is a necessary-condition verification, not a search for new
  plaintext. No changed source or decoded stream is used as a password.
- Computed exact rational reference fractions under uniform permutations of the
  original FAED symbol multiset with square/period/header fixed. Unconditioned:
  **4.4116774e-7**. Conditioning on the original leading **fae**, subtracting
  those counts and fixing those three positions: **0.0003826674**. Three exact
  source letters and two row memberships remain. Python's independent Counter/
  Fraction calculation agrees exactly by rational cross-multiplication.
- These fractions describe specified conditional models; **neither is a global
  discovery p-value or an intended-decoding probability**. The square/header
  were noticed during earlier exploration. The calculation quantifies what is
  being counted and prevents presenting the known FAE prefix and all seven
  output letters as independent confirmations. It neither dismisses the
  observation nor authenticates a meaningful continuation or a prize key.
- Reproducer `research/audit-bifid-header-information.cjs`; completed artifact
  `research/bifid-header-information-S105.json` records source/generator hashes,
  all constraints, unreduced rational counts and independent verification.
  Counts: **seven header letters, eight dependent source positions, 72 direct
  perturbation checks, two exact reference models, zero new passwords and zero
  AES decryptions**. KDF: none; canonical ciphertexts remain unchanged.
- Original worker checkpoint remains 128,000 / 1,538,994 attempts; no duplicate
  tester/worker/sync was active at orientation and none was started. Worker
  inputs and private material remain preserved.
- Next: require an independently interpretable structure in the remaining
  whole-period output or an original decoding instruction. Do not repeat this
  header audit, mine alternative squares or count the FAE prefix twice.
  No confirmed puzzle solution has been found.

## S106 — 2026-12-08: known upstream quotes are not independent later-stage gates

- Followed the source behind the 905-byte interpretation audited in S101:
  [original issue #87](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/87),
  retrieved **2026-12-08 21:28:29 UTC**, source cache SHA-256
  `b2397d6ad0062eabda629e68521c9d6449bfb0fc310979f94ad818aa1a91f545`.
  Rather than inherit its solved-chain narrative, tested the provenance of two
  quoted anchors: “REINSERTING THE PRIME BASICS” and the invitation to take the
  private key because it has been earned.
- Both anchors already occur in S21's independently reproduced **1,539-letter
  upstream Architect text**, SHA-256
  `56c43a300e28b86bb43b8dcbae74c43c76bde90b3e1190620fb656f2c94b2241`.
  Uppercase ASCII-letter normalization, preserving order and removing punctuation/
  spaces, locates them at **1089** and **472** respectively. The latter anchor
  excludes the introductory word please; no synonyms or substitutions are used.
  Exact normalized-anchor fingerprints are recorded instead of publishing more
  possible plaintext.
- Neither anchor occurs directly under that normalization in S96's frozen
  **1,151-byte** output, SHA-256
  `e4269ed5fbb202a81e5e1aa6b5190fdd1ea126b2c8547ea7cdbdf45387ea135b`.
  Independent Python confirms all four stream-search results and offsets.
  Earlier upstream AES envelope fingerprint and verification lineage are pinned
  in the artifact; no completed AES layer was decrypted again.
- Conclusion: the issue's recognizable wording does not independently establish
  a newly decoded layer, because those anchors are already available upstream.
  Its label **L4 is not unambiguously defined**; this audit does not assume L4
  equals our Chain4, claim dishonesty, or exclude an unspecified future decoding
  that repeats the wording. The 905-byte claim still lacks a reproduced semantic
  transformation; its entropy argument was separately controlled in S101.
- Reproducer `research/audit-issue87-quote-provenance.cjs`; completed artifact
  `research/issue87-quote-provenance-S106.json` pins source/generator/input hashes,
  normalization and all offsets. **Two anchors, two input streams, four Node
  searches, four independent Python searches, zero AES decryptions and zero
  passwords.** KDF: none. No new binary slices, keys or outputs are generated.
- Original worker log remains 128,000 / 1,538,994 attempts; no duplicate worker,
  sync or research tester was active at orientation. Inputs and private material
  remain preserved.
- Next: require an exact downstream transformation and independently reproduced
  new output before using familiar quotes as a gate. Return to independently
  justified source/encoding constraints; do not repeat this quote audit or turn
  its anchors into password candidates. No confirmed solution found.

## S107 — 2026-12-08: exact prime-grammar reference, checkpointed incomplete

- S2's count-preserving controls found zero complete prime-grammar parses in
  10,000 shuffled DBBI strings. That is a finite simulation result, not an exact
  probability or a proof of intended encoding. Started a different bounded
  experiment: compute the exact fraction of multiset permutations admitting
  **any** complete parse under the frozen S2 grammar, without repeating shuffles.
- Reused the [original page snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved **2026-11-27**, SHA-256
  `a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77`;
  DBBI SHA-256
  `71fe46259e270c113529dfaded4b59c59a9dffd826a7202ab07fc498b6a2c5ca`.
  The model remains: one-based prime cells consume b or be; all other cells
  consume one letter; every source symbol must be consumed. No token/sign,
  source boundary, grid or plaintext interpretation is added.
- Derived a count-preserving reduction to three categories: **25 b, 18 e,
  48 other**. The grammar treats all seven other letters identically. Every
  collapsed category string has the same number of refinements with the
  original seven individual counts, so the category acceptance fraction equals
  the full nine-letter multiset fraction. Total collapsed strings exactly:
  **109668447404090348782869003607466102100**.
- Implemented a determinized nondeterministic parser: completed logical-cell
  states plus pending optional-e states. Memoized DP counts each source string
  once even if it has multiple parses; summing parse paths would overcount.
  Exhaustively compared all **3,280** category strings of lengths 0 through 7
  with a separately written recursive existential parser. Every result agrees.
  The actual source also yields exactly the known complete cell counts 83/84.
- Ran **two bounded slices of at most 250,000 new DP state visits each**.
  Reached the explicit state cap both times and saved **499,920 completed
  memo states**, preserving progress. **The final accepted count and fraction
  are not yet computed**; no estimate is substituted for that missing result.
  This is a controlled incomplete calculation, not an external-access blocker.
- Reproducer `research/audit-prime-grammar-exact-null.cjs`; public checkpoint
  `research/prime-grammar-exact-null-S107.json` binds generator/source/model hashes
  and records `complete: false`. Private resumable memo:
  `.gsmg-private/prime-grammar-S107-memo.json`, **13,112,568 bytes**, SHA-256
  `52a8e3a7f8c7af4b13e0fcd1371989db40a2b3f420d97b5186db5454d434fd4e`.
  No process remains running; the next slice loads completed states rather than
  starting over. Completed final checkpoints short-circuit future enumeration.
- Counts: **3,280 exhaustive short fixtures**, **499,920 completed saved DP
  states**, **zero passwords, zero AES decryptions**. KDF/ciphertexts: none
  applied or changed. No worker/sync/tester was active at orientation and none
  was started in the background. Dictionary log remains 128,000 / 1,538,994
  attempts, with original inputs preserved.
- Limit: the grammar was chosen after prior exploration. Even a final exact
  fixed-model reference will not be a global discovery p-value, creator-intent
  proof, decoded message or prize key.
- Next: resume only the same manifest with
  `node research/audit-prime-grammar-exact-null.cjs`, using another bounded slice
  and the saved memo. Monitor saved-state growth; do not duplicate enumeration
  or repeat S2 shuffles. No confirmed solution found.

## S107 continuation — 2026-12-09: resume unchanged exact-count manifest

- Resumed the existing calculation after verifying the saved memo SHA-256
  `52a8e3a7f8c7af4b13e0fcd1371989db40a2b3f420d97b5186db5454d434fd4e`.
  Public checkpoint and generator/model manifest remain unchanged in meaning:
  manifest SHA-256
  `25a595143085575793b900615c5831db33bcc3765f9a7ee1c5f9c83cf8a1559a`.
  No duplicate process was active before starting the first slice.
- Executed **two sequential bounded slices**, each capped at 250,000 new-state
  visits, loading prior completed states. Saved-state count increased from
  **499,920 to 749,859 to 999,788**: **499,868 additional completed states**.
  The complete accepted-language count remains pending; checkpoint correctly
  remains `complete: false`, with no probability or significance claim.
- New private memo: **27,561,806 bytes**, SHA-256
  `0eccc1cb124f02c478db132a64d592103338a022ff5bd644b98a62cd16078ddc`.
  The source, grammar, multiset counts, finite-state construction and existing
  3,280-fixture verification remain as documented in S107. This was continuation
  of one experiment, not a new hypothesis or a repeat shuffle batch. Both
  foreground processes exited; no enumeration remains running.
- Checkpoint completion timestamps are **2026-12-09 13:13:40/57 UTC**, after
  the scheduled session resumed. Raw source cache and all ciphertexts remain
  unchanged; zero AES decryptions, new passwords, keys or transactions.
  Original dictionary log remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: continue only this manifest with at most two comparable sequential
  slices per run while monitoring memo growth. Reassess the state representation
  before exceeding **100 MB** of saved memo; do not increase bounds blindly or
  start a parallel duplicate. The exact reference is unfinished and is not a
  puzzle solution. No user action is needed.

## S107 continuation — 2026-12-10: saved-state count reaches 1,499,663

- Verified the previous 27,561,806-byte memo against recorded SHA-256
  `0eccc1cb124f02c478db132a64d592103338a022ff5bd644b98a62cd16078ddc`.
  Read current handoff/research/status and original worker progress; no duplicate
  worker, sync or exact-count process was active. Resumed the unchanged S107
  source/model/generator manifest; no source refetch or repeated shuffle test.
- Two sequential bounded slices at the existing 250,000-new-visit cap each
  advanced completed saved states **999,788 -> 1,249,712 -> 1,499,663**,
  adding **499,875** completed states. Both reached the explicit cap and exited.
  The final accepted-string count and reference fraction remain **uncomputed**;
  the public checkpoint still correctly records `complete: false`.
- Updated private memo: **42,715,168 bytes**, SHA-256
  `e73d2f3175e6ebf64ab1af6f0e0a85674b823785d90aa6eb48323d415273bf1c`.
  Current state is saved rather than left running. The public checkpoint records
  the latest completion time **2026-12-10 18:30:37 UTC**, manifest and fixture
  verification; no exact probability or puzzle outcome is inferred from progress.
- **Zero new passwords, AES decryptions, keys or transactions**. Original worker
  checkpoint remains 128,000 / 1,538,994 attempts and its inputs are unchanged.
  Source and ciphertext fingerprints remain the frozen S107 values.
- Next: resume this same calculation for at most two bounded slices per run;
  reassess representation before the saved memo exceeds 100 MB. If state growth
  remains costly, use a justified equivalent representation or proven bound,
  preserving the completed memo. No duplicate batch or automatic budget increase.
  The mathematical reference remains unfinished; no confirmed solution found.

## S107 completion — 2026-12-11: exact prime-grammar count independently verified

- Verified the last saved memo SHA-256
  `e73d2f3175e6ebf64ab1af6f0e0a85674b823785d90aa6eb48323d415273bf1c`
  and resumed the same unchanged source/model/generator manifest. This final
  bounded slice completed with only **5,314 additional states**, reaching
  **1,504,977 total memoized states**. No second counting slice was necessary.
  Completion time: **2026-12-11 04:38:56 UTC**, after the scheduled session resumed.
- Exact number of collapsed multiset strings admitting at least one complete
  prime-slot parse: **1700591092742755895300**, out of
  **109668447404090348782869003607466102100**. Their exact ratio is approximately
  **1.550665786738701e-17**. The completed checkpoint records both integers,
  `complete: true`, and no blocker. A string with two parses is counted once;
  this is not a count of parse paths. Equal refinement multiplicity makes the
  ratio identical for the original nine-letter symbol counts.
- Added an independent **Python recurrence verifier** rather than trusting the
  accumulated cache. Using Python integer arithmetic, its own set transitions
  and a sieve-defined prime set, it checked the child recurrence of **every
  one of 1,499,663 saved states**, then independently completed the remaining
  **5,314** root-dependency states. Only after computing its result did it compare
  to Node's final count; both numerator and denominator match exactly.
  Verification completed **04:40:15 UTC**. Existing exhaustive short-fixture
  checks also remain valid. This verifies the dependency graph/count, not the
  historical selection of the puzzle model.
- Artifacts: completed `research/prime-grammar-exact-null-S107.json`, independent
  `research/prime-grammar-independent-S107.json`, verifier
  `research/verify-prime-grammar-exact-null.py`. The independent artifact binds
  the private input memo hash and completed Node artifact SHA-256
  `621d3b25feaaa628ed6c3f10b208391dcb962d997f54dde1c8385c74913ecb84`.
  The unchanged prior private memo is preserved; the verifier needs no secret
  plaintext or key material. Both foreground processes exited.
- Interpretation: this supplies a much tighter exact reference than S2's finite
  zero-in-10,000 shuffle result. Under the **fixed grammar and source-count
  shuffle model**, the observed prime-slot arrangement is very unusual. The
  model was selected after earlier research, so this is **not a global discovery
  p-value or proof of creator intent**. It does not choose between the 83/84-cell
  parses or validate signs, matrix dimensions, totals, plaintext or an AES key.
  Statistical structure and decoded meaning remain separate questions.
- Source remains the verified creator-hosted page retrieved 2026-11-27, with
  unchanged source/DBBI fingerprints recorded in the original S107 manifest.
  No current-source poll, dictionary restart, password generation or AES
  decryption occurred. No duplicate worker/sync/tester was active at orientation;
  original log remains 128,000 / 1,538,994 attempts with inputs preserved.
- Next: do not resume this completed enumeration or repeat S2 shuffles. Require
  an independent semantic constraint on the prime-coded values or remaining
  FAED encoding before new candidate generation. No plaintext, prize key or
  confirmed puzzle solution has been recovered by this calculation.

## S108 — 2026-12-11: printable decimal ASCII after prime-marker removal

- S107 establishes strong fixed-model structure in the prime grammar, but does
  not determine payload semantics. Tested one narrowly defined composition:
  L11's complete prime-token removal followed by **concatenated per-character
  decimal ASCII**, rather than L11's whole decimal integer -> byte codec.
  S35 only excluded this ASCII grammar on the unstripped raw runs; it did not
  cover this transformed payload. This is a conditional codec test, not a
  creator-prescribed deletion rule or a general interpretation search.
- Reused the [verified source page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved **2026-11-27**, SHA-256
  `a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77`.
  For each complete S2 parse, remove all 23 prime-position b/be tokens, retain
  every ordinary a-i symbol as digit 1..9 in original order. Exact resulting
  hashes match L11's existing 61/60-digit inputs; none was regenerated with a
  different parse, sign, symbol deletion, boundary or source edit.
- Dynamic programming counts every full tokenization as canonical decimal
  codes **32..126**, width 2 or 3, without leading zeroes. **Both payloads have
  zero complete parses**, with furthest reachable digit offset **28**. A
  separately written recursive Python suffix parser independently agrees for
  both. Two positive and two truncated/leading-zero negative fixtures pass.
- This rules out direct printable ASCII, including direct ASCII-only Base64/WIF
  text, under this exact prior transformation and codec. It does not exclude
  a prior cipher, control-code encoding, Unicode, a different source-backed
  representation or the whole-integer model already tested in L11. No partial
  output was interpreted as text, repaired, saved as a candidate or hashed into
  a password. No actual prize key was inspected.
- Reproducer `research/audit-stripped-decimal-ascii.cjs`; completed artifact
  `research/stripped-decimal-ascii-S108.json` pins source/generator/prior-input
  hashes and full scope. **Two whole payload grammar checks, two independent
  Python checks, zero new passwords, zero AES decryptions.** KDF: none;
  canonical ciphertext envelopes unchanged.
- No duplicate worker/sync/tester was active at orientation; original worker
  remains at 128,000 / 1,538,994 attempts and its inputs are preserved.
- Next: require a new source-backed encoding or semantic constraint before
  candidate generation. Do not repeat this composition, add offsets/control
  codes just to repair its failed prefix, or restart completed experiments.
  No confirmed puzzle solution found.

## S109 — 2026-12-11: reproduce and delimit the claimed control/carrier format

- While seeking a source-backed semantic rule, found a specific community
  claim in **Telegram record #69939**, authored by user1475840553 on
  **2026-08-26 04:42:10 UTC**. It describes a 4×24 control/carrier format and a
  lone z changing pair orientation, and calls it creator-confirmed. The author
  is not the creator-attributed account. Source is the [frozen public export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**, SHA-256
  `22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505`;
  exact record text hash is in the artifact. No community code was executed.
- Tested the claim against S5's existing frozen **570-character** Bifid output,
  SHA-256 `0c5d984f90e9baefc09f1d3888e62acbd101f9b0194887e2ae88fc6c9967745e`.
  Source page and FAED hashes match the original verified 2026-11-27 snapshot.
  The noticed header is seven characters and **Z occurs exactly once at
  original offset 97**, hence payload offset 90 after removing the header.
- With controls **BCDE** and carriers the frozen 25-character square excluding
  Z, the stated framing reproduces exactly: **45 carrier/control pairs** before
  the marker and **236 control/carrier pairs** afterward. Header + first segment
  + marker + second segment accounts for all 570 characters. This is a positive
  reproduction of the formatting observation, not an independently decrypted
  message, semantic control rule or seed.
- Derived why the switch appears: Bifid already forces original even positions
  into BCDE (S5/S24). Removing an odd-length header starts pairing at an original
  odd position; deleting the internal odd-position Z and changing pair direction
  restores original even/odd alignment afterward. Thus the role-switch pattern
  follows from the already known parity and chosen deletions, without a new
  instruction. The one Z is generated by the unique H/H pairing between the
  two original FAED halves at half-index 48; it is not an extra source symbol.
- Also checked the claimed state capacity against the actual nine-symbol input.
  Enumerating all **9×9 source-letter pairs** yields **81** unique original
  aligned Bifid pairs; excluding the Z-bearing pair leaves **80**, not 96 freely
  available combinations. The 4×24 Cartesian role container has 96 slots but is
  not the full reachable alphabet for original aligned pairs. All 236 post-marker
  pairs lie in the 80-state set. Four pre-marker pairs fall outside that set,
  as expected because those carrier/control pairs straddle original pair
  boundaries. The bound is not incorrectly imposed on that shifted segment.
- Independent Python confirms the unique marker position, 45/236 counts and
  81/80 reachable-state counts. No state-number mapping, base-96 integer, seed,
  password, wallet path or prize-key derivation was added.
- The record's purported confirming RX/1169 hint is not linked to an original
  record. Literal case-insensitive text search for word RX or 1169 across the
  full export matches **only #69939 itself**, zero creator-attributed records.
  This does not exclude encoded hints, attachments, missing records or aliases;
  it leaves that claimed authentication unsupported in the tested source scope.
  Other assertions of exhaustive negative searches in that message are not
  inherited as verified coverage.
- Reproducer `research/audit-bifid-product-format.cjs`; completed artifact
  `research/bifid-product-format-S109.json` pins corpus/record/source/output/
  generator hashes and exact scope. **81 source-pair cases, two segments, 281
  formatted pairs, zero new passwords, zero AES decryptions.** KDF: none;
  canonical ciphertexts unchanged. Raw decoded material remains private.
- Original dictionary checkpoint remains 128,000 / 1,538,994 attempts; no other
  worker/sync/tester was active at orientation and none was started in background.
- Next: require an independently sourced consumer or operation explaining the
  remaining information. Do not repeat this framing, treat induced parity as a
  decoded instruction, or turn the role labels into a base-96/password sweep.
  No confirmed puzzle solution found.

## S110 — 2026-12-11: delimit the RX / 1169 / CIPHERS positional claim

- Followed S109's missing provenance bridge rather than treating community
  record #69939 as a creator instruction. Its stated chain includes RX, 1169
  and CIPHERS. Source remains the [frozen Telegram export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28, with corpus and record hashes pinned in the artifact.
- Verified the last link directly: **CIPHERS occurs once, beginning at
  one-based character 1169** (zero-based offset 1168), in S21's established
  1,539-letter Architect output. It does not begin at zero-based offset 1169.
  This supplies a precise reproduced fact rather than dismissing the entire
  community claim because another link remains unsupported.
- Tested only the simplest direct locator reading in its paired, already
  reproduced 1,539-letter Beaufort ciphertext: case-insensitive literal **RX**
  occurs at one-based positions **68 and 1237**, not 1169. Independent Python
  confirms both occurrence lists and positions. This excludes that particular
  literal-locator interpretation; it does not assume the original hint had to
  be a literal substring or disprove an unprovided encoded interpretation.
- Input hashes: known ciphertext
  `6d66e0e0e2dfdb812d5ecee2be6f54c1f3b8c84b0d74580686cf2053d76a200e`;
  known plaintext
  `56c43a300e28b86bb43b8dcbae74c43c76bde90b3e1190620fb656f2c94b2241`.
  Their existing S21 CP1141/Beaufort lineage is reused; no solved layer was
  decrypted again and no transformed output was treated as a new password.
- One bounded [GitHub issue search](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues)
  on **2026-12-11**, query `repo:puzzlehunt/gsmgio-5btc-puzzle is:issue "RX"`,
  returns zero matching issues. Exact query, cache timestamp and hash are in
  the artifact. Search absence is limited to that service/query; comments,
  attachments, forks, alternate text and missing records remain outside it.
  The original creator-attributed RX record and its exact derivation are still
  required. S109's literal archive query is not repeated.
- Reproducer `research/audit-rx-position-claim.cjs`; completed artifact
  `research/rx-position-claim-S110.json` pins source/generator/input/search hashes
  and results. **Two fixed streams, two literal needles, one issue-search query,
  independent Python occurrence verification, zero passwords and zero AES
  decryptions.** KDF: none; canonical target ciphertexts unchanged.
- A correct upstream index does not by itself authenticate the claimed Bifid
  control/carrier format or explain an operation consuming its remaining data.
  No alphabet/base conversion sweep, RX alias, index adjustment or password
  guess was added to manufacture a missing bridge.
- Original worker remains at 128,000 / 1,538,994 attempts; no duplicate worker,
  sync or tester was active at orientation. Inputs and private bytes preserved.
- Next: require the original attributed hint and exact source-backed operation
  before treating this claim as a decoding instruction. Do not repeat literal
  location checks or interpret CIPHERS alone as a seed consumer. No confirmed
  puzzle solution found.

## S111 — 2026-12-11: reproduce a declared DBBI / VIC-text subtraction claim

- Tested the exact first two steps of **Telegram record #66722**, created
  **2026-07-13 17:43:39 UTC**, from the [frozen public export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved 2026-11-28. Record text SHA-256
  `c31ef6749d25c9f74fb6cd0eb309cf63de9c0e05d80136ae6e2e1cfa600fa703`.
  This is a solver-attributed explicit, finite recipe connecting two genuine
  91-character puzzle objects; it is not a creator instruction or new search.
- Reconstructed the historical VIC instruction from S21's frozen stage bytes
  using the S10 verified checkerboard, rather than trusting the post's text.
  Lowercase instruction SHA-256
  `2fbfbef7442558f17ecc866a0b89ed491c41abc042df4d41452835adff09e9d3`;
  raw DBBI SHA-256
  `71fe46259e270c113529dfaded4b59c59a9dffd826a7202ab07fc498b6a2c5ca`.
  Both lengths are exactly 91. The known upstream byte fingerprint is bound in
  the artifact; its completed AES decryption is not repeated.
- Subtract the instruction letters from raw DBBI, A=0 modulo 26, in source
  order. The resulting 91-letter hash matches the published value exactly:
  `f17857308a886531637b33c9ddb92952206c286519412278ba9f836ffc69336e`.
  The source's noticed six-letter phrase occurs once at **zero-based offset 21**.
  No plaintext/key status is assigned to a short noticed phrase; full derived
  text is kept private and no password is generated from it.
- Independently reproduce both declared bit rails: underflow bit from the same
  subtraction, and VIC codeword width (one-digit top-row letters 0, other letters
  1). Both full 91-bit hashes match the post. The only borrow run of at least
  seven ones is **length 7 at 21**; the unique longest VIC-width run is
  **length 9 at 21**. Python independently reproduces all three full hashes.
- Derived an important dependence: DBBI letter values range only **0..8**.
  Any subtraction output value **9..25** must have wrapped around, hence requires
  underflow. All six letters of the noticed phrase fall in that interval, so
  **six ones in its borrow rail are forced by the phrase itself**. Exhaustive
  checks of all **9×26 = 234** input-value pairs have zero exceptions. Those
  six bits cannot count as independent confirmation. The seventh bit and run
  alignment remain observations, not globally assessed statistical evidence;
  the VIC-width rail also depends on the same instruction text.
- The post's later 7x7/reversal/coordinate narrative is not executed. Its author
  explicitly acknowledges an interpretive reach in the final step. A reproduced
  arithmetic claim and a short word do not authenticate that conclusion or
  supply a prize key. No copied claims of creator endorsement are adopted.
- Reproducer `research/audit-dbbi-vic-subtraction.cjs`; completed artifact
  `research/dbbi-vic-subtraction-S111.json` records source/generator/input/output
  hashes, scope, full run descriptors and dependence proof. **One exact
  cross-stream model, two bit rails, 234 finite dependence cases, zero passwords
  and zero AES decryptions.** KDF: none; canonical target envelopes unchanged.
  Full arithmetic outputs remain ignored under `.gsmg-private/dbbi-vic-S111/`.
- Original worker checkpoint remains 128,000 / 1,538,994 attempts; no duplicate
  worker/sync/tester was active at orientation. Inputs and private bytes preserved.
- Next: require a separately supported semantic rule before continuing the
  narrative or generating candidates. Do not repeat the first two recipe steps,
  count forced underflow bits twice, or hash the phrase/final story as passwords.
  No confirmed puzzle solution found.

## S112 — 2026-12-11: residual local evidence after conditioning on the noticed word

- S111 reproduced a source-declared cross-stream construction but showed that
  six of its seven underflow bits are forced by the noticed six-letter target.
  This run asks a bounded follow-up: after that target is fixed at offset 21,
  how surprising is the **local run of exactly seven** at that same position?
  The sole-long-run property elsewhere is deliberately outside this statistic.
- Inputs and provenance are inherited by hash from S111's completed artifact
  and the [public export record #66722](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**. Reused its frozen arithmetic output hashes; no AES
  layer or completed recipe was run again. Original 91-character DBBI and VIC
  instruction hashes are pinned in the new artifact.
- Reference model: fix the six source positions producing the noticed target;
  uniformly permute the other **85** source symbols while preserving all nine
  remaining counts. The target already entails borrow bits 21..26 equal one.
  A maximal local seven-one run starting at 21 then requires only three other
  conditions: source value **>=2 at index20**, **<7 at index27**, and **>=4 at
  index28**, under the original A=0 alphabet. These impose the left boundary,
  seventh one and right boundary respectively.
- Exhausted all **9^3 = 729** ordered symbol triples with without-replacement
  multiset weights. Exact favorable weight **189,906**, total weight **592,620**:
  conditional fraction **0.3204515541**. Independent Python integer counting
  agrees exactly. The actual original string satisfies those three conditions.
  This roughly 32% reference is conditional on the selected target/start and
  is not a global discovery p-value or a probability for the full narrative.
- The second, VIC-width rail depends **only on fixed M91**, not on DBBI. Its
  longest-run location therefore remains 21 under every one of these conditional
  source permutations. It cannot count as a separately randomized corroborating
  event in this model. This does not claim the inputs are historically random,
  disprove intended meaning, or assess the untested global run-uniqueness event.
- Reproducer `research/audit-subtraction-rail-conditioning.cjs`; completed artifact
  `research/subtraction-rail-conditioning-S112.json` records prior/input/generator
  hashes, exact conditioning, counts and scope. **729 ordered triples, one local
  conditional statistic, zero new passwords and zero AES decryptions.** KDF:
  none; canonical ciphertexts unchanged and no new decoded output is published.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  checkpoint remains 128,000 / 1,538,994 attempts with inputs preserved.
- Next: require a source-backed semantic continuation. Do not repeat this local
  reference, multiply the target/forced bits/fixed VIC rail as independent
  evidence, or turn the short narrative into password candidates. No confirmed
  puzzle solution found.

## S113 — 2026-12-11: claimed seven-by-seven window and first-row dependence

- Continued the finite source-declared recipe at **step 3 only**, after S111/112
  separated its reproduced arithmetic from correlated evidence. Source is
  [export record #66722](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28, record hash pinned in the artifact. Its author specifies
  the first 98 existing Bifid letters, 49 digraphs, second-letter extraction,
  a seven-by-seven arrangement, and reversal of the first row. Its admitted
  final semantic deletion/coordinate step is not executed.
- The exact formatting and selected row reproduce. An initial comparison against
  our uppercase S5 representation failed; the published fingerprint instead
  matches **lowercase ASCII of the reversed row**, SHA-256
  `7782502c6a6ad8b6b33f3d517b0ee217a15fef516e4e4d0f2f921ffa66c33974`.
  Uppercase has fingerprint
  `8a2326722bfbf4e9fce8ee69dfb097830fc18f0bddb4ff7fce20cdb9c49eda58`.
  This is recorded as a casing distinction, not a failed arithmetic claim or
  a new password representation. Independent Python confirms the exact
  extraction, row length, source indices and lowercase hash.
- Derived the selected row's actual dependency: original output indices
  **1,3,5,7,9,11,13** only. The first three selected characters come from the
  already noticed seven-character header. Whole-period Bifid maps this selection
  to raw FAED positions **0..6 and 285..291**. Thus the row value uses only the
  first 14 decoded characters, not the remaining 84 characters of the window.
- The sole Z at original output offset 97 arises from raw input positions
  **48 and 333**, disjoint from those row dependencies. For each of those two
  input positions, replace its h with each of the other eight a-i symbols:
  **all 16 distinct valid single-symbol changes remove the sole Z while
  preserving the entire first 14 output letters and reversed-row fingerprint**.
  These are sensitivity checks, not candidate-generation or source repairs;
  no altered stream or row value is used as a password.
- Interpretation: a Z endpoint can select a 98-character window and its size
  can motivate a 7x7 view, but it does not supply a separate rule choosing the
  first row, reversal or final semantic deletion. Preserving the row after
  removing the marker does **not** disprove an intended window, and disjoint
  dependencies alone do **not** establish statistical independence. No global
  significance, decoded instruction or prize-key claim follows from this audit.
- Reproducer `research/audit-seven-row-bifid-window.cjs`; completed artifact
  `research/seven-row-bifid-window-S113.json` pins corpus/record/source/output/
  generator hashes, casing, indices and perturbation results. Source page was
  retrieved 2026-11-27; frozen S5 input fingerprints are checked before analysis.
  **One exact source window rule, 16 distinct source perturbations, independent
  Python extraction verification, zero passwords and zero AES decryptions**.
  Final verification reruns preserve the same finite input scope. KDF: none;
  canonical ciphertexts and original private output remain unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  log remains 128,000 / 1,538,994 attempts and its inputs are preserved.
- Next: require an independently justified operation using the remaining grid
  information, rather than deriving a final narrative from the selected row.
  Do not repeat this framing/dependency audit or hash the row/story as passwords.
  No confirmed puzzle solution found.

## S114 — 2026-12-11: dependency audit of a published single-byte-drop experiment

- A bounded public-source lookup for the missing hint found a new community
  research log: [discoveries.md, Discovery #30](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11** through the GitHub connector. Frozen content SHA-256
  `4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500`.
  No log code was executed or claimed prior coverage adopted. Its source-defined
  experiment varies the single deleted byte in the 1,169-byte mystery while
  holding the S96 key/mask fixed, and argues for uniqueness from padding plus a
  prefix marker. This run tests the dependencies in that inference, not new keys.
- Used S55's frozen output, slice [158,end), original mystery SHA-256
  `018e1dc4967accb53f51e267c0cb6be46e335cb209b1cd7aaf97d744d5728456`.
  Exactly each one-byte deletion is followed by the previously specified repeating
  mask, reset at output index zero. Removing the last byte reproduces S72/S96's
  envelope SHA-256
  `f0bd54d102d8d930fbbd0c5f8e4d7b7ffd64cab5d192a3751374d688c5115add`.
  This keeps the published family and ordering explicit; no new mask or offset.
- Reproduced **1,161 header-valid drops** among the 1,169 transformations.
  Grouped each by **salt + final two ciphertext blocks**. There are only
  **41 distinct padding-dependency signatures**, and one class contains all
  **1,121 deletions at positions 16..1136 inclusive**. Independent Python
  reconstruction confirms all class counts. This conclusion needs no AES call:
  final CBC plaintext is D_K(C_last) XOR C_previous; fixed password/salt gives
  fixed K, and the same final two blocks give the exact same padding decision.
- Separately, all **1,137 deletions at positions 32..1168** preserve the first
  32 envelope bytes: salt and first ciphertext block remain identical. With
  fixed EVP key/IV, their first plaintext block and its marker are therefore
  identical. **1,105 deletions at 32..1136 share both prefix and padding
  dependencies**, regardless of their changed intermediate ciphertext.
- The published joint-padding/marker reference does not get an extra independent
  marker probability for those late deletions after the known-marker key is
  fixed. Padding trials are also strongly correlated. Dependence does **not**
  itself invalidate n/256 as an unconditional random-output mean (linearity
  needs no independence); it does invalidate treating their distribution as
  independent trials or treating a fixed prefix as fresh evidence per drop.
  The source's claim about exactly one padding-valid drop remains **untested**
  here, so it is neither endorsed nor declared false.
- Reproducer `research/audit-chain4-drop-dependencies.cjs`; completed artifact
  `research/chain4-drop-dependencies-S114.json` binds source/generator/mystery/
  mask/baseline/S96 hashes and all counts. Private grouping metadata is saved
  at `.gsmg-private/drop-dependencies-S114/groups.json`. **1,169 source-defined
  byte transformations, independent Python grouping, zero new passwords and
  zero AES decryptions.** Fixed KDF is EVP_BytesToKey MD5 as in S96, not applied
  in this experiment. Canonical target envelopes remain unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  log remains 128,000 / 1,538,994 attempts, with inputs and private bytes preserved.
- Next: if reproducing the remaining numerical claim, test only one representative
  of each padding signature and reuse the verified S96 class. This requires at
  most 40 new class tests, not 1,161 duplicate decryptions. Do not expand the
  family or infer creator intent from uniqueness in a previously fitted family.
  No confirmed puzzle solution found.

## S115 — 2026-12-11: complete the deduplicated drop-family padding verification

- Completed the finite numerical claim identified in S114, from
  [Discovery #30 of the community research log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, cached content SHA-256
  `4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500`.
  Kept the same 1,169 deletion positions, mystery bytes, fixed mask, published
  raw password and MD5 EVP algorithm. No other mask, mode, position or key family.
- Reconstructed the existing 32-byte password from S53's E_C, S98's E_S and
  S55's first two E_B bytes. Verified SHA-256
  `eb68a2fb466b6c00a5b54ea30ca4f4965f272be67046613085ec08958e196f7b`.
  These are previously reproduced components, **zero new passwords**. Their raw
  values remain private. S114 binds the exact mystery/mask/input fingerprints.
- Tested one representative of each of the **40 previously untested padding
  dependency classes**, AES-256-CBC / EVP_BytesToKey MD5 / one iteration / strict
  PKCS#7. **All 40 reject padding**. Independent OpenSSL CBC checks reject the
  same 40 representatives; **27 separate CLI MD5 calls** derive and verify key/
  IV for the nine distinct salts. No positive-result plaintext or potential
  new key was generated or published.
- Reused the **41st class** from completed S96, checking its input/output hashes
  and existing independent verification rather than repeating it. This is
  drop-last, **index 1168**, known 1,151-byte output SHA-256
  `e4269ed5fbb202a81e5e1aa6b5190fdd1ea126b2c8547ea7cdbdf45387ea135b`.
  Its envelope hash is
  `f0bd54d102d8d930fbbd0c5f8e4d7b7ffd64cab5d192a3751374d688c5115add`.
- S114 proves equal salt/final-two-block dependencies give identical padding
  decisions. The **41 class results therefore cover all 1,161 header-valid
  variants**, with **exactly one padding-valid deletion, index 1168**. The
  source's numerical uniqueness claim reproduces. This does not remove the
  dependency caveats: a prefix marker is automatically preserved for 1,137 late
  deletions, and 1,121 variants share one padding decision. Uniqueness in this
  fitted family alone does not authenticate intended framing, mask/key origins
  or a solved layer. No new readable plaintext or prize key results.
- Reproducer `research/verify-chain4-drop-classes.cjs`; completed per-class
  resumable checkpoint `research/chain4-drop-classes-S115.json` binds generator,
  core tester, private group metadata, source, inputs and prior verification.
  Each class is checkpointed, completed replay exits without repeating AES.
  Counts: **40 new Node decryptions, 40 independent CLI decryptions, 27 CLI
  digest calls, one cached S96 class, zero new passwords and zero new
  padding-valid representatives**. Public canonical target list unchanged.
- At orientation no duplicate worker/sync/tester was active. Original dictionary
  checkpoint remains 128,000 / 1,538,994 attempts, inputs preserved. No process
  was left running in background and no transaction/message was sent.
- Next: do not repeat these 40 representatives or the 1,161 class members;
  retain the reproduced fact with its limited interpretation. Return to a new
  independently supported source/encoding constraint before candidate generation.
  No confirmed puzzle solution found.

## S116 — 2026-12-11: reproduce the I/O-filtered 256-symbol Bifid object

- Tested one explicit additional claim from the [community discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, content SHA-256
  `4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500`.
  It proposes deleting I/O from the full carrier half of the already reproduced
  Bifid result and connects the resulting sizes with the upstream 23/16/7 text.
  Tested the object and the identifiability of the size criterion, without
  inheriting that semantic interpretation or its alleged later search coverage.
- Pinned S5's complete 570-letter output and original source/FAED fingerprints.
  Use unambiguous parity: **zero-based odd positions** are the 285-letter
  carrier. The other 285-letter forced BCDE stream contains **zero I/O** and
  cannot be the claimed deletion input. No header, marker or offset was removed.
- Carrier counts are exactly **I=13, O=16**. Deleting those letters yields
  **256 symbols over 23 distinct letters**, SHA-256
  `1740b55ba5d224e86f61054bacd7caf90a8cf2c4418535c67d092903c4509f35`,
  exactly matching the published full fingerprint. Independent Python confirms
  both counts, length, alphabet size and complete filtered-object hash.
- Checked the ambiguity of **length alone**, using only frequency arithmetic
  over all 300 unordered pairs of the fixed 25-letter square: **seven** pairs
  remove exactly 29 symbols and therefore also leave 256 symbols over 23 letters:
  AP, DP, EG, GK, GU, IO and PR. No alternative filtered stream was produced or
  scored. This finite identifiability check is not a global statistical test.
- The specified I/O deletion also leaves only Base58-alphabet characters. That
  syntactic property follows because I and O are exactly the excluded uppercase
  letters in the standard Base58 alphabet. If an independently supported rule
  required Base58, that extra requirement would distinguish I/O from the other
  length-matching pairs; merely noticing syntax after selecting this filter
  does not supply such a rule. No Base58 integer/bytes, checksum or wallet key
  was generated in this experiment.
- A **256-character** object is not thereby a **256-bit** seed. A 16x16 reshape
  is a size identity, not evidence of sixteen encryptions. S93 already traces
  the 23/16/7 numbers to the screenplay antecedent; their appearance in the
  rewritten puzzle remains potentially relevant but does not independently
  authenticate this deletion/reshape/XOR interpretation.
- Reproducer `research/audit-bifid-io-filter.cjs`; completed artifact
  `research/bifid-io-filter-S116.json` records source/generator/input/output hashes,
  fixed parity, exact deletion, count-only alternatives and independent checks.
  The single reproduced object is ignored at
  `.gsmg-private/bifid-io-S116/filtered.txt`. **One specified filtered object,
  300 frequency-pair comparisons, zero passwords and zero AES decryptions**.
  KDF: none; original target ciphertexts unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  log remains 128,000 / 1,538,994 attempts and its inputs are preserved.
- Next: require an independently sourced I/O-deletion rule or consumer of this
  exact object before seed/key interpretation. Do not repeat the filter,
  select another pair for a nicer output, or launch a reshape/encoding sweep.
  No confirmed puzzle solution found.

## S117 — 2026-12-11: source-level meaning and information loss of the I/O filter

- S116 reproduces the 256-symbol object but leaves its consumer unspecified.
  Tested a precise representation question: what source information does this
  filter discard, even if the other Bifid control channel is supplied separately?
  Reused the same [community filter specification](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, and pinned S116/S5 input hashes. No new source poll,
  filter variant, ciphertext or password is introduced.
- Translate through the frozen square's coordinates. A removed carrier **I**
  corresponds to a raw first-half letter in **CD** paired with a second-half
  letter in **GI**; removed carrier **O** corresponds to **GI** paired with **AF**.
  These are column-coordinate conditions. The control's row-coordinate bits
  are not consulted by the deletion. All four control letters admit either I
  or O within the 81 valid original pair states.
- Consequently, even keeping the actual **285 control letters**, the noticed
  header, and all **29 original deletion positions** fixed, the hidden I/O
  choices alone permit **2^29 = 536,870,912** different valid raw source streams
  with the same filtered object. Each source-pair mapping is bijective over
  the nine-by-nine allowed input letters. This is a representational ambiguity,
  not a password search or a source-count-preserving null model.
- Computed a stronger exact count with deletion positions allowed to vary:
  fix the same full control channel, the first three carrier letters preserving
  the noticed header, the exact 256 filtered letters, and a total of 29 inserted
  symbols chosen only from I/O. Dynamic programming requires each expanded pair
  to be one of the 81 reachable states. Exact count:
  **26712045967327722367195472478181785600** compatible expansions, each mapping
  to one valid 570-symbol raw source. Independent Python agrees exactly.
- Scope matters: original individual raw-letter frequencies are **not** fixed
  in this model. No alternate source, stream, password or key was materialized.
  The count neither disproves intended use nor requires a puzzle to be invertible:
  a hash/projection/seed derivation may intentionally discard information. It
  shows why a reversible-encoding claim needs a rule accounting for the omitted
  positions and letters; a supplied one-way consumer could make that unnecessary.
- Reproducer `research/audit-io-filter-preimages.cjs`; completed artifact
  `research/io-filter-preimages-S117.json` pins source/prior/generator/decoded/
  filtered fingerprints, exact constraints and independent counts. **81 pair
  states, 5,220 reachable DP states, zero alternate inputs generated, zero
  passwords and zero AES decryptions**. KDF: none; all ciphertexts unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  checkpoint remains 128,000 / 1,538,994 attempts and its inputs are preserved.
- Next: require a source-backed consumer or explicit treatment of the discarded
  information before interpreting the object as a reversible encoding. Do not
  enumerate the counted preimages or infer a 256-bit seed from 256 characters.
  No confirmed puzzle solution found.

## S118 — 2026-12-11: one direct matrixsumlist consumer of the filtered object

- Tested a precise new composition rather than assuming the published 256-symbol
  object is already a key. The creator-hosted page supplies the actual
  **matrixsumlist** directive; independently decoded its original 104 binary
  symbols from the fingerprinted page before applying this conditional model.
  [Primary page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved **2026-11-27**, SHA-256
  `a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77`.
- Candidate consumer: the **one 16x16 shape** suggested by the published object's
  size, source-order fill, conventional **A=1..Z=26**, ordinary row/column sums,
  and **direct printable ASCII 32..126**. Shape, numeric mapping and output codec
  are explicit hypotheses, not creator-prescribed meanings. No other matrix
  shape, route, mapping, shift or modulus was searched.
- Input is S116's frozen filtered object, SHA-256
  `1740b55ba5d224e86f61054bacd7caf90a8cf2c4418535c67d092903c4509f35`,
  derived from the [community-specified filter](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md)
  retrieved 2026-12-11. This input is distinct from S34's original FAED margins;
  that old family was not repeated.
- Result: row sums range **134..237**, column sums **156..259**. **All 32**
  values exceed 127, so none is a direct printable ASCII code. Row and column
  totals independently equal the source numeric total **3,167**. Python's
  separate matrix/zip implementation reproduces every margin; a hand-derived
  four-by-four fixture also checks row/column indexing.
- Row/column permutations, rotation or transposition only permute/exchange these
  margins, so those rearrangements cannot rescue this exact codec. This is a
  necessary-condition exclusion of one model, not all matrixsumlist consumers,
  an intended-filter rejection or a randomness claim. No partial text, modular
  repair, raw/hash password list or key material was generated.
- Reproducer `research/audit-filtered-matrix-sums.cjs`; completed artifact
  `research/filtered-matrix-sums-S118.json` pins source/prior/generator/input hashes,
  model and aggregate results. **One shape, one numeric mapping, 32 margin values,
  independent Python verification, zero passwords and zero AES decryptions**.
  KDF: none; canonical target ciphertexts unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  log remains 128,000 / 1,538,994 attempts with inputs preserved. Updated stale
  Next-run prose to point to S115's completed drop verification and distinguish
  S96/S98 computational reproduction from authenticated puzzle meaning.
- Next: require a source-backed numeric/output rule before another consumer.
  Do not repeat this direct-ASCII composition or add modular arithmetic simply
  to turn failed margins into letters. No confirmed puzzle solution found.

## S119 — 2026-12-11: bounded primary-record search for a deletion instruction

- After S116-S118 distinguished a reproducible filtered object from an undefined
  consumer, investigated its specific evidence gap: whether the original
  creator-attributed records specify which characters/object to alter or clarify
  the known zeroing hint through explicit replies. This is a new source-scope
  check, not another ungrounded codec or a repeat of the raw-page token audit.
- Searched all **492** creator-attributed records in the [frozen public export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**, corpus SHA-256
  `22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505`.
  Exact case-insensitive word-boundary terms: delete, remove, erase, ignore,
  skip, discard, zeroed, zeroing, input, output. Flattened string/entity-array
  text without changing whitespace; no aliases or media decoding.
- Sole matching record is the already known **#8000**. Creation timestamp:
  **2021-12-26 20:18:32 UTC**; edited **2026-02-16 00:29:51 UTC**. Its current
  wording acknowledges primes and unspecified character zeroing but identifies
  no I/O, Bifid, Base58, source object or zero/deletion representation. Current
  wording must not be dated solely by creation. Exact text fingerprint is in
  the artifact; attribution is from the community export, not authenticated
  account ownership.
- Followed actual reply edges, rather than treating adjacent posts as answers:
  **10 direct replies**, **22 total explicit descendants**, **zero attributed
  to the creator**. Solver questions and character guesses in those branches
  therefore add no creator-attributed clarification. Record IDs, author IDs,
  creation/edit dates, parents and fingerprints are preserved in the artifact.
- Independent Python scanning and fixed-point reply traversal reproduce both
  the match ID and full 23-record root-plus-descendants set. Its initial embedded
  word-boundary escaping failed verification; corrected to explicit boundary
  classes before recording the final agreeing results. No failed verifier
  output is treated as a source finding.
- Conclusion: the source-backed I/O deletion/consumer remains a **specific
  unresolved evidence gap** within this scope. This does not establish that no
  instruction exists: differently worded or unlinked comments, attachments,
  deleted/missing posts and outside sources remain untested. It neither rejects
  the filtered object nor prohibits an intentionally lossy consumer.
- Reproducer `research/audit-zeroing-instruction-provenance.cjs`; completed
  artifact `research/zeroing-instruction-provenance-S119.json` pins corpus/
  generator/record hashes, terms, explicit graph and limits. **492 attributed
  records, ten literal terms, 22 explicit reply descendants, independent Python
  verification, zero passwords and zero AES decryptions**. KDF: none; target
  ciphertexts and private outputs unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  checkpoint remains 128,000 / 1,538,994 attempts with its inputs preserved.
- Next: do not repeat this literal/reply-tree search. A new experiment should
  supply a different primary record or a separately justified encoding rule;
  do not keep extending arbitrary consumers merely because an object has an
  attractive length. No confirmed puzzle solution found.

## S120 — 2026-12-13: earlier verbatim copies corroborate the zeroing hint wording

- A bounded public-source lookup supplied a specific earlier-copy lead in the
  [community canonical ledger](https://github.com/AppleLamps/combined-puzzle/blob/main/GSMG-CLEAN/16_CANONICAL_LEDGER_AND_WORKING_RULES_2026-11-10.md),
  retrieved/frozen **2026-12-13**, content SHA-256
  `cdeb76324724f5dc5babfd2bbdec744b384272337c4bbe2a25c82091cca1e97d`.
  Tested its named records directly, rather than inheriting its unconditional
  wording-safety conclusion or rerunning S119's literal/reply-tree search.
- Primary evidence remains the [frozen public Telegram export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved 2026-11-28, SHA-256
  `22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505`.
  Compared #8000 with **#29342** and **#30086**, which are outside S119's
  creator-only match set and explicit reply descendants.
- **#29342**, created **2024-11-11 01:48:24 UTC** (displayed November 10 in the
  export's local time), is forwarded under the original author's display name.
  Its entire body is byte-for-byte equal to #8000's current body. **#30086**,
  created **2024-11-15 01:19:15 UTC** (local November 14), pastes the same body
  after one explicit attribution/date line. Removing only that line yields
  exactly the same text. **Neither copy has edited fields** in the export.
- All three bodies share SHA-256
  `2573718ab9ce8dc1d2ca2939c3473faefd076559d1eef9ff5679d45efcc9f2d8`.
  Independent Python equality and UTF-8 hash checks agree. Both copy creation
  times predate #8000's **2026-02-16 00:29:51 UTC** edit stamp. The export also
  has a recent-reaction display timestamp equal to the original edit display
  timestamp; that coincidence does not establish the platform's edit mechanism.
- Updated interpretation: the late stamp alone is not evidence that this
  wording originated in 2026. The export contains concrete unedited 2024 copies
  of the full wording, strengthening temporal corroboration beyond S119's
  original-record metadata. This does **not** by itself prove the exact text
  in December 2021, creator account ownership, or independently archived 2024
  snapshots: all three records come from the same community export.
- The semantic gap remains unchanged. The reproduced hint still identifies no
  specific I/O deletion, source object, numeric-zero representation or consumer.
  Better provenance does not authorize an arbitrary filter or key derivation.
- Reproducer `research/audit-zeroing-earlier-quotes.cjs`; completed artifact
  `research/zeroing-earlier-quotes-S120.json` pins lead/corpus/generator/record
  hashes, UTC metadata, exact prefix removal and limits. **Three source records,
  two exact body comparisons, independent Python verification, zero passwords
  and zero AES decryptions.** KDF: none; all ciphertexts/private outputs unchanged.
- This scheduled session resumed on December 13; no background research process
  was left running. At orientation no duplicate worker/sync/tester was active;
  original dictionary log remains 128,000 / 1,538,994 attempts with inputs intact.
- Next: use the corroborated wording with its still unresolved operator semantics.
  Do not repeat these quote checks or use the late edit stamp as a blanket
  dismissal. A new experiment still needs a separately supported consumer or
  different primary instruction. No confirmed puzzle solution found.

## S121 — 2026-12-13: the R/A/B example is distinct from the door-date joke

- Followed another specific primary-record lead: creator-attributed **#6913**,
  separate from S48's tuple/date message. Source is the [frozen public export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**, SHA-256
  `22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505`.
  This checks a different record and reply graph rather than repeating S48's
  completed interpretation of the {1},{4},{21} tuple.
- #6913 explicitly maps **R=18, A=1, B=2**, followed by the alternative numbers
  **21** and **1812**. The three mappings match ordinary A1Z26; their **sum is
  21** and **decimal concatenation is 1812**. Both stated numerical forms
  reproduce exactly. The message does not supply a bit-count operator, source
  object, cipher mode or a selection rule between those forms. No extended
  word, byte count, operand or password is inferred.
- Preserved creation and edit metadata separately: the record was created on
  April 1, 2021 and has a later 2025 edit stamp. It has **no explicit reply
  parent**. The preceding solver message #6911 discusses ad hoc color/bit
  arithmetic; that is adjacent context, not proof of the creator's referent or
  a prescribed operator.
- The actual April-first reply chain is **#7529 -> #7528 -> #6884**. It does
  not reply to #6913. Separate solver questions **#7532 and #7535** explicitly
  reply to #6913 and ask whether it too is a joke. Its **ten explicit reply
  descendants contain zero creator-attributed clarification** in this export.
  Thus S48's message-specific response cannot automatically be transferred to
  the R/A/B record. Calendar date alone neither validates nor disqualifies it.
- Independent Python reproduces both arithmetic forms and the complete reply
  descendant set. Account identity remains community-export attribution; exact
  2021 wording is not independently dated here beyond creation/edit metadata.
  No verdict about an unprovided creator intention is manufactured.
- Reproducer `research/audit-rab-hint-context.cjs`; completed artifact
  `research/rab-hint-context-S121.json` pins corpus/generator/record hashes,
  UTC metadata, exact edges and limits. **Three explicit letter mappings, two
  arithmetic forms, ten reply descendants, independent Python verification,
  zero passwords and zero AES decryptions.** KDF: none; all ciphertexts and
  private outputs unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  log remains 128,000 / 1,538,994 attempts with inputs preserved.
- Next: retain the explicit alphabet-to-number example as source evidence, while
  requiring a source object and operator before further use. Do not invent bit
  lengths or extend letters/representations to fit a target, and do not repeat
  this context check. No confirmed puzzle solution found.

## S122 — 2026-12-14: a bounded red-channel test of the Infrared remark

- Investigated another actual creator-attributed record rather than generating
  more filtered-object consumers. **#6250** says Infrared, created **2021-03-05
  13:15:26 UTC**. The immediately preceding solver posts #6245/#6247/#6248 discuss
  color XOR/sums and red; #6251's inversion suggestion is from a solver, while
  creator-attributed #6252 follows with a no-hints remark. These are adjacent
  records with **no explicit reply links**, so the context motivates a conditional
  red-channel test but does not prescribe one or authenticate a cipher operator.
  Source: [frozen public export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**, corpus and record hashes in the artifact.
- Used the [original grid image](https://gsmg.io/img/follow_the_white_rabbit.png),
  retrieved **2026-11-27**, SHA-256
  `5e8d84b88f8f829428df5d2a8bf36c7268346f169b799ac7570b6223990d204f`.
  Its stored bands are RGBA. Recovered exact majority RGB for each original
  25x25 cell and confirmed all 196 labels against the existing verified grid.
  This preserves the established coarse source and does not redefine the
  fine rabbit overlay or silently substitute a different image.
- Tested **one channel**, all **eight red bit planes**, original down-first
  inward spiral, and the known black=1/white=0 polarity (complement red bits).
  No origins, thresholds, offsets, directions or other channels were searched.
  All planes together have only **three distinct masks**: plane 0, planes 1..5,
  and planes 6/7. This follows from the four sampled red levels **0,63,254,255**.
- Planes **6 and 7** reproduce exactly the already known 24-byte URL plus the
  existing four residual bits. All other tested planes fail the gsmg.io route
  prefix; none supplies a new route in this family. Independent Node traversal
  using a different direction/visited implementation matches Python's hashes
  for every 196-bit mask and decoded 24-byte output. No transformed URL was
  visited, repaired or turned into a password.
- This excludes a new direct route from these **coarse red planes only**. It
  neither establishes that the remark is an instruction nor excludes fine pixel
  overlays, another linked object, encoded references or actual infrared data
  in a different artifact. No physical infrared measurement is inferred from
  this ordinary digital-channel test. S25's fine residual is not recomputed.
- Reproducer `research/audit-infrared-red-planes.py`; completed artifact
  `research/infrared-red-planes-S122.json` pins image/corpus/generator/record
  fingerprints, Pillow version, sampling, parity, all plane hashes and scope.
  Raw masks/output hex stay ignored under `.gsmg-private/infrared-S122/`.
  **196 coarse cells, one channel, eight planes, independent Node verification,
  zero network route probes, zero passwords and zero AES decryptions**. KDF:
  none; canonical ciphertexts unchanged.
- The scheduled session resumed on December 14; computation completed
  **13:30:36 UTC**. No duplicate worker/sync/tester was active at orientation.
  Original dictionary log remains 128,000 / 1,538,994 attempts with inputs intact.
- Next: do not repeat these coarse red planes or probe their transformed routes.
  Another infrared interpretation needs an independently linked object/operator,
  rather than a channel/bit-plane sweep. No confirmed puzzle solution found.

## S123 — 2026-12-14: coordinate-label ambiguity in the final-word convention

- Tested a precise identifiability claim underlying the final convention in
  [Telegram record #66722](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**. That source uses the classical square's numeric
  coordinate of K in a semantic continuation and explicitly acknowledges a
  convention rather than a forced final step. S111/S113 reproduced preceding
  arithmetic/extraction; this run tests coordinate dependence without generating
  the final narrative or any password.
- Fixed the original FAED bytes, S5 whole-message Bifid algorithm and period.
  Relabel the square's five rows and five columns by the **same permutation**.
  This gives **5! = 120 distinct equivalent presentations**. Every one decodes
  to the exact same full 570-letter output, SHA-256
  `0c5d984f90e9baefc09f1d3888e62acbd101f9b0194887e2ae88fc6c9967745e`.
  No alternative plaintext or key candidate is being selected.
- Algebraic reason: relabelling both axes by the same bijection applies that
  bijection to every flattened coordinate entry. The coordinate-list split is
  unchanged, and the relabelled square lookup returns the original letter.
  Thus deciphered text is invariant even though numeric labels are different.
- K is at **(2,5)** in the canonical source-derived presentation. Across these
  equivalent presentations its coordinates take **20 distinct ordered pairs**,
  each **six times**. Both coordinates remain unequal. Independent Python
  reconstructs all 120 squares, confirms the same output fingerprint for all,
  and matches the full coordinate-pair multiplicities.
- Result: recognition of this plaintext alone cannot identify those numeric
  coordinates as a unique semantic instruction. This does **not** refute an
  independently specified canonical square construction, fixed labels or an
  intended coordinate convention; those extra rules could select the original
  pair legitimately. Nor does it alter S5's frequencies over permutations of
  eight seed letters: that is a different constrained family. No statistical
  independence or global-significance claim is made.
- Reproducer `research/audit-bifid-coordinate-symmetry.cjs`; completed artifact
  `research/bifid-coordinate-symmetry-S123.json` pins corpus/record/page/FAED/
  classical-square/output/generator fingerprints and exact scope. Primary page
  snapshot was retrieved 2026-11-27; no source refetch or completed AES gate.
  **120 equivalent presentations, 120 independent Python presentations, zero
  new plaintexts, zero passwords and zero AES decryptions**. KDF: none; all
  canonical ciphertexts and original private material remain unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  checkpoint remains 128,000 / 1,538,994 attempts with inputs preserved.
- Next: require independently specified canonical coordinates and the operation
  consuming them before using such a pair as text. Do not enumerate derived
  words or hash a final narrative as passwords. No confirmed solution found.

## S124 — 2026-12-14: literal before-i extraction from the raw source fields

- Tested a new bounded hypothesis from a verified primary cue, rather than
  extending an unlinked consumer of the filtered object. Creator-attributed
  record **#8446**, in the [frozen public export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved **2026-11-28**, has a previously reproduced decoded hint containing
  the in-front-of-your-eyes wording. Frozen 161-character hint SHA-256
  `d13afe77dd6969a438e2020cc3df22e0e7d589ae88196caa9162c9168e25a018`.
  Eyes -> literal i is an explicit **phonetic hypothesis**, not a creator-specified
  operator or proof of the target object.
- Fixed operation on each of the two unexplained raw a-i fields: for every i,
  retain its immediately preceding source symbol, in order, including repeated/
  overlapping markers. No field starts with i; no wrapping or boundary repair.
  Map a-i to 1..9 and use the already demonstrated whole-decimal-integer to
  minimal unsigned big-endian bytes. A known page clue checks the codec.
  [Primary page](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved **2026-11-27**, exact source/field hashes pinned in the artifact.
- DBBI has **five i markers**, yielding five symbols and **two bytes**; the
  output is valid UTF-8 but supplies no meaningful four-character text structure.
  FAED has **75 i markers**, yielding 75 symbols and **32 bytes**, SHA-256
  `3ec9b0999cd3fb7032e42d003b5ed21b0bbc82f15d1a2360e50df5b8c9f63006`;
  it is invalid strict UTF-8. Python independently matches every marker index,
  extracted-symbol fingerprint, decimal fingerprint and byte output fingerprint.
  Full extracted strings and bytes remain private.
- Because one exact output is 32 bytes, checked that **one direct scalar**
  against the known public prize address in compressed and uncompressed forms:
  **zero matches**. Valid scalar syntax or 32-byte width is not evidence of an
  intended Bitcoin key. No truncation, reversal, hash, WIF-as-password or key
  combination was tried. The previously validated key inspector's hash is
  recorded, and it publishes only counters, never key material or addresses.
- Reproducer `research/test-before-i-extraction.cjs`; completed artifact
  `research/before-i-extraction-S124.json` pins source/hint/generator/inspector/
  input/output hashes, exact extraction, indices and scope. **One wordplay rule,
  two source fields, two independent Python transformation checks, one raw
  scalar form, two address encodings checked / zero prize matches, zero new
  passwords and zero AES decryptions**. No PKCS#7 claim is made: padding was
  not tested in this direct extraction experiment. Canonical envelopes unchanged.
  Private artifacts are under `.gsmg-private/before-i-S124/`.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  checkpoint remains 128,000 / 1,538,994 attempts with inputs preserved.
- Next: do not repeat this exact extraction or repair it by changing marker,
  direction, offsets or codecs without a different source clue. Neither text
  nor the direct prize-key check confirms it. No puzzle solution found.

## S125 — 2026-12-14: zero-based prime-bit clearing as a separate route prediction

- Tested a distinct, explicit indexing hypothesis prompted by the creator-
  attributed first-or-zero remark (#4105) and prime/zeroing remark (#8000).
  Source: [frozen public export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**, corpus and exact hint hashes pinned in the artifact.
  S23 established the former's initial-piece context, not an indexing operator;
  neither message names this exact source/operation. The composition is conditional.
- Used the [original grid snapshot](https://gsmg.io/img/follow_the_white_rabbit.png),
  retrieved **2026-11-27**, SHA-256
  `5e8d84b88f8f829428df5d2a8bf36c7268346f169b799ac7570b6223990d204f`.
  Kept the established coarse cells, down-first spiral, color-to-bit mapping,
  source order, MSB byte framing and four residual bits. The original route is
  reproduced as a positive control before applying the new operation.
- Clear bits at prime **zero-based** indices 0..195. There are **44 selected
  indices**, **28 actual one-to-zero changes**. This is distinct from S74's
  already completed **one-based** prediction; that experiment was not rerun.
  DBBI's separate one-based logical-cell convention is not changed or merged.
- Result: **24 seven-bit printable ASCII bytes**, first byte code **66**, with
  residual **0000**; output SHA-256
  `cd9efc2bb4f448000da873f12152faccb33ba14b77034508b8859f364006d24a`.
  It fails the required gsmg.io route form. Seven-bit validity is expected when
  clearing bits in an ASCII source; it is not independent plaintext evidence.
  The marked cell's zero-based prime index **163 already contains zero**, so
  this operation does not change that marked bit. No URL probe or repair follows.
- Independent Python trial-division prime selection and byte conversion match
  every selected index, the full output hash and residual. This excludes only
  a second **direct route** under this exact model, not every possible encoding,
  a different source object or all meanings of either hint.
- Reproducer `research/test-zero-based-prime-grid.cjs`; completed artifact
  `research/zero-based-prime-grid-S125.json` records image/grid/corpus/hint/
  generator fingerprints and all scope. Raw output stays ignored under
  `.gsmg-private/zero-prime-grid-S125/`. **One indexing model, one route
  prediction, independent Python verification, zero network route probes,
  zero passwords and zero AES decryptions**. KDF: none; envelopes unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  checkpoint remains 128,000 / 1,538,994 attempts with inputs preserved.
- Next: do not repeat either indexed route prediction, turn malformed output
  into URL/hash/password probes, or mutate indices to chase a route. A new
  bit/character operation needs a separately supported object and rule.
  No confirmed puzzle solution found.

## S126 — 2026-12-14: necessary-condition test of a full-magic X2SH reading

- Returned to a different genuine unresolved source object: the literal
  **X 2 S H 4 Y 0 Q B 15** block authenticated in S16. Tested one small,
  falsifiable reading suggested by its nine fields plus trailing number:
  row-major **3x3 full magic square**, with **15 as the common total** of three
  rows, three columns and both diagonals. The source does not draw this layout
  or label the number as a total; this remains an explicit conditional hypothesis.
- Source: [creator-hosted upstream page](https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself),
  retrieved **2026-11-28**, HTML SHA-256
  `06fbd4461ab20d45c54a7053c7c0cfa256ba82a5ad4c73a47fac67f3f1cdf7d9`.
  Reused the independently OpenSSL-verified S16 plaintext, SHA-256
  `e2f9dd65604a3231f8b3301724e8d713a88fffc4b6c7c4aeeb20f58a582b593a`,
  and verified the exact token order in those bytes. No earlier gate decrypted.
- Layout rows are X/2/S, H/4/Y, 0/Q/B. A full 3x3 magic square over ordinary
  rational/real numbers must satisfy **total = 3×center**: the four center-line
  sums contain every outer cell once and the center four times; subtracting
  all three row sums leaves 3×center minus the proposed total. Here center=4,
  total=15, yielding **12−15 = −3**, so **no assignment of the six symbols can
  satisfy the full model**. The identity also holds over any characteristic-zero
  field; guessing a negative or complex riddle value cannot evade it.
- Independently built all eight equations in Python using exact Fraction row
  reduction. Coefficient rank **6**, augmented rank **7** confirms inconsistency.
  A hand-known 15-total magic-square fixture passes the same line conditions.
  Rotation/transposition keeps the center and total, so cannot fix the contradiction.
- Scope control: **rows and columns only** have coefficient/augmented ranks
  **5/5**, leaving **one free parameter**. That weaker model is not excluded.
  No H/Q/B/S assumption or new X/Y value is adopted, and no field order, center,
  total, modulus or riddle answer is changed to manufacture consistency.
- Reproducer `research/test-x2sh-magic-square.cjs`; completed artifact
  `research/x2sh-magic-square-S126.json` pins source/prior/raw/generator hashes,
  layout, exact symbolic combination, independent system and limits.
  **One conditional source layout, eight full-magic constraints, zero guessed
  symbol assignments, zero passwords and zero AES decryptions**. KDF: none;
  canonical ciphertexts and private material unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  log remains 128,000 / 1,538,994 attempts with inputs preserved.
- Next: do not repair or repeat the full-magic reading. Any further use of the
  block needs a source-backed layout/operator and justified operands; failure of
  this one model does not make the actual source block irrelevant. No confirmed
  puzzle solution found.

## S127 — 2026-12-14: the short Oen remark does not uniquely select reversal

- Checked the remaining short primary-record lead in the [frozen public export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**. Solver #3403 discusses Neo as an anagram of One;
  creator-attributed #3404 adds Oen, **without an explicit reply parent**.
  Solver #3405 explicitly replies with another anagram. Record authors, UTC
  creation/edit metadata and text hashes are pinned in the artifact.
- Tested whether that addition uniquely identifies a reversal operator. Across
  the six possible position permutations of each of the **two words actually
  present in the preceding sentence**, NEO -> OEN uses **[2,1,0]** (reversal),
  while ONE -> OEN uses **[0,2,1]** (last-two swap). Independent Python agrees.
  Thus choosing reversal requires first choosing the referent; no downstream
  source object is named by this exchange.
- This neither denies possible wordplay nor invalidates a reversal already
  verified by its own decoded structure elsewhere. It supplies no independent
  authority for reversing additional fields, trying names as passwords, or
  interpreting a solver's follow-up as a creator instruction.
- Reproducer `research/audit-oen-reference.cjs`; completed artifact
  `research/oen-reference-S127.json`. **Three source records, two reference
  choices, 12 elementary permutation relations, zero passwords and zero AES
  decryptions**. KDF: none; original source/ciphertexts/private outputs unchanged.
- No duplicate worker/sync/tester was active at orientation; original dictionary
  log remains 128,000 / 1,538,994 attempts with inputs preserved.
- Next: do not repeat this comparison or use the short remark alone to justify
  a reversal/permutation batch. Require an independently specified object and
  reference convention. No confirmed puzzle solution found.

## S128 — 2026-12-14: index-origin identifiability in the DBBI prime grammar

- Tested one precise indexing question left separate from S125's image-bit
  operation: can the established prime-marker grammar use **zero-based logical
  cells** on the unchanged DBBI source? The first-or-zero remark motivates
  checking the ambiguity, but supplies no explicit convention or target object.
- Sources: [original Salphaseion snapshot](https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32),
  retrieved **2026-11-27**, page/source hashes checked against S2; [creator-
  attributed #4105](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json)
  from the frozen export retrieved **2026-11-28**. Corpus/hint/prior/generator
  fingerprints and exact start conventions are recorded in the artifact.
- Start at raw offset zero and logical cell zero; prime logical indices must
  consume b or be, other cells one a-i symbol. **Zero complete parses**: the
  fourth raw symbol is **i**, at zero-based logical index **3**, which is prime
  and requires b/be. The preceding prime-2 b cannot take a following e, so no
  alternative branch avoids that failure. Only **four parser states** are
  needed to establish the obstruction.
- Independently implemented Python recursion confirms zero complete parses.
  Validated S2's **two cached one-based parses**, 83/84 cells, against the
  unchanged source and token grammar without rerunning their enumeration or
  random controls. Neither parse is preferred; no sign/value/grid meaning is
  inferred by this indexing test.
- This is a constraint **within the fixed grammar**, not proof of intended
  encoding or a universal one-based rule. Image-bit indices and DBBI logical
  cell indices are different namespaces. The marked image bit being prime under
  a zero-based convention does not justify silently changing this parser's
  origin or source start to make the objects agree.
- Reproducer `research/test-dbbi-index-origin.cjs`; completed artifact
  `research/dbbi-index-origin-S128.json`. **One new indexing model, four parser
  states, two cached lossless controls, independent Python verification, zero
  passwords and zero AES decryptions**. KDF: none; canonical envelopes unchanged.
- No duplicate worker/sync/tester was active at orientation. Original dictionary
  checkpoint remains 128,000 / 1,538,994 attempts with inputs preserved.
- Next: do not repeat this origin check or shift/delete source symbols to rescue
  it. A different layout/operator needs independent evidence. No confirmed
  puzzle solution found.

## S129 — 2026-12-14: stored transparency contains no varying image operand

- Closed a specific omission in S25/S122's RGB-only inventories: both source
  images are stored as RGBA, so their alpha channel must be checked directly
  before treating the visible palette as the whole pixel payload. This is a
  completeness check, not a creator-prescribed transparency instruction.
- Reused the hash-pinned [original grid](https://gsmg.io/img/follow_the_white_rabbit.png)
  and [poster](https://gsmg.io/puzzle), retrieved **2026-11-27**. Extracted every
  stored alpha sample with Pillow, without RGB conversion, averaging or
  compositing. An independent Node PNG decoder verifies chunk CRCs, inflates
  the image data and reverses scanline filters; five filter fixtures pass.
- **All 122,500 grid pixels and all 1,630,688 poster pixels have alpha 255.**
  Both decoders agree on complete alpha-stream hashes and histograms. Thus
  neither exact image has varying transparency to supply an additional bit
  stream, marked pixel or hidden alpha-channel drawing. Constant alpha does
  not supply a new key hypothesis.
- Reproducer `research/audit-image-alpha.py`; completed checkpoint
  `research/image-alpha-S129.json`. Two images, **1,753,188 alpha samples**,
  two independent decoders, zero passwords and zero AES decryptions; KDF none.
  RGB residual extraction, palette tests and PNG filter numerology were not
  repeated. This does not exclude other data or other files.
- Original dictionary checkpoint remains 128,000 / 1,538,994 attempts. Process
  inspection found no puzzle worker, sync or research batch running; unrelated
  application processes were preserved. No original worker/input changes.
- Next: do not enumerate alpha bit planes or transform constant alpha into
  passwords. A new image interpretation needs a separately evidenced operand.
  No confirmed puzzle solution found.

## S130 — 2026-12-14: the source-preserving Bifid suffix is a parity invariant

- Audited a new, precisely specified claim from Discovery #76 in the
  [community discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, content SHA-256
  `4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500`.
  It cuts the already reproduced Bifid plaintext immediately after its sole
  Z, at zero-based offset 98, and observes that encrypting the suffix yields
  original source spans [49,285) and [334,570). Exact fingerprints remain
  pinned to S5 and the original page retrieved **2026-11-27**.
- Reproduced that equality exactly. The suffix has **472 letters**; joining
  the seven-letter header to it instead has **479 letters** and re-encodes
  to **148 symbols outside A-I**, also matching the published calculation.
  These are verified computations, without adopting a downstream meaning.
- Derived the necessary control algebraically: for even message length n,
  cutting 2k plaintext letters removes 2k coordinates from each Bifid rail.
  Because this removes complete adjacent coordinate pairs, encryption of
  plaintext[2k:] equals ciphertext[k:n/2] + ciphertext[n/2+k:n]. Thus the
  original source alphabet is preserved automatically for **every even cut**.
- Checked all **285 nonempty even suffixes**, including the uncut control;
  all **284 proper cuts** have this property. Independent Python encryption
  agrees for every cut and for the joined control. No cut was scored for
  language, saved as a candidate, hashed into a password or used for AES.
- Therefore the claimed source-preserving inverse is true, but supplies no
  independent selection evidence for the cut after Z. This does not negate
  the unique Z or establish/disprove a cross-stage pointer. The odd-length
  header join changes coordinate pairing; its alphabet failure does not
  supply an independent cryptographic verdict on the proposed semantics.
- Reproducer `research/audit-bifid-cut-invariance.cjs`; completed artifact
  `research/bifid-cut-invariance-S130.json`. **285 cut identity checks, one
  joined control, independent Python agreement, zero passwords and zero AES
  decryptions**. KDF none; original ciphertexts and private data unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary log remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: do not repeat this census or enumerate its cuts as key candidates.
  Require independent evidence for a consumer before extending the boundary
  interpretation. No confirmed puzzle solution found.

## S131 — 2026-12-14: exact scope of the 479 prime-balance reference count

- Checked a separate explicit claim in Discovery #69 of the [community
  discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, content SHA-256
  `4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500`.
  Reused the original grid snapshot retrieved **2026-11-27**, validated its
  image/artifact hashes, and recovered its unchanged down-first spiral color
  order. S3's already known prime sums remain **blue 484, yellow 479**.
- Newly enumerated the claim's exact reference family: assign nine yellow
  positions among the fixed first 24 primes, with target sum fixed at 479.
  Of **1,307,504** assignments, **3,040** hit that sum; **2,523** also keep
  prime 5 blue. Independent Python dynamic programming, rather than another
  subset enumerator, reproduces both counts exactly.
- The corresponding fixed-target fraction is **0.232504%**; the joint
  fixed-target/five-blue fraction is **0.192963%**. If five-blue is conditioned
  upon instead, the denominator is **817,190**, giving **0.308741%**. These
  are distinct questions, not interchangeable probabilities.
- Also verified all blue-only removals that balance the original sums:
  **{5} and {2,3}**. No larger prime can enter a positive subset totaling five.
  Therefore prime 5 is unique only under an additional single-prime rule;
  balance alone does not choose between 23 and 22 remaining colored markers.
- This reproduces the published arithmetic, without authenticating the
  weighting, removal rule or key instruction. The actual color sequence is
  already determined by the URL's ASCII parity, not randomly assigned labels.
  Historical choice of prime weighting, target offset and semantic boundary
  lies outside this reference family. No global significance or solution
  probability follows, and the fractions must not be multiplied with other
  post-selected observations.
- Reproducer `research/audit-prime-balance-reference.cjs`; completed artifact
  `research/prime-balance-reference-S131.json`. **1,307,504 reference
  assignments, two independent DP counts, zero passwords and zero AES
  decryptions**; KDF none. No alternative streams, key material or source
  mutations were produced; canonical ciphertexts remain unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary log remains 128,000 / 1,538,994 attempts with inputs preserved.
- Next: do not repeat this census or scan nearby sums. Require independent
  evidence for the prime-weighting/removal rule or a consumer before deriving
  candidates. No confirmed puzzle solution found.

## S132 — 2026-12-14: extend the Bifid header census without repeating S5

- Checked the expanded-square claims in Discoveries #70/#73 of the
  [community discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, content SHA-256
  `4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500`.
  These concern all permutations of A-I in the first nine square positions,
  followed by K-Z, using the same whole-message Bifid direction/period.
- S5 already tested 40,320 orders with A fixed at position nine. Skipped that
  entire family before decoding. Tested only the **322,560 remaining orders**,
  with the original source/page and FAED fingerprints validated against S5.
  Only the seven-letter header is checked unless a key passes it.
- Found **four new BTCSEED keys**. Together with S5's cached four, the disjoint
  union independently confirms the published **eight-of-362,880** header count.
  Python independently checks precisely the new family and agrees on all four
  keys and diagnostics. No direction, period, alphabet-completion or offset
  variants were added.
- For only the four newly passing keys, computed the full carrier and checked
  the source's two specified diagnostics. Their I/O-filtered lengths are
  **248, 255, 256 and 261**; only the prefix **ECGAHBDIF** gives 256. None
  matches the published ten-letter reversed carrier endpoint. The canonical
  S5 cached output does match that endpoint, without any I/O filtering.
- The three noncanonical old passing keys are not re-enumerated here. Thus
  this run confirms the total header count, the newly tested diagnostics and
  the canonical endpoint, **not global endpoint uniqueness among all eight**.
  No derived endpoint text is used as a hash instruction, password or key.
  These were noticed criteria, not new globally corrected significance tests.
- Reproducer `research/audit-expanded-bifid-header.cjs`; completed artifact
  `research/expanded-bifid-header-S132.json`. **322,560 new header models,
  four full decodes, one cached output read, independent Python agreement,
  zero passwords and zero AES decryptions**. KDF none; canonical ciphertexts
  unchanged and derived output strings unpublished.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: do not repeat either enumerated square family. A consumer or explicit
  source-backed operator is still needed before extending the endpoint reading.
  If the three old keys need further auditing, obtain them from explicit header
  constraints rather than repeating the 8! search. No confirmed solution found.

## S133 — 2026-12-14: solve the old Bifid header keys without another census

- Completed S132's explicitly remaining scope for Discoveries #70/#73 in the
  [community discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, content hash pinned through S132. Reused the
  original source snapshot retrieved **2026-11-27** and validated the page,
  FAED, S5 artifact, canonical decoded output and S132 artifact fingerprints.
- Derived the seven exact coordinate equations for the BTCSEED header from
  original FAED pairs F/A, A/I, E/E and D/D. In the old S5 family A occupies
  zero-based square position 8. The equations force **F=3, B=1, I=2, C=5**;
  D/E occupy **0/6** in either order, and G/H occupy **4/7** in either order.
  Therefore only **four algebraic completions** remain, without enumerating
  the 40,320 old square orders again.
- Independent Python builds allowed relations for each header equation,
  joins them under distinct-position constraints, and fills only the two
  unbound positions. It obtains the same four keys. Three noncanonical old
  passing keys are newly decoded; the canonical output is read from cache.
  All four satisfy the exact seven-letter header.
- Combining these diagnostics with S132's four cached new passing keys
  verifies the published conditional claims completely: among **eight**
  header keys, only **DBIFHCEGA** matches the specified ten-letter reversed
  carrier endpoint. Exactly **two** keys, DBIFHCEGA and ECGAHBDIF, leave
  256 carrier letters after I/O deletion. The old four retained lengths are
  **261, 256, 255, 248** in the artifact's key order.
- This confirms a finite uniqueness criterion, not a new instruction,
  global probability, independent evidence from overlapping letters, or
  authenticated intended decoding. The endpoint and deletion criteria were
  already noticed before testing. No endpoint text is published here or
  treated as a password/hash command, and no consumer is established.
- Reproducer `research/solve-cached-bifid-header-constraints.cjs`; completed
  artifact `research/cached-bifid-header-constraints-S133.json`. **Seven
  coordinate equations, four algebraic completions, three new full Bifid
  decodes, one cached canonical output and four cached S132 diagnostics**;
  zero passwords/AES decryptions, KDF none. Canonical ciphertexts unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: this eight-key diagnostic is complete. Do not repeat either key census
  or endpoint test. Require independent evidence for an instruction and its
  consumer before further candidate derivation. No confirmed solution found.

## S134 — 2026-12-14: exact joint marker reference with overlap counted once

- Independently checked another precisely specified claim in Discovery #73
  of the [community discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, content SHA-256
  `4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500`:
  the fixed-bag joint BTCSEED/KMODEST diagnostic, reported approximately
  1.1298e-12. This is the specified seven-letter endpoint criterion, not the
  ten-letter uniqueness criterion from S132/S133. No new marker was selected.
- Validated original page/FAED and cached decoded fingerprints against S5,
  plus S105's header artifact. The source snapshot was retrieved **2026-11-27**.
  Translate the header and reversed first-seven carrier letters to necessary
  and sufficient raw-source coordinate domains, intersecting all requirements
  at shared positions before counting.
- The nominal **14 decoded marker letters share three positions**, leaving
  **11 distinct decoded positions**. Their complete constraints involve
  **14 raw source positions**. This explicitly accounts for overlapping
  marker evidence instead of treating the two readings as independent.
- Counted favorable ordered draws from the actual FAED multiset exactly:
  singleton requirements consume their letter counts; remaining domains are
  disjoint coordinate-column classes. Falling factorials give numerator
  **367586647994740706703360000** over denominator
  **325356359767702371910076713910664192000**. An independent Python weighted
  recursion, using **88 memoized states**, agrees on both integers.
- The joint fixed-model fraction is **1.1297970270419482e-12**, reproducing
  the published approximation. Relative to S105's cached header event, the
  conditional fraction is **2.5609239224349926e-6**. These are uniform-multiset
  reference fractions at a fixed square, period, source offset, words and
  positions. Prior choice of those criteria is outside the model; this is
  neither a global discovery probability nor proof of an intended instruction.
- Reproducer `research/audit-bifid-marker-overlap.cjs`; completed artifact
  `research/bifid-marker-overlap-S134.json` records all 14 source domains,
  source frequencies, exact fraction and fingerprints. **One specified joint
  model, two independent exact counting methods, zero passwords and zero AES
  decryptions**. KDF none; canonical ciphertexts unchanged. No alternative
  marker, candidate, endpoint hash or key material was generated.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: do not repeat this diagnostic or multiply separate marker fractions.
  Require independent evidence for an instruction/consumer before extending
  the endpoint interpretation. No confirmed solution found.

## S135 — 2026-12-14: a specified sole-Z location versus noticing one anywhere

- Checked Discovery #76's unconditional specified-pair diagnostic in the
  [community discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, content SHA-256
  `4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500`.
  Original page/FAED fingerprints match S5; snapshot retrieved **2026-11-27**.
  The separate published header-conditioned value is outside this test.
- The source contains **58 H symbols**. In the canonical square H is the
  only A-I symbol in column 4, while all source rows are 0 or 1. Therefore
  decoded Z occurs exactly when a half-aligned source pair is H/H; forced
  even decoded positions cannot be Z. The sole actual pair is source
  **48/333**, producing decoded offset **97**, as already established.
- For one specified pair to be H/H with no other H/H pairs, place the
  remaining 56 H symbols in distinct pairs among the remaining 284:
  **C(284,56) × 2^56 / C(570,58)**. This gives
  **0.0005020563981818517**, reproducing the published approximation.
  An independent Python pair-by-pair polynomial recurrence agrees on the
  exact numerator and denominator. Exhaustive enumeration also validates
  **27 small models / 17,292 H-placement arrangements**.
- A different question, exactly one Z **anywhere**, is the disjoint union
  over **285 possible pairs**. Its exact reference fraction is therefore
  **0.14308607348182772**, or **14.3086%**. The smaller specified-location
  fraction cannot stand in for the chance of merely noticing a sole marker.
  A separately pre-specified exact location would be a different event.
- This is a local reference distinction under a fixed square/source multiset,
  not a global correction over historically selected keys, transformations,
  cuts or semantic pointers. It does not settle the boundary interpretation
  or authorize deletion, and overlapping marker diagnostics remain dependent.
- Reproducer `research/audit-sole-z-reference.cjs`; completed artifact
  `research/sole-z-reference-S135.json` records exact integers and source
  fingerprints. **Two reference questions, one independent recurrence,
  27 exhaustive toy models, zero passwords and zero AES decryptions**;
  KDF none. Canonical ciphertexts unchanged; no candidate or key generated.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: retain the distinction between specified and noticed location; do not
  repeat this count or multiply it by overlapping marker fractions. Require
  independent evidence for a boundary consumer. No confirmed solution found.

## S136 — 2026-12-14: resolve and verify the explicit marker-conditioned Z model

- Retrieved and inspected the actual [public bridge method](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/experiments/071-endpoint-instructions-2026-10-14/bridge_probe.py),
  **2026-12-15 UTC / December 14 local time**, specifically its conditioning
  definition and fraction at lines 118-140. Stored a private source snapshot
  with content/cache hashes. Community code was read as data and never run;
  unrelated community AES/key-search claims were not adopted or repeated.
- The published phrase ten header pairs means **joint BTCSEED and the
  ten-letter reversed carrier endpoint**, not BTCSEED alone. Derived the
  corresponding 20 raw-source coordinate domains independently from the
  canonical square. All **1,024 allowed assignments** consume exactly
  **two H symbols**, in separate pairs, with **no H/H** in the first ten pairs.
  Original source/page fingerprints match S5; S135's completed artifact is
  bound by hash rather than rerunning its unconditional calculation.
- Every allowed assignment therefore leaves **56 H among 550 slots / 275
  pairs**. Even though assignments have unequal full-letter multiset weights,
  their residual H-position distribution is the same uniform subset model.
  Mixing them preserves that distribution; no equal-assignment assumption
  or independence between the marker readings is needed.
- For specified original pair 48 to be the sole H/H, the exact fraction is
  **C(274,54) × 2^54 / C(550,56) = 0.0005615372022080218**, reproducing the
  reported 0.00056154. Independent Python polynomial recurrence agrees on
  exact numerator and denominator. Exactly one H/H anywhere in the remaining
  275 pairs instead has fraction **0.154422730607206**, or **15.4423%**.
- This clarifies and reproduces the community's specified conditional model.
  BTCSEED-only conditioning is a different, unevaluated question. These remain
  local multiset references for already noticed words, positions and square;
  no global significance, creator intent, deletion instruction or independent
  product of marker probabilities follows.
- Reproducer `research/audit-conditioned-sole-z.cjs`; completed artifact
  `research/conditioned-sole-z-S136.json` records all domains, exact integers,
  source hashes and conditioning semantics. **One conditioning model, 1,024
  assignments, two reference questions, independent recurrence, zero passwords
  and zero AES decryptions**; KDF none, canonical ciphertexts unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: the unconditional and explicit marker-conditioned Z diagnostics are
  complete. Do not pursue further probability refinements or use these markers
  as key/deletion instructions without independent evidence for a consumer.
  No confirmed solution found.

## S137 — 2026-12-14: binary-hint image independently matches the frozen export

- Investigated a source-verification gap rather than extending the completed
  marker statistics: S23 decoded Telegram record #8446, but had not transcribed
  the [archived hint screenshot](https://github.com/Naddiseo/gsmgio-5btc-puzzle/blob/master/hints/2023-02-23.png)
  directly from pixels. Retrieved **2026-12-15 UTC / December 14 local time**.
  The 551x760 PNG has **155,098 bytes**, SHA-256
  `5dddf73995c45497facb034e3d38d2bbbe3642603b15fce22e118d34209c0197`.
  Its independently computed Git blob SHA-1 matches the repository directory
  metadata: `1c7da1221bbe5fce0e4e35143caa7c0ecc2f0280`.
- Inspected the image, then segmented the fixed message rectangle by occupied
  rows and digit columns. At each of **three fixed intensity thresholds**,
  **33 rows** contain 40 digits each except the final eight-digit row. Classified
  every glyph independently by width and by enclosed background hole (0 has
  a hole; 1 does not). Both classifiers agree on **all 1,288 digits** at all
  three thresholds, without consulting the exported text or decoded language
  during classification. No OCR package or community script was executed.
- The resulting **161 bytes** have SHA-256
  `ca3d8ab58d893c9a3b955adbdb4f6bf812dd86941401f2d583729e1c1e16c5f5`.
  All end in binary 110. They match every byte in the independently frozen
  export's #8446 token sequence, retrieved **2026-11-28**. Reversing token order
  and each byte's bits reproduces the cached whole-bitstream decode, SHA-256
  `d13afe77dd6969a438e2020cc3df22e0e7d589ae88196caa9162c9168e25a018`.
- Thus the image copy corroborates the exact exported binary payload and its
  established decode. It adds no missing text, separate field boundaries or
  new operation. Both image and export are secondary copies; the filename,
  visible date and sender label do not independently authenticate creator
  identity or original posting time.
- Reproducer `research/audit-binary-hint-image.py`; completed artifact
  `research/binary-hint-image-S137.json` records image/blob/export/generator
  hashes, all threshold diagnostics and comparison results. **One archived
  image, three threshold passes, two glyph classifiers, 161 byte comparisons,
  zero passwords and zero AES decryptions**; KDF none. Original ciphertexts
  unchanged; image and raw intermediates stay private.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: do not repeat the transcription or derive another password family from
  this already decoded hint. Seek a new independently specified consumer or
  source operand. No confirmed solution found.

## S138 — 2026-12-14: verify the Genesis literal before adopting its rectangle

- Audited a new source operand from Discoveries #46/#65 in the [community
  discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, content hash retained. Retrieved the [Phase-2
  notebook](https://github.com/Naddiseo/gsmgio-5btc-puzzle/blob/master/phase2.ipynb)
  **2026-12-15 UTC / December 14 local time**; parsed cell source as data only.
  No notebook code or reported candidate-search script was executed.
- All long 0x literal copies in the relevant notebook cells are identical.
  Hex decoding gives **69 bytes**; reversing byte order produces the familiar
  Genesis headline, SHA-256
  `a6d72baa3db900b03e70df880e503e9164013b4d9a470853edc115776323a098`.
  Independent Python fixed-width little-endian integer conversion agrees on
  every byte and round-trips to the original integer.
- Its exact proposed 23-column rows are:

  ```text
  The Times 03/Jan/2009 C
  hancellor on brink of s
  econd bailout for banks
  ```

  These reproduce Discovery #46's rectangle. The notebook literal has
  **Chancellor**, bytes **43 68** at that word's start, not **CHancellor** as
  mentioned in Discovery #65. That difference is recorded, not repaired or
  used to create spelling/hash variants. This does not audit #65's actual
  experiment files or establish what its other fixtures contained.
- The pinned [primary Phase-2 page](https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself),
  retrieved **2026-11-28**, verifies the clue referring to raw data after 4
  on row 1616. It does **not** contain the hex literal itself. The notebook's
  linked historical SourceForge code page was inaccessible through browsing;
  this is a retrieval limitation, not evidence that the code line is absent.
  Exact original-line provenance remains unresolved, so the operand is still
  a secondary transcription rather than a newly authenticated primary match.
- Reproducer `research/audit-genesis-source-literal.cjs`; completed artifact
  `research/genesis-source-literal-S138.json` pins notebook/page/generator and
  literal/byte hashes. **One distinct operand, two independent conversions,
  one rectangle round-trip, zero passwords and zero AES decryptions**;
  KDF none, canonical ciphertexts unchanged. A 69-byte length permits 3x23;
  it does not by itself specify orientation or a prime/matrixsum consumer.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: verify historical code-line provenance before claiming an original
  source match. Do not repeat inherited rectangle/hash/prime candidate sweeps
  or silently substitute a different headline spelling. No confirmed solution.

## S139 — 2026-12-15: original row-1616 provenance recovered from Bitcoin history

- Resolved S138's explicit source gap through the official Bitcoin repository,
  retrieved **2026-12-15 UTC/local date**. Direct historical SourceForge raw
  retrieval returned HTTP 403. Instead, bounded repository-history reads
  located [commit 85de7d7c](https://github.com/bitcoin/bitcoin/commit/85de7d7c0cbb1e9aa311606644b697674c84f6f9),
  whose metadata explicitly records **SVN trunk@133**. An earlier v0.1.5
  source also had the literal, but at a different line; it was not substituted
  for the revision named in the archived notebook's SourceForge link.
- Followed that commit's complete root tree to main.cpp, then recomputed
  the Git blob SHA-1 from the exact **108,052 file bytes**. It matches tree
  entry **6fe0c0e9ed874c4b87610b9608e0071c96fe24f7**. Independent Python
  verifies the blob hash and independently finds the unique matching comment.
  Source was inspected as data, never compiled or executed.
- The [revision-bound source line 1616](https://github.com/bitcoin/bitcoin/blob/85de7d7c0cbb1e9aa311606644b697674c84f6f9/main.cpp#L1616)
  contains the exact literal after 4, with ASCII SHA-256
  **e60b6180ed8be9a4751a548079ccb703d2ccfa59ae079420c89505e7b2681a84**,
  matching S138's notebook literal exactly. Line **1630** contains the timestamp
  string whose bytes match S138's decoded 69-byte hash
  **a6d72baa3db900b03e70df880e503e9164013b4d9a470853edc115776323a098**.
  Its spelling is **Chancellor**, confirming the lowercase h in this source.
- This closes the historical line/provenance question and connects the primary
  puzzle's row-1616 clue to the exact upstream operand. It does not specify a
  new final-stage consumer, orientation or prime operation on a 3x23 reshape.
  No clue was inferred from the commit date, message or unrelated nearby code.
  Repository metadata remains a historical record, not signed creator intent.
- Reproducer `research/audit-genesis-revision-provenance.cjs`; completed artifact
  `research/genesis-revision-provenance-S139.json` records commit/tree/blob/file,
  prior-artifact and literal fingerprints. **One exact primary revision, one
  literal comparison, independent Node/Python blob and line checks, zero
  passwords and zero AES decryptions**; KDF none. Prior conversion/AES batches
  were not repeated; canonical ciphertexts unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: row-1616 provenance is resolved. Preserve exact literal casing and byte
  orientation; require an independently justified final-stage consumer before
  any Genesis rectangle/prime/hash batch. No confirmed solution found.

## S140 — 2026-12-15: the community headline discrepancy reached test fixtures

- Resolved whether Discovery #65's CHancellor spelling was merely prose by
  inspecting its actual [synthesis script](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/experiments/next_stage/full_password_synthesis_probe.py)
  and [saved report](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/experiments/next_stage/full_password_synthesis_probe_report.json),
  retrieved **2026-12-15 UTC/local date**. Parsed constants/report data only;
  no community code was imported or executed and its candidate batch was
  neither regenerated nor run.
- Compared the script's GENESIS_HEX constant to S139's official revision-bound
  source literal. Exactly **one hex digit differs**, at zero-based hex offset
  **90**, canonical **6** versus community **4**. This changes byte **45** of
  the reversed source object from **0x68 (h)** to **0x48 (H)**, yielding the
  documented CHancellor spelling after byte reversal. Independent Python AST
  literal extraction agrees with Node's source-text parsing and byte hashes.
- Inspected three saved report prefixes: **full16-hex/concat** visibly includes
  the wrong nibble; **full16-source/concat** includes CHancellor; and the
  separately labeled **full16-display/concat** includes the correct Chancellor
  spelling. Thus the discrepancy affected recorded test inputs, while the
  correct decoded headline was also deliberately retained in another branch.
- The report contains **115 labeled records**, but this run does not reproduce
  their cryptographic outcomes or establish globally deduplicated coverage.
  The fixture error does not invalidate every branch, and the presence of the
  correct display variant does not establish coverage of the exact canonical
  hex/reversed-source variants. No source repair is silently applied and no
  corrected candidate batch is launched.
- Reproducer `research/audit-community-genesis-fixture.cjs`; completed artifact
  `research/community-genesis-fixture-S140.json` binds script/report/primary
  source/prior artifact fingerprints and the exact one-byte difference.
  **One source constant comparison, three saved prefixes, two independent
  literal parsers, zero new password candidates and zero AES decryptions**;
  KDF none, canonical ciphertexts unchanged. Only public operand hashes and
  compact diagnostics are committed.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: retain the canonical fixture and the community typo as distinct data.
  Do not inherit the reported negatives as exact canonical-family coverage
  or rerun the broad synthesis without an independently justified consumer.
  No confirmed solution found.

## S141 — 2026-12-15: bind the canonical literal to the accepted upstream fixture

- Checked whether S140's community typo also affected the previously accepted
  upstream control, using the same [immutable historical README revision](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/README.md)
  as S16, retrieved **2026-12-15 UTC/local date**. This is fixture verification,
  not a repeat of the solved gate or an extension to unsolved ciphertexts.
- The retrieved Markdown uses LF line endings. Explicit CRLF serialization
  matches S16's recorded archive SHA-256 exactly:
  **ce43cd6d13c3dbb828d7c5a677ada23a925b851e33184ca9c5580863a124f875**.
  Thus the initially differing file fingerprints are fully explained by newline
  representation; no source change or alternative recipe was assumed.
- Verified the README's published seven-part recipe digest. Its ASCII digest's
  fingerprint exactly matches S16's accepted second-gate password fingerprint.
  Isolated the 69-byte hex operand from that recipe: including 0x prefix and
  literal casing, its SHA-256 equals S139's official row-1616 literal hash
  **e60b6180ed8be9a4751a548079ccb703d2ccfa59ae079420c89505e7b2681a84**.
  It differs from the typo established in S140.
- Independent Python extraction and hashing confirms the archive representation,
  recipe/password binding and exact operand equality. S16's already verified
  SHA256-EVP/AES256CBC plaintext and OpenSSL byte agreement are read from their
  fingerprinted artifact; **no AES decryption or KDF is repeated**.
- This completes the chain between primary clue, official historical code,
  archived recipe and accepted upstream control. The community fixture error
  is separate from that known-answer fixture. It does not establish that the
  seven-part recipe, Genesis bytes or its literal casing convention transfers
  to any unsolved lock, and no corrected community batch is generated.
- Reproducer `research/audit-upstream-genesis-binding.cjs`; completed artifact
  `research/upstream-genesis-binding-S141.json` records source newline hashes,
  gate/envelope/plaintext fingerprints and prior-artifact bindings. **One
  known-recipe control, one operand comparison, independent Python checks,
  zero new password candidates and zero AES decryptions**. Canonical targets
  and all private worker inputs remain unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: this operand's source/fixture chain is complete. Seek a separately
  supported final-stage consumer; do not repeat source checks or transfer the
  upstream recipe into another password family. No confirmed solution found.

## S142 — 2026-12-15: the prime-sieve stream identity fails exact byte comparison

- Independently checked Discovery #45's specific raw-stream deletion identity
  in the [community discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, content SHA-256
  `4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500`.
  Reused the unchanged primary Salphaseion page retrieved **2026-11-27**, with
  its full snapshot and individual region fingerprints verified.
- Formed the actual **765-character DBBI91 + binary MID104 + FAED570** prefix.
  Deleted prime-numbered positions with numerical labels through 570, once
  under zero-based indexing and once under one-based indexing. Both remove
  **104** characters and leave **661**, as the proposed arithmetic requires.
- Neither retained stream equals the exact canonical **DBBI91 + FAED570**
  concatenation. The zero-based model first differs at **output index 3**
  (fourth character: actual b, expected i); the one-based model first differs
  at **output index 1** (second character: actual i, expected b). Neither
  deleted stream equals the original binary MID104 marker either.
- Independent Python extracts the full raw run directly from HTML, uses
  trial-division primes instead of Node's sieve, and reproduces every selected
  index, length, output hash and first mismatch. Full transformed streams are
  not published or used as key material; compact hashes/checkpoints suffice.
- This verifies the reported failure of the particular stream identity.
  Matching lengths do not establish that a sieve removes the middle clue.
  S36's FAED-only prime **zeroing** and S46's DBBI logical-cell **grammar** are
  different completed models; neither was rerun. No wider prime operation is
  excluded, and the source's unrelated AES/matrix/weave negatives are not
  inherited as tested coverage.
- Reproducer `research/test-prime-sieve-stream-identity.cjs`; completed artifact
  `research/prime-sieve-stream-identity-S142.json`. **Two new indexing models,
  two exact stream predictions, independent Python checks, zero passwords and
  zero AES decryptions**; KDF none, canonical ciphertexts unchanged. Also moved
  S141's ledger entry after S140 to restore chronological order without altering
  its contents.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: do not repeat this identity test or shift/delete extra source symbols
  to rescue it. Require an independently stated object/operator before further
  prime transformations. No confirmed solution found.

## S143 — 2026-12-15: date and delimit the explicit friend-context hint

- Audited the July hint referenced by Discovery #60 without inheriting its
  phrase-search results. Used the [frozen public export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**, whole-file SHA-256
  `22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505`.
  Checked exact body fingerprints, authors, creation/edit times and reply edges.
- Creator-attributed **#66573** says close friends have the best chance of
  solving it despite lacking some solver skills; **#66574** explicitly calls
  the preceding context a hint **22 seconds later**. Neither has an explicit
  reply parent. Their creation is **2026-07-13 00:51 UTC / July 12 local time**.
  The statement has no edit metadata; the label was edited **August 24 UTC**.
- A full-corpus exact-string search finds an **unedited joint quotation in
  #68300, August 8 21:26:35 UTC**, predating that label edit. It already contains
  both current texts. An unedited **July 16** direct reply, **#66874 -> #66574**,
  already describes it as a close-friends hint and asks which public artifact
  it applies to. This establishes earlier circulation/interpretation, without
  claiming unavailable creation-time edit history. Other exact copies and
  direct replies are enumerated by ID/hash in the artifact.
- Separately verified the explicit parent of **#66592**, the secret-in-my-head
  remark: **#66556** asks about inspiration/desire to create the puzzle. It does
  not explicitly reply to the friend statement. Combining these branches into
  a named password, private fact or decoding operator would add an unstated rule.
- The friend-context hint itself remains valid source evidence with a still
  unspecified operand. This audit does not refute it, prove that public data
  suffice, or authenticate account identity beyond the frozen export. It also
  does not justify searching personal names, locations or biographical facts.
- Reproducer `research/audit-close-friends-hint.cjs`; completed artifact
  `research/close-friends-hint-S143.json`. Independent Python reproduces all
  exact quotation/reply sets and the separate motivation parent. **One bounded
  hint/context audit, zero phrase candidates, zero passwords and zero AES
  decryptions**; KDF none, canonical ciphertexts unchanged. No community
  phrase-sweep negatives or alleged coverage were inherited.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: retain the hint and dated limits without inventing a private/biographical
  operand. Require an independently named public artifact or operator before
  further cryptographic tests. No confirmed solution found.

## S144 — 2026-12-15: one bounded independent test of residual order after Z

- Tested one explicit structural hypothesis from [Discovery #77's method](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/experiments/072-prime-bit-selector-2026-10-14/order_audit.py)
  and [protocol](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/experiments/072-prime-bit-selector-2026-10-14/PROTOCOL.md),
  retrieved **2026-12-15 UTC/local date**. Read community code as data only;
  independently implemented the one selected model. No reported candidate
  search, 100,000-trial result or multi-comparison coverage was inherited.
- Validated the original page and S5 decoded fingerprints, then reconstructed
  S116's exact 256-character carrier object with its aligned B/C/D/E controls.
  Removed source pairs before 49, through the sole Z; **211 positions** remain.
  Kept each position's original filtered-256 row label (index divided by 16),
  without resetting it after removal: one three-character row and thirteen
  full 16-character rows. This is the published fixed cut, not a new fitted cut.
- The null permutes payload letters only within their original aligned control
  classes, of sizes **43/62/52/54**. It preserves the selector sequence and
  exact selector/letter contingency, rather than merely the overall letter
  bag. Checkpoint checks confirm that contingency is unchanged. No alternative
  row boundaries, cuts, half-statistics or unrestricted null were tested.
- Python's contingency Pearson statistic and an independent Node implementation
  using the equivalent occupied-cell sum both give **350.7997228465978**.
  Two hand-checkable statistic fixtures, 8 and 32, pass. Among **10,000**
  conditional shuffles with fixed seed **20261215**, **six** reach/exceed the
  observed statistic. The plus-one Monte Carlo fraction is **0.0006999300**,
  with approximate Monte Carlo standard error **0.0002644561**. Null mean and
  standard deviation are **270.9394 / 21.2542**; no asymptotic tail is used.
- This independently supports residual row nonhomogeneity under this specific
  conditional model after excluding the marker prefix. It does **not** identify
  plaintext, a positional decoder or a key. Choice of cut, geometry and statistic
  followed earlier exploration, so no global significance or independent product
  with marker probabilities is claimed. The finite trial uncertainty is retained.
- Reproducer `research/test-order-after-z.py`; completed resumable artifact
  `research/order-after-z-S144.json` records input/protocol/generator hashes,
  RNG state, counts, margins and results, checkpointed every 1,000 trials.
  **One object, one null, one statistic, 10,000 bounded permutations, independent
  statistic calculation, zero passwords and zero AES decryptions**; KDF none.
  No new transformed plaintext or key material published; ciphertexts unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: retain the limited order finding and require a source-backed decoding
  consumer. Do not repeat this completed trial set or add cuts/nulls to obtain
  a smaller probability. No confirmed solution found.

## S145 — 2026-12-15: adversarial scalar-2 versus scalar-3 oracle control

- Investigated the concrete bad-known-vector risk described in Discovery #78
  of the [community discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, rather than importing its corrected oracle or past
  search results. Our helper's existing four Bitcoin Core fixtures did not
  include this particular scalar-2/scalar-3 distinction.
- Independently derived the public points for the **public software control
  scalars 2 and 3** using Python standard-library field arithmetic: double the
  generator, then add it once. Domain parameters were checked against
  [Standards for Efficient Cryptography 2 (SEC 2), version 2.0, section 2.4.1](https://www.secg.org/sec2-v2.pdf),
  inspected **2026-12-15**. This path uses no EC library shared with Node.
- Compared exact compressed/uncompressed public bytes, SHA256/RIPEMD160 and
  Base58Check addresses with Node ECDH and the unchanged local key helper.
  **All four serialization/address cases agree**. The compressed address for
  scalar 2 is **1cMh228HTCiwS8ZsaakH8A8wze1JR5ZsP**; the community's mistaken
  scalar-2 expectation, **1CUNEBjYrCn2y1SdiUMohaKUi4wpP326Lb**, is scalar 3.
- Verified four independently generated WIF controls, then exercised raw,
  hexadecimal and WIF recognizers for each case: **12 expected matches** and
  **12 rejections against the adjacent scalar's address** all pass. This tests
  exact target discrimination as well as positive parsing, without evaluating
  any puzzle-derived key candidate.
- Reproducer `research/audit-small-scalar-oracle.cjs`; completed artifact
  `research/small-scalar-oracle-S145.json` pins generator/helper/source hashes
  and the public control points. **Two public control scalars, four public-key
  serializations, four addresses/WIF decodes, 24 recognizer assertions, zero
  new puzzle candidates and zero AES decryptions**; KDF none.
- The local helper is unchanged and correct for these cases. This control
  neither authenticates the community's broader negative coverage nor
  independently revalidates every historical candidate. Completed puzzle
  batches and the existing unchanged fixture suite were not rerun.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: retain this public known-answer distinction as an oracle control;
  do not repeat it or reinterpret the fixture values as a puzzle rule/key.
  No confirmed solution found.

## S146 — 2026-12-15: the original poster QR is a public address link

- Independently checked Discovery #43's previously unaudited QR claim in the
  [community discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, against the original [creator-hosted poster](https://gsmg.io/puzzle)
  snapshot retrieved **2026-11-27**, SHA-256
  `38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830`.
- Used **ZXing-C++ 3.2.2**, independently of the community's OpenCV experiment,
  following the [official Python-binding documentation](https://github.com/zxing-cpp/zxing-cpp/blob/master/wrappers/python/README.md),
  inspected **2026-12-15**. Installed its pinned binary only in the private
  project tools directory, leaving the global Python environment unchanged;
  the artifact records the decoder binary fingerprint.
- The full poster, the specified bottom-left crop [0,1289,231,1527), and that
  crop with a 30-pixel white border each yield exactly **one valid QR** with
  identical complete **73-byte raw payload**, SHA-256
  `ac3ff50c0b294480714198a7827b64854c29508e53f8a278a5f334b9884647bd`.
  It is the public blockchain.com address-explorer link for
  **1GSMG1JC9wtdSwfwApgj2xcmJPAwx7prBe**, not a private key or new puzzle route.
  Independently checked that address's Base58Check/version and verified the URL
  has no query or fragment. **The decoded URL was not requested or followed.**
- A white-image negative control yields no QR. The tight crop also decodes with
  this library, so the community's earlier tight-crop failure is decoder/version
  dependent; it is not evidence that this image lacks a readable code or that
  a border is universally required. Three image views are robustness checks
  with one library, not three independent decoder implementations.
- This confirms the visible QR payload and image-to-target association. It does
  not establish current prize status, creator identity or absence of other
  steganography. QR padding, error-correction/mask choices and non-QR formats
  were not analyzed and are not excluded.
- Reproducer `research/audit-poster-qr.py`; completed artifact
  `research/poster-qr-S146.json`. **Three positive views, one blank control,
  complete payload/address checks, zero passwords and zero AES decryptions**;
  KDF none, canonical ciphertexts unchanged. No new secret or key generated.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: visible-payload verification is complete. Do not repeat QR decoding or
  treat this address URL as a new secret. Other mechanisms need independent
  evidence. No confirmed solution found.

## S147 — 2026-12-17: creator reply-context coverage has explicit gaps

- Tested a concrete source-completeness premise before deriving another hint
  interpretation: are all referenced parent/ancestor messages for creator-
  attributed records actually present in the [frozen public export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json)?
  Reused the **2026-11-28** snapshot with its pinned full-file SHA-256
  `22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505`.
- All **61,798 message IDs are unique**. Of **492 creator-attributed records**,
  **151** contain an explicit reply-parent field and **341** do not. Eight
  immediate referenced parents are absent: **851->849, 950->949, 1895->1888,
  5717->5715, 7153->7142, 7396->7389, 9047->8988, 27882->27602**.
- Following all 151 explicit creator reply chains reaches an exported root for
  **142**; **nine** encounter a missing ancestor. The additional transitive
  gap is **6846->6845->6844**, where 6845 exists but 6844 does not. Maximum
  observed creator-chain depth is **six**; no cycle is encountered. Independent
  Python ID indexing and graph traversal agrees on every count and gap.
- This matters for one newly inspected lead: **#5717** says a few might no
  longer require the internet, but explicitly replies to absent **#5715**.
  Its referenced question/object cannot be recovered from that edge. Treating
  it as a named offline-solving instruction would invent the missing antecedent.
  Nearby messages were not substituted for the absent parent.
- Positive controls correctly resolve **6509->6508->6491**, **20223->20221**
  and **66592->66556**. A record with no parent field and a record pointing to
  an absent parent are different evidence states; neither establishes a full
  conversation. Absence does not prove deletion rather than export/access loss,
  and a present chain does not authenticate identities or earlier edit history.
- Reproducer `research/audit-creator-reply-coverage.cjs`; completed artifact
  `research/creator-reply-coverage-S147.json` stores exact unresolved edges and
  source-record metadata/hashes. **492 records, 151 explicit reply chains,
  independent Python traversal, zero passwords and zero AES decryptions**;
  KDF none, canonical ciphertexts unchanged. No missing wording reconstructed.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: use explicit context-coverage states for hint attribution. Recover a
  dated public copy of an absent question before assigning that reply an
  operand; do not repeat this completed graph audit. No confirmed solution.

## S148 — 2026-12-17: alternate export IDs cannot recover another chat's context

- Followed S147's missing-question lead with two concrete public sources:
  the [September 10 community export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/CommunityGroup_2026-09-10_result.json)
  and [missing-message supplement](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/messages_missing_from_2026-09-13_export.json),
  retrieved **2026-12-17 UTC/local date**. The 21,084,048-byte alternate export
  has SHA-256 **c9775f08dd1e7fde8f554e0eb5da819f5ac079b2a8aa4f3828d9065ead18b851**;
  its recomputed Git blob hash **b3346eaafd24f97cd5fbbaefeb33edc313f1afed**
  matches repository directory metadata. Original frozen export is unchanged.
- Checked top-level identity **before** merging or interpreting any ID match.
  The main source is **GSMG Puzzle Solvers, chat 1166734859**; the alternate
  is **GSMG - Community & support group, chat 1246576180**. They are distinct
  message-ID namespaces. The alternate contains **52,913 unique records**;
  **45,688 numeric IDs** also occur in the 61,798-record main export.
- **Eight of S147's nine missing target integers appear in the other chat**,
  including 5715. Those matches are not recovered parent messages: joining by
  number alone would import another conversation's text as false context.
  The one full-body search for #5717's exact hint finds no copy in the alternate
  export either. No wording from a colliding ID was adopted or published.
- The separate flat supplement contains **12 records**, none matching the nine
  missing targets. It has no top-level chat identity and was not merged into
  the source. Independent Python parsing/set comparison reproduces every
  identity, count, target collision and absence result.
- This bounded recovery attempt supplies **zero valid missing questions**.
  It does not prove deletion or rule out other archives. A search-result analyst
  gloss is also not a replacement for the missing parent. Preserve #5715 as
  unresolved instead of inferring an offline-solving operator from another chat.
- Reproducer `research/audit-alternate-export-namespaces.cjs`; completed artifact
  `research/alternate-export-namespaces-S148.json` binds both source namespaces,
  blob/file/supplement hashes and S147's exact target set. **One alternate
  export, one supplement, nine target IDs, independent Python verification,
  zero passwords and zero AES decryptions**; KDF none. Canonical ciphertexts,
  source records and worker inputs unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: key reply references by chat identity plus message ID. Do not repeat
  these two sources or reinterpret a numeric collision as recovered context.
  The original antecedent remains missing. No confirmed solution found.

## S149 — 2026-12-17: standalone offline-solvability wording resolves a narrow gap

- Tested a specific alternative to inventing S147/S148's absent parent #5715:
  does the [frozen export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json)
  contain a self-contained creator-attributed statement of the same narrower
  internet-solvability claim? Reused the **2026-11-28** snapshot and pinned
  full-file hash; did not merge another chat or reinterpret colliding IDs.
- **#16624**, created **2023-11-24 14:05:13 UTC**, contains both its own
  quoted question about whether internet is still required given the available
  knowledge, and the answer **Nope**. That body is self-contained despite
  having no reply-parent field. Its edit metadata is **14:10:05 UTC**; the
  unavailable earlier text is not reconstructed or assumed identical.
- Also verified the earlier exchange **#9638/#9639**, August 6, 2023: a solver
  asks for reconfirmation about no longer needing internet, followed in the
  export by the creator-attributed clarification about needing it to claim
  the prize. These records are adjacent but separated by roughly 33 minutes
  and have no explicit reply link. Adjacency is supporting context only;
  #16624 supplies the self-contained statement independently of that inference.
- Therefore missing #5715 is **not a prerequisite for attributing this narrower
  statement**. It remains missing, and its actual text/object is still unknown.
  The source statement concerns available knowledge at that time; it neither
  inventories required files, proves our cache complete, specifies an exclusively
  public operand nor provides a key format or decoding algorithm.
- Reproducer `research/audit-standalone-offline-claim.cjs`; completed artifact
  `research/standalone-offline-claim-S149.json` binds source/S147 fingerprints,
  timestamps, exact body hashes and question/answer extraction. Independent
  Python extraction confirms all claims about the text and reply fields.
  **One standalone statement, two earlier context records, zero passwords and
  zero AES decryptions**; KDF none. No network/prize-claim operation performed;
  canonical ciphertexts and original worker inputs unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: use the self-contained record for this limited attribution and stop
  treating the absent question as a blocker for it. A concrete decoding consumer
  is still needed before candidate generation. No confirmed solution found.

## S150 — 2026-12-17: one literal endpoint-to-Bitcoin-key hypothesis fails

- Tested one fully specified producer/consumer model after supplying the
  missing consumer evidence from the [frozen export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**. Creator-attributed **#20223 explicitly replies to
  #20221's key-format question** and describes an ordinary Bitcoin private key.
  This, together with the existing BTCSEED header, supports testing a direct
  Bitcoin-scalar consumer of S133's verified literal SHA-prefixed endpoint.
- Fixed the complete hypothesis before evaluation: reverse the first ten
  zero-based odd-index carrier letters of the unchanged canonical S5 output;
  read the first three letters as SHA and the remaining seven as the **exact
  uppercase ASCII operand**. Apply **SHA256 once**, using the demonstrated
  upstream hash convention, and treat its raw 32-byte digest as a big-endian
  secp256k1 scalar. Compare the fixed prize P2PKH address in both compressed
  and uncompressed public-key serializations.
- The derived scalar is valid, but **neither address matches the prize**.
  Independent Python standard-library affine curve arithmetic derives the
  same complete public points and addresses as Node ECDH/the unchanged local
  oracle. No AES decryption, target-URL request or blockchain transaction occurs.
- This is a negative result for **one conditional literal reading**, not a
  disproof of the endpoint or a creator-authenticated parsing instruction.
  No lowercase, different word split, K expansion, repeated hash, digest-hex
  reinterpretation, nearby cut or alternative target was tried. In particular,
  an AES-key consumer is a different hypothesis and is not excluded here.
- Reproducer `research/test-literal-endpoint-seed.cjs`; completed artifact
  `research/literal-endpoint-seed-S150.json` binds source/decoded/prior/helper
  hashes and a model/generator checkpoint. **One new literal seed hypothesis,
  two Node address comparisons, two independently reproduced comparisons,
  zero AES decryptions**. KDF is the single SHA256 operation above; no EVP.
  Scalar/digest, WIFs, derived addresses and public points are omitted from
  public progress; no candidate key material was written to tracked files.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
  Canonical ciphertexts and completed earlier candidate batches were unchanged.
- Next: this exact uppercase SHA256-to-prize-key model is closed. Do not repair
  the miss with casing, word-expansion or hash-chain variants. Require new
  evidence for another endpoint consumer. No confirmed solution found.

## S151 — 2026-12-17: original public announcement scopes the historical T fix

- Investigated a new creator-attributed source in the separately identified
  [public community export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/CommunityGroup_2026-09-10_result.json),
  retrieved **2026-12-17**, SHA-256
  `c9775f08dd1e7fde8f554e0eb5da819f5ac079b2a8aa4f3828d9065ead18b851`.
  This extends S57's wording evidence, which was limited by later edit metadata
  on the main chat's May-2019 correction record. No message IDs were joined
  across the two chats.
- Among **5,421 creator-attributed public-chat records**, the exact correction
  **giveit = givetit** occurs in **three records without edit metadata**:
  **#31990, #35284 and #36714**. The earliest is **May 18, 2019 00:08:15 UTC /
  May 17 local time**; repeats are August 8 and October 13, 2019 UTC. Their
  authors, timestamps and complete text hashes are pinned in the artifact.
- The earliest announcement explicitly identifies a mistake in **Phase III**
  and describes adding **one character between three answers**. The displayed
  literal relation is exactly insertion of **t at zero-based offset 4**. This
  is a scoped historical correction, rather than evidence for arbitrary edits
  to other source operands or current accepted passwords.
- Verified that the main chat's **#867** still matches S57's recorded body hash;
  it has 2025 edit metadata. The separate unedited public announcement therefore
  supplies earlier recorded circulation of the exact correction, without
  reconstructing #867's unavailable original edit history. It still does not
  explicitly identify the later page directive's first-hint referent.
- Reproducer `research/audit-original-typo-announcement.cjs`; completed artifact
  `research/original-typo-announcement-S151.json`. Independent Python confirms
  all matching public records, edit flags and the literal insertion relation.
  **One new source census, three correction records, zero passwords and zero
  AES decryptions**; KDF none. No correction was applied to ciphertexts, source
  strings, S150's rejected model or any worker input.
- Both exports remain secondary records; unedited metadata is corroboration,
  not a signed timestamp or independent account-identity authentication. No
  community negative-search coverage was inherited.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: retain the specific historical scope, do not repeat the census, and
  do not turn it into a final-stage typo/password family or select a first-hint
  referent by chronology alone. No confirmed solution found.

## S152 — 2026-12-17: an earlier music-hint reference has no recovered payload

- Tested a bounded chronology question in the separately identified [public
  community export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/CommunityGroup_2026-09-10_result.json),
  retrieved **2026-12-17**, SHA-256
  `c9775f08dd1e7fde8f554e0eb5da819f5ac079b2a8aa4f3828d9065ead18b851`:
  does the May-2019 correction exhaust the earliest explicit hint references
  in currently available creator-attributed sources? No global census or
  first-hint referent was assumed from a keyword/date alone.
- **#28961**, created **April 22, 2019 13:06:52 UTC**, with no edit metadata,
  explicitly mentions a tiny hint in the Slack music channel for the rabbit
  phase. It predates S151's May correction announcement. Source context also
  contains the April 1 UTC launch announcement and an April 21 statement
  pointing to the puzzle website; all record identities/dates/hashes are pinned.
- The earlier music reference supplies **no attached media payload** and no
  filename, parcel reference or decoded phrase tying it to S79's independently
  reproduced MP3. S79's audio fingerprint is bound for comparison, but its
  decoding was not repeated. Two references involving music are insufficient
  to identify the same clue or establish the later first-hint directive's operand.
- This adds a positive earlier reference beyond S57/S151's correction context;
  it does not recover the unknown Slack hint, identify the globally first hint,
  or justify hashing the announcement itself. Absence of a media identifier
  does not prove that the two audio-related leads differ; their equality simply
  remains unestablished.
- Reproducer `research/audit-early-music-hint-reference.cjs`; completed artifact
  `research/early-music-hint-reference-S152.json` binds export/S151/S79 hashes
  and four context records. Independent Python extraction confirms source
  dates, ordering and body hashes. **Four source records, zero new media
  payloads, zero passwords and zero AES decryptions**; KDF none. Canonical
  ciphertexts and all worker inputs unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: retain the April reference with unknown payload. Do not repeat this
  chronology check, select a first-hint referent by date alone, or equate it
  with HASHTHETEXT without a dated source link. No confirmed solution found.

## S153 — 2026-12-17: first-hint and Decentraland labels come from solvers

- Tested two specific attribution claims while seeking S152's missing music
  payload: did the creator designate that reference the first official hint,
  or identify it as the Decentraland audio? Used the separately scoped [main
  export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json)
  retrieved **2026-11-28**, and [public community export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/CommunityGroup_2026-09-10_result.json)
  retrieved **2026-12-17**, both validated against their pinned full-file hashes.
- Main-chat **#28293**, forwarded in October 2024, matches public-chat
  **#28961's** body exactly, with SHA-256
  **b6c8dfe3905238453236e688f46d94943f22cf2faf6adf9dec0f90b41bcce65b**.
  This is content correspondence across identified chats, not a numeric ID join.
  The forward has a display-name attribution but no original message ID/date;
  its forwarding date cannot stand in for original creation metadata.
- The first-official-hint label occurs in **solver #28292**, immediately before
  the forward. The asserted Decentraland link occurs in **solver #28305**, an
  explicit reply to #28293 that describes it as a guess. Another solver's
  **#28299 -> #28293** asks the original date. These are distinct authored
  records, not creator-supplied attributes of the forwarded message.
- The creator's original body names a Slack music-channel rabbit-phase hint;
  it does not name first-hint status, Decentraland or the MP3. The solver guesses
  might ultimately be right, but this context does not verify them or supply
  the lost music payload. No global absence claim about other creator records
  or proof that two hints differ is inferred.
- Reproducer `research/audit-music-hint-attribution.cjs`; completed artifact
  `research/music-hint-attribution-S153.json` binds export/S152/body hashes,
  authors, timestamps and explicit reply fields. Independent Python parsing
  verifies content correspondence and the authors of both interpretations.
  **Five source records, two attribution claims, zero recovered payloads,
  zero passwords and zero AES decryptions**; KDF none, ciphertexts unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: retain the two interpretations as conjectures and the original payload
  as unknown. Do not repeat this attribution audit or substitute S79 audio
  without a source link. No confirmed solution found.

## S154 — 2026-12-17: the two filtered coordinate lanes are not direct prize keys

- Tested the specific two-stream proposal in Discovery #70 of the [community
  discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**, using the unchanged S5 source/decoded fingerprints.
  Its description of two canonical 256-bit coordinate streams supplies a fixed
  producer; BTCSEED and the explicit ordinary-key reply #20223 supply the
  concrete consumer previously verified in S150. This remains a conditional
  model, not an authenticated I/O-deletion instruction.
- Kept exactly S116's **256 carrier positions after I/O omission** and their
  aligned four-state controls. Read the canonical square's **row and column
  coordinates separately**, each 0 or 1. Verified all **512 coordinates** against
  the corresponding original first/second FAED-half row coordinates. The
  D/B/C/E mapping is fixed by the square, with no arbitrary symbol permutation.
- Packed each 256-bit lane in original source-pair order, **MSB first**, giving
  two distinct 32-byte materials. Interpreted each directly as a big-endian
  secp256k1 scalar and compared the fixed prize P2PKH address under both public-
  key serializations. **Both scalars are valid; all four comparisons fail.**
  Scalar validity alone is not evidence of a solution.
- Independent Python integer bit-packing, affine curve arithmetic and address
  construction reproduces both complete public points/addresses exactly.
  No hash, reversal, complement, XOR, BIP32 derivation, alternate square/target
  or AES operation was tried. No community 32-material negative family is
  inherited as reproduced coverage.
- This closes the **two direct raw-coordinate-lane key readings** within this
  exact filter/square/ordering. It does not invalidate the filtered object or
  establish what consumer, if any, its structure was intended to have. S24's
  full 285-control packing and S150's literal endpoint hashing are different
  completed models and were not re-evaluated.
- Reproducer `research/test-filtered-coordinate-seeds.cjs`; completed artifact
  `research/filtered-coordinate-seeds-S154.json` binds source/filter/consumer/
  helper and model/generator hashes. **One fixed model, two new raw materials,
  four address comparisons independently reproduced, zero AES decryptions**;
  KDF none. Raw bits, scalars, candidate fingerprints, WIFs, public points and
  derived addresses are omitted from public artifacts; ciphertexts unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: do not repeat these raw readings or repair them with bit/hash/XOR/
  seed-format variants. Require new independent evidence for another consumer.
  No confirmed solution found.

## S155 — 2026-12-18: the complete filtered carrier is not Base58Check/WIF

- Tested one distinct, completely specified serialization consumer of S116's
  unchanged **256-character carrier**, SHA-256
  `1740b55ba5d224e86f61054bacd7caf90a8cf2c4418535c67d092903c4509f35`.
  Its published I/O filter comes from the [community discoveries log](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/discoveries.md),
  retrieved **2026-12-11**; source page snapshot retrieved **2026-11-27**.
  The existing BTCSEED marker and explicit ordinary-key reply #20223 motivate
  this conditional whole-object WIF reading, without authenticating it.
- Decode the **entire unchanged string** in Bitcoin Base58, preserving leading
  zeros, and require exact re-encoding. This succeeds numerically but gives
  **188 bytes / a 1,499-bit integer**, not a 256-bit value. Its four-byte
  double-SHA256 Base58Check checksum **fails**; its total byte length is also
  outside the whole-WIF 37/38-byte layouts. Thus it is not a complete mainnet WIF.
- Independent Python positional-power summation, rather than Node's rolling
  accumulator, reproduces the exact numeric width and checksum result. Leading-
  zero fixtures pass; one already published Bitcoin Core WIF control validates
  real framing/checksum, and a one-bit checksum corruption is rejected.
- Base58 alphabet membership was already explained in S116 by deleting the
  only excluded uppercase letters, I and O. It is not independent support for
  this serialization. This test consumes the **carrier letters**, unlike
  S154's control-coordinate lanes; it does not add variants to those lanes.
- Reproducer `research/test-filtered-base58check.cjs`; completed artifact
  `research/filtered-base58check-S155.json` binds source/filter/consumer and
  generator fingerprints. **One complete-object model, independent numerical/
  checksum verification, zero scalar candidates, zero address derivations and
  zero AES decryptions**; KDF none. Decoded bytes/subfields are not published or
  scanned as key material; canonical ciphertexts unchanged.
- This excludes only the exact complete-object Base58Check/WIF model. No
  slicing, extra deletion, alternate alphabet, endian change or checksum-removal
  repair was tried. Other consumers need their own independent evidence.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: do not repeat this decoding or repair the failed format. Retain the
  filtered object's proven length/alphabet while requiring a justified consumer.
  No confirmed solution found.

## S156 — 2026-12-18: merlon rendering geometry is QR-native, not a 14-module grid

- Investigated the concrete image lead in [issue #67](https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/67)
  and Discovery #59, without inheriting its 300-candidate negative family.
  Retrieved both original issue attachments **2026-12-18**; hashes are pinned
  in the artifact. Reused the original poster snapshot retrieved **2026-11-27**,
  SHA-256 `38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830`.
  The issue is secondary solver research, not a creator instruction.
- At original poster coordinates **(1,1289), (183,1289), (1,1471)**, each QR
  finder is **49x49 pixels**. All three RGB blocks are **byte-identical**,
  including the gray merlon detail. Each complete thresholded dark mask exactly
  matches a seven-module concentric-square finder with **seven pixels/module**.
  The standard finder ratio is documented by [DENSO](https://www.denso.com/global/en/technology/qrcode/),
  inspected **2026-12-18**. This is exact geometry, not an inference of intent.
- The recolored attachment's 784x784 body at **(5,6)** has exactly the same
  dark-mask geometry at **112 pixels/module**, a **16x** enlargement relative
  to the native finder. Independent Node mask construction agrees with Python
  over all native/enlarged mask pixels.

  | Region | QR modules across | Native pixels | Attachment pixels |
  | --- | ---: | ---: | ---: |
  | Whole finder | 7 | 49 | 784 |
  | Inner light square | 5 | 35 | 560 |
  | Dark center | 3 | 21 | 336 |

- Discovery #59's 560-pixel crop divided into fourteen 40-pixel cells is
  therefore a **resampling of the light-square region**, equivalent to 2.5
  native pixels per cell under the fitted geometry, not fourteen native QR
  modules. Its eight-cell sampled dark center is the ordinary three-module
  center under that resampling; no second 14x14 source layout follows.
- Found an additional extraction ambiguity at the exact specified crop:
  **eight cells** (row 11, columns 3-10, zero-based) each contain **640 red,
  640 white and 320 black pixels**. There is no unique dominant color.
  Choosing red on ties reproduces **R72/W60/K64**; a fixed row-major first-seen
  rule gives **R64/W68/K64**. No alternative grid candidates were generated or
  tested. A tie convention is required before treating any resulting stream
  as a defined object.
- This explains the dimensions and repeated source texture, **not the origin
  or purpose of the gray detail**: 405 of 784 native light-ring pixels are not
  pure white. A deliberate repeated mark remains possible. Dark-mask agreement
  also does not establish an exact full-color reconstruction of the recolored
  attachment. No QR padding, error-correction or steganographic exclusion is made;
  S146's QR payload decoding was not rerun.
- Reproducer `research/audit-merlon-native-geometry.py`; completed artifact
  `research/merlon-native-geometry-S156.json` records source/attachment/generator
  hashes, coordinates, masks, gray-detail identity and all tied cells. **7,203
  native finder pixels, 614,656 attachment mask pixels, 196 sampled cells,
  independent Node mask verification, zero passwords and zero AES decryptions**;
  KDF none, canonical ciphertexts unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: do not promote the 14x14 resampling or tie-dependent counts to native
  dimensions, and do not enumerate tie choices as keys. The gray texture needs
  an independently specified consumer before further tests. No confirmed solution.

## S157 — 2026-12-18: all QR gray detail is confined to one repeated finder sprite

- Tested a new image-forensics hypothesis prompted by S156's native geometry:
  can every non-binary intensity in the **complete original QR rectangle** be
  localized to the three identical finders, with ideal uniform modules elsewhere?
  Used the original [poster](https://gsmg.io/puzzle), retrieved **2026-11-27**,
  full-file SHA-256
  `38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830`,
  and S156's fingerprinted geometry. No new crop/phase/threshold search.
- At the established origin **(1,1289)**, the QR rectangle is **231x231 pixels**,
  comprising **33x33 seven-pixel modules**. Every pixel inside each of the
  **1,089 modules** agrees on its threshold class: **542 light / 547 dark**,
  with **zero mixed-class modules**. Across raw RGB data there are seven light
  tile types and six dark tile types, so a global two-uniform-tile description
  alone does not capture the finder styling.
- Exhaustive pixel inventory finds **1,467 gray pixels**, exactly **489 in
  each finder**, and **zero outside the three finder regions**. All **46,158
  non-finder pixels** agree exactly with the ideal uniform black/white raster
  generated from their module labels.
- Reconstructed the full QR by rendering the binary module matrix uniformly
  and pasting **one** native 49x49 RGB finder sprite into its three known
  locations. It matches **every one of the 160,083 RGB bytes**, with zero
  differing pixels. Independent Node loops rebuild the whole raster from
  the module labels and single sprite, matching Python's exact source hash.
- This is a complete localization/representation result, **not a causal claim
  about how the sprite was created**. A deliberate clue inside the repeated
  sprite remains possible. It provides no three independent gray messages,
  nor an additional gray payload outside those regions. Binary function/data/
  error-correction modules and other poster regions are outside that conclusion.
- Reproducer `research/audit-qr-gray-localization.py`; completed artifact
  `research/qr-gray-localization-S157.json` binds image/geometry/module/sprite
  and generator hashes. **53,361 pixels inventoried, 1,089 module checks,
  independent whole-raster reconstruction, zero passwords and zero AES
  decryptions**; KDF none. No QR payload decode, grayscale bit-plane sweep,
  key extraction or community candidate family was rerun; ciphertexts unchanged.
- No puzzle worker, sync or research batch was active at orientation. Original
  dictionary checkpoint remains 128,000 / 1,538,994 attempts; inputs preserved.
- Next: gray uncertainty is localized to the single repeated sprite. Do not
  treat copies as independent inputs or enumerate intensities as passwords;
  require independent evidence for a consumer. No confirmed solution found.

## S158 — 2026-12-18: one fixed Lanczos finder-generation model fails

- Tested whether S157's repeated gray sprite is exactly explained by ordinary
  Pillow Lanczos enlargement of a standard binary QR finder from 7x7 to 49x49.
  The fixed model uses grayscale mode L, a dark outer border and central 3x3,
  white intervening ring, and no fitted offsets or parameters. The motivation
  was gray confined to finder edges; this was a rendering hypothesis, not an
  inherited claim that this particular software generated the poster.
- Used the original [poster](https://gsmg.io/puzzle), retrieved **2026-11-27**,
  SHA-256 `38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830`.
  Compared the established top-left finder at (1,1289), 49x49 pixels, verifying
  its full RGB fingerprint against S156 before reducing to its equal channels.
- **No exact match:** 1,417 of 2,401 pixels differ; maximum absolute intensity
  error is 214. The generated model has 1,312 intermediate gray pixels versus
  489 in the native sprite. This rejects only the stated fixed Pillow model.
  It neither establishes a hidden message nor excludes other rendering causes.
  No filter, phase, scale, threshold or color-mode search followed the failure.
- Reproducer `research/audit-finder-lanczos.py`; completed checkpoint
  `research/finder-lanczos-S158.json` records Pillow version, generator/input/
  template/model hashes, exact parameters and counts. One model, zero passwords,
  zero AES decryptions, KDF none; ciphertexts unchanged. Prototype and recorded
  implementation agree on all four reported counts, using the same library;
  this is not an independent resampler verification.
- No puzzle worker or sync process was active at orientation. Dictionary
  checkpoint remains 128,000 words / 1,538,994 attempts; inputs preserved.
- Next: stop this unsupported rendering branch. Require independent source
  evidence for another model or a clue-bound consumer; do not turn residual
  pixel differences into passwords. No confirmed solution found.

## S159 — 2026-12-18: QR framing, padding and parity reconstruct every binary module

- Bounded structural follow-up to S146/S157: does the QR binary raster contain
  extra segments, nonstandard padding or modified parity beyond its public URL?
  Used the [original poster](https://gsmg.io/puzzle), retrieved **2026-11-27**,
  SHA-256 `38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830`.
  Fixed origin, pitch and module matrix hash agree with S157; gray texture is
  outside this binary-codeword experiment. No dictionary/crypto batch repeated.
- Extracted both 15-bit format copies: both equal **32170**, with an exact
  BCH codeword for data value 10, hence **version 4, level L, mask 2**. No format
  correction is needed. All 32 valid format words were compared for recognition,
  not tried as password/decoder variants.
- An initial single byte-only re-encoding differs at 344 modules. Direct raw
  framing inspection explains that miss: the observed stream begins with
  **ECI mode, assignment 26**, then **byte mode, length 73**, and exactly the
  known public blockchain.com prize-address URL (SHA-256
  `ac3ff50c0b294480714198a7827b64854c29508e53f8a278a5f334b9884647bd`).
  ECI 26 denotes UTF-8 in the [ZXing character-set mapping](https://github.com/zxing/zxing/blob/master/core/src/main/java/com/google/zxing/common/CharacterSetECI.java),
  inspected **2026-12-18**. This is an observed framing field, not a filter or
  mask search to rescue a failed hypothesis. No URL was followed.
- The next four bits are a zero terminator; alignment bits are zero, followed
  by standard alternating **EC 11 EC** pad bytes. Version 4-L has one block of
  **80 data + 20 parity bytes**. Rebuilding framing and padding from the parsed
  public payload, generating Reed-Solomon parity, placing bits and applying
  the observed mask reproduces **all 100 codewords and all 1,089 modules**.
  Seven remainder bits are zero. Codeword SHA-256:
  `f25dae5576338def8743f410b4a76970f933d05c16ff129bec59ed681d6dd330`.
- Used installed `qrcode` **8.2** for BCH, function placement, masking and parity;
  wrote the extraction/parser and explicit ECI stream construction here.
  [Encoder implementation](https://github.com/lincolnloop/python-qrcode/blob/main/qrcode/main.py)
  inspected **2026-12-18**; actual installed source hashes are in the artifact.
  This complements S146's separate ZXing-C++ payload decoder. Extraction and
  reconstruction share `qrcode` conventions; they are not two independent
  complete QR implementations.
- Reproducer `research/audit-qr-codewords.py`; completed checkpoint
  `research/qr-codewords-S159.json` binds generator, poster, library source,
  payload and codeword hashes. Zero passwords/AES decryptions; KDF none;
  ciphertexts unchanged. Worker/sync inactive; original checkpoint remains
  128,000 words / 1,538,994 attempts and its inputs are preserved.
- This closes extra-segment/nonstandard-pad/parity-modification readings of
  this binary raster. It does not prove how the author chose ECI/mask, explain
  grayscale styling or exclude arbitrary steganography elsewhere. Next:
  leave this fully reconstructed QR branch unless an independent clue supplies
  a specific consumer; pursue a separate unresolved source question.
  No confirmed solution found.

## S160 — 2026-12-18: AES/yinyang reply and adjacent Que? belong to distinct threads

- Bounded source hypothesis: does the creator's adjacent "Que?" address the
  AES/yinyang question, as a later solver summary says? This matters when
  evaluating whether an AES mechanism has creator support; it supplies no new
  password candidate. S49 studied the milestone but not these two reply chains.
- Read the fingerprinted [puzzle-chat export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**, SHA-256
  `22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505`,
  and [public-chat export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/CommunityGroup_2026-09-10_result.json),
  retrieved **2026-12-17**, SHA-256
  `c9775f08dd1e7fde8f554e0eb5da819f5ac079b2a8aa4f3828d9065ead18b851`.
  Verified cached sources reused; no new retrieval. Account attribution is
  exported metadata, not cryptographic proof of authorship.
- Public-chat solver #69314 says the creator reacted "Que?" to the AES
  question. Primary reply pointers contradict that attribution: puzzle-chat
  **#39234 (Que?) -> #39221** (a solver asks why something was added after six
  years). **#39235 -> #39234** quotes the bunny-hunter HTML comment. The object
  of #39221 is implicit; this context does not establish every author's intent.
- The separate AES thread is **#39233 -> #39224**, then creator
  **#39237 -> #39233**. The current solver question asks whether yinyang is
  found after decoding an AES ciphertext; the current creator reply calls it
  the next phase and says nobody has reached it yet. The direct link is real
  in this snapshot, but the reply does not explicitly specify AES or endorse
  a particular ciphertext, KDF or plaintext. Do not replace the false Que?
  attribution with a false claim that no direct reply exists.
- The question was created **2025-04-28T17:00:12Z** and edited
  **2025-08-27T00:32:45Z**. The answer was created
  **2025-04-28T17:01:36Z**, edited **2025-04-28T17:20:30Z**.
  These dates use Unix timestamps, not export display timezone. No pre-edit
  text is recovered. This export alone does not establish immutable reply
  history, why an edit occurred, or the wording seen when the reply was made.
- Reproducer `research/audit-aes-yinyang-thread.cjs`; checkpoint
  `research/aes-yinyang-thread-S160.json` binds both corpus hashes, chat IDs,
  six primary record text hashes, the secondary claim hash and all four edges.
  Independent Python flattening/hashing and edge extraction agree. Zero
  passwords/AES decryptions; KDF none; ciphertexts unchanged. Original worker
  and sync inactive; 128,000-word / 1,538,994-attempt checkpoint preserved.
- Next: treat milestone confirmation and mechanism specification separately.
  Neither this generic reply nor the unrelated Que? resolves the next
  transformation. Require source evidence for a concrete consumer before new
  cryptographic testing; no confirmed solution found.

## S161 — 2026-12-18: key-location replies do not settle whole versus distributed key

- Tested a source hypothesis relevant to the handoff's intertwined-key idea:
  do creator replies establish that the complete key is directly in the last
  phase-3.2 cipher, or that earlier pieces must combine? Reused the verified
  [puzzle-chat export](https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json),
  retrieved **2026-11-28**, SHA-256
  `22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505`.
  No new retrieval; attribution remains an export claim.
- Explicit chain **#2910 -> #2906**: a solver asks whether the complete key is
  hidden in the final chapter or distributed across puzzle pieces. The creator
  declines to answer because it would reveal too much. These records have no
  edit metadata. This is direct evidence of an unanswered architecture question,
  not confirmation of either architecture.
- Follow-up **#2911 -> #2910**, **#2918 -> #2911**: the solver asks whether the
  key is in the last decoded cipher of phase 3.2. The creator says at least
  something must be hidden there. No edit metadata on either record; the
  answer does not affirm that the something is the complete prize key. The
  phrase last cipher alone also does not fingerprint a specific envelope.
- Separate chain **#7830 -> #7826**: a solver says the creators do not store
  the key online; the creator says they technically do. **#7832 -> #7831**
  directly answers a question about an encrypted private key online, identifying
  it as the one found by solving the puzzle. #7831 has no reply pointer to
  #7830, so proximity is context rather than an exported edge. The affirmative
  answer #7832 has edit metadata dated **2026-01-06**; no pre-edit wording was
  recovered. No ciphertext, KDF, key encoding or share-combination rule appears
  in these replies. This supports the current-text hidden-key claim without
  establishing a particular mechanism.
- Reproducer `research/audit-key-location-claims.cjs`; completed artifact
  `research/key-location-claims-S161.json` binds generator/source hashes,
  chat ID, eight text fingerprints, Unix-derived dates and five explicit edges.
  Independent Python record flattening, hashing and reply extraction agree.
  Zero new passwords or AES decryptions; KDF none; ciphertexts unchanged.
  Original worker/sync inactive; checkpoint 128,000 words / 1,538,994 attempts
  and inputs preserved. The previously pending S160 commit was pushed
  successfully this run after GitHub connectivity recovered.
- Next: do not upgrade these replies into a complete-key or two-share recipe.
  Keep candidate consumers tied to independent clues and cryptographic
  verification; no solution is confirmed.

## S162 — 2026-12-18: published prime-bit generator and static-family separation reproduced

- Bounded computational audit of Discovery #77's previously unverified
  generation/coverage claim, motivated by S144's residual-order result. No
  search for a winning filter or new password was performed. Read the community
  [selector implementation](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/experiments/072-prime-bit-selector-2026-10-14/selector_probe.py)
  and [saved report](https://github.com/turjaun985123/gsmgiopuzzle/blob/main/experiments/072-prime-bit-selector-2026-10-14/selector_report.json)
  on **2026-12-18** through GitHub. Treated them as an external method and
  reference set; did not execute that code or its crypto search.
- Reconstructed inputs from the local S5 plaintext, SHA-256
  `0c5d984f90e9baefc09f1d3888e62acbd101f9b0194887e2ae88fc6c9967745e`:
  apply the S116 I/O omissions to the odd-indexed carrier and retain aligned
  even-indexed controls. Both 256-character hashes exactly match the report:
  carrier `1740b55ba5d224e86f61054bacd7caf90a8cf2c4418535c67d092903c4509f35`,
  selector `70edc3a3330f4640b7bb9769bce72c0c7e653f1ed5107efa3bbbe03558469a6f`.
- Independently implemented the fixed published family: 24 assignments of
  prime bit positions 2/3/5/7 to B/C/D/E; eight numeric encodings (upper/lower
  ASCII, alphabet 0/1, observed-letter rank 0/1, canonical-square index 0/1);
  three bit frames (7-bit MSB, 8-bit MSB, LSB); both full-stream orientations
  and complements; packed, hexadecimal-text and bit-text renderings.
  Every extracted bit agrees with a separate string-index expression.
- **6,912 labeled materials, 5,328 distinct materials, 1,776 distinct packed
  streams**. All 5,328 generated SHA-256 values match the complete extracted
  published set exactly. SHA-256 of the sorted, newline-terminated hash list:
  `504cb111a046e657d87f5d553843d0b113363517232f04953e863ca51b16156e`.
  This is a full set comparison, not a few sampled checkpoints.
- For each packed stream, tested the necessary and sufficient condition for
  membership in any static per-letter bit mapping: all occurrences of each
  carrier letter must have one bit value. **Zero of 1,776** satisfy it against
  either the forward or reversed carrier. Thus none can equal any static-map
  output in either orientation; no 2^23-map enumeration is required. Two small
  positive/negative membership fixtures pass. This reproduces the reported
  separation, not the intendedness of either family.
- Reproducer `research/audit-selector-family.py`; completed artifact
  `research/selector-family-S162.json` records generator/input/code hashes and
  the extracted-reference fingerprint. Raw candidate materials are not emitted
  or committed. References remain in the ignored private cache. The external
  report's claimed AES/address negatives, 391 padding events and plaintext
  classifications were **not reproduced** and are not inherited as coverage.
  No new AES decryptions, address derivations or evaluated passwords; KDF none;
  source ciphertexts unchanged. No independent second full generator is claimed.
- Worker and sync inactive; dictionary checkpoint remains 128,000 words /
  1,538,994 attempts with inputs preserved. Next: do not repeat this generator
  under a different label. Generation and family separation are now verified;
  a new position-dependent consumer requires independent clue support.
  No solution is confirmed.
