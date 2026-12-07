// S97: check the published literal marker separately from the arithmetic block-count claim.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const sourceRaw=fs.readFileSync('.gsmg-private/sources/github-claim-chain4-S96.json');
const source=JSON.parse(sourceRaw),body=source.comment.body.replace(/\s+/g,' ');
assert.match(body,/["“]\+-["”] marker \+ header \+ operand \+ 35[×x]32-byte blocks/);
const priorRaw=fs.readFileSync('research/chain4-claim-S96.json'),prior=read('research/chain4-claim-S96.json');
assert.ok(prior.complete);
const result=prior.results.find(r=>r.publishedChecksumMatch);assert.ok(result);
const bytes=fs.readFileSync('.gsmg-private/chain4-claim-S96/1.bin');
assert.equal(bytes.length,result.bytes);assert.equal(digest(bytes),result.plaintextSha256);
assert.equal(digest(bytes),'e4269ed5fbb202a81e5e1aa6b5190fdd1ea126b2c8547ea7cdbdf45387ea135b');
const marker=Buffer.from('+-','ascii'),locations=[];
for(let i=0;i+marker.length<=bytes.length;i++)if(bytes.subarray(i,i+marker.length).equals(marker))locations.push(i);
const prefixMatches=bytes.subarray(0,marker.length).equals(marker);
assert.equal(prefixMatches,true);assert.deepEqual(locations,[0]);
const blocks=35,blockBytes=32,residual=bytes.length-blocks*blockBytes;
assert.equal(residual,31);
const payload=bytes.subarray(residual);
assert.equal(payload.length,1120);assert.equal(payload.length%blockBytes,0);
const reassembled=Buffer.concat([bytes.subarray(0,residual),...Array.from({length:blocks},(_,i)=>payload.subarray(i*blockBytes,(i+1)*blockBytes))]);
assert.ok(reassembled.equals(bytes));
const ciphertextBytes=prior.manifest.ciphertextBytes;
assert.equal(ciphertextBytes-bytes.length,1);
assert.equal((ciphertextBytes-1)%32,31);
const plus=[...bytes].filter(b=>b===43).length,minus=[...bytes].filter(b=>b===45).length;
console.log(JSON.stringify({id:'S97-2026-12-07',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),sourceCacheSha256:digest(sourceRaw),
  priorReproductionArtifactSha256:digest(priorRaw),payloadSha256:digest(bytes),payloadBytes:bytes.length,
  sources:{claim:source.comment.html_url,retrievedAt:source.retrievedAt},
  hypothesis:'The reproduced Chain4 artifact has the specifically published ASCII marker and the reported 35x32-byte payload framing, rather than merely its checksum.',
  literalMarker:{expectedAscii:'+-',expectedHex:marker.toString('hex'),prefixMatches,
    completeStreamOccurrences:locations.length,offsetsZeroBased:locations,
    markerSpecifiedInCachedSourceBeforeInspection:true},
  layout:{claimedPayloadBlocks:blocks,claimedPayloadBlockBytes:blockBytes,
    requiredTotalPrefixBytes:residual,bytesAfterLiteralMarkerBeforeBlocks:residual-marker.length,
    payloadBytes:payload.length,wholeStreamReassemblyExact:true,
    sourceDefinesSeparateHeaderAndOperandWidths:false,
    arithmeticCaveat:'35 whole 32-byte blocks plus 31 remaining bytes follows automatically from the fixed 1151-byte length. That length is the 1152-byte ciphertext minus a one-byte padding suffix; the partition does not independently authenticate field boundaries.'},
  referenceOnly:{uniformIndependentTwoBytePrefixProbability:1/65536,
    observedPlusBytes:plus,observedMinusBytes:minus,
    uniformCountPreservingPermutationPrefixProbability:plus*minus/(bytes.length*(bytes.length-1)),
    caveat:'These are mathematical reference baselines, not significance or false-positive probabilities for the published discovery. Its key/construction/search/marker selection history is not fixed or known.'},
  result:'The literal two-byte marker is present exactly at the start, once: a reproducible binary structural observation beyond padding/checksum. The 35-block count alone is length arithmetic, and the residual 29 bytes after the marker have no independently established header/operand schema in this cited comment.',
  cryptography:{newPasswords:0,aesDecryptions:0,KDF:'none; read-only inspection of the previously reproduced frozen bytes',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'This neither dismisses a real binary layer nor authenticates creator intent or a prize key. The rest of the 32-byte password and header-forcing construction remain community-supplied/unauthenticated. No unknown header bytes, blocks or key material are published; no split field is interpreted or searched.',
  next:'Require independently specified header/operand fields or a complete authenticated result. Do not treat the forced size partition or a short marker as permission for new slicing/password/key combinations.'
},null,2));
