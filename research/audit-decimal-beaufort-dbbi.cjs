// S88: one conditional cross-stream numeric Beaufort model; no key/phase search.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest,assess,loadTargets}=require('./tester.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const {extract}=require('./audit-live-page.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {dbbi,faed}=extract(page.toString('utf8'));
const numeric=t=>[...t].map(c=>String(c.charCodeAt(0)-96)).join('');
const key=numeric(dbbi),cipher=numeric(faed);
assert.equal(key.length,91);assert.equal(cipher.length,570);
const beaufort=(c,k)=>[...c].map((v,i)=>String((Number(k[i%k.length])-Number(v)+10)%10)).join('');
assert.equal(beaufort('123','246'),'123');
assert.equal(beaufort('789','123'),'444');
const digits=beaufort(cipher,key);
assert.equal(beaufort(digits,key),cipher);
let hex=BigInt(digits).toString(16);if(hex.length%2)hex='0'+hex;
const bytes=Buffer.from(hex,'hex');
assert.equal(BigInt('0x'+bytes.toString('hex')).toString(10).padStart(cipher.length,'0'),digits);
const independent=spawnSync('py',['-c',
  "import sys,json; j=json.load(sys.stdin); k=j['k']; c=j['c']; p=''.join(str((ord(k[i%len(k)])-ord(v))%10) for i,v in enumerate(c)); n=int(p); sys.stdout.buffer.write(n.to_bytes((n.bit_length()+7)//8,'big'))"],
  {input:JSON.stringify({k:key,c:cipher})});
assert.equal(independent.status,0);assert.ok(independent.stdout.equals(bytes));
const architect=read('research/architect-layer-S21.json');
const directory='.gsmg-private/decimal-beaufort-S88';fs.mkdirSync(directory,{recursive:true});
fs.writeFileSync(`${directory}/digits.txt`,digits);
fs.writeFileSync(`${directory}/payload.bin`,bytes);
const assessment=assess(bytes),keys=inspectPlaintext(bytes);
let strictUtf8=true;try{new TextDecoder('utf-8',{fatal:true}).decode(bytes);}catch{strictUtf8=false;}
fs.writeFileSync(`${directory}/inspection.json`,JSON.stringify({assessment,keys},null,2));
console.log(JSON.stringify({id:'S88-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),pageSha256:digest(page),dbbiSha256:digest(dbbi),faedSha256:digest(faed),
  architectArtifactSha256:digest(fs.readFileSync('research/architect-layer-S21.json')),
  sources:{page:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27; verified cache reused',
    knownBeaufortStage:architect.sources.liveUpstream,stageRetrieved:architect.sources.retrieved},
  hypothesis:'Use the preceding raw DBBI stream as a repeating decimal Beaufort key for FAED, then apply the page decimal-integer byte codec to the complete result.',
  rationale:'The page explicitly supplies decimal digit encodings, and Beaufort is reproduced in the authenticated upstream stage. Assigning DBBI as the key is an unproven cross-stream hypothesis; no source explicitly prescribes it.',
  model:{key:'full raw DBBI a-i=1..9, repeated from offset zero',keyLength:key.length,
    ciphertext:'full FAED a-i=1..9',ciphertextDigits:cipher.length,formula:'P_i=(K_(i mod 91)-C_i) mod 10',
    output:'570 decimal digits -> one unsigned integer -> minimal big-endian bytes',
    searches:'One key, one phase, one direction, decimal alphabet only; no key permutations, prefix deletion, modulus variants or Vigenere-family expansion.'},
  checks:{handDerivedDigitFixtures:2,fullBeaufortInvolution:true,integerByteRoundTripRestoresDigitWidth:true,
    independentPythonFullTransformByteMatch:true},
  result:{decodedDigitSha256:digest(digits),leadingZeroDigit:digits[0]==='0',bytes:bytes.length,payloadSha256:digest(bytes),
    strictUtf8,reviewCandidate:assessment.review,
    structuredKeyCandidates:keys.structuredKeyCandidates,puzzleMatches:keys.puzzleMatches},
  cryptography:{classicalModels:1,independentImplementations:2,newPasswords:0,aesDecryptions:0,
    KDF:'none; numeric Beaufort and known integer codec only',targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'Distinct from L8 reuse of THEMATRIXHASYOU modulo 26 and from margin models S86/S87. A reversible transform is not evidence of intent; leading decimal zeros need the known digit width to invert. Unstructured bytes are not hashed into speculative password variants. Full output and inspection stay private.',
  next:'Accept only meaningful complete output or a matched prize key as a lead; do not change phase, reverse the key or alter modulus merely to improve readability.'
},null,2));
