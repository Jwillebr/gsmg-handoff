// S95: distinguish a format-forced short CBC envelope from independent assembly evidence.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest,parseEnvelope,loadTargets}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const found=extract(page.toString('utf8'));
for(const [name,target] of [['salphaseion',found.small],['cosmic',found.cosmic]])
  assert.equal(target.sha256,loadTargets().find(t=>t.name===name).sha256);
const fragments=found.areas[0].match(/(U2FsdGVk[A-Za-z0-9+/=]{56})([ab]{40})([A-Za-z0-9+/=]{64})shabefanstoo$/);
assert.ok(fragments);
const enter=Buffer.from(fragments[2].replace(/a/g,'0').replace(/b/g,'1').match(/.{8}/g).map(s=>parseInt(s,2))).toString('ascii');
assert.equal(enter,'enter');
const openssl='C:\\Program Files\\Git\\usr\\bin\\openssl.exe';
const run=(args,input)=>{const r=spawnSync(openssl,args,{input});assert.equal(r.status,0);return r.stdout;};
const encode=input=>run(['enc','-base64'],input);
const lines=b=>b.toString('ascii').trimEnd().split(/\r?\n/);
const fixtures=[1,2,3,4,5,83].map(blocks=>{
  const raw=Buffer.concat([Buffer.from('Salted__'),Buffer.from('0011223344556677','hex'),Buffer.alloc(16*blocks,0xa5)]);
  const encoded=encode(raw),rows=lines(encoded);
  assert.equal(rows.join(''),raw.toString('base64'));
  assert.ok(rows.every((r,i)=>i===rows.length-1?r.length<=64:r.length===64));
  const first=parseEnvelope(Buffer.from(rows[0],'base64'));
  if(rows[0].length===64){assert.equal(first.raw.length,48);assert.equal(first.ciphertext.length,32);}
  return {syntheticCipherBlocks:blocks,envelopeBytes:raw.length,lineLengths:rows.map(r=>r.length),
    firstLineBytes:first.raw.length,firstLineCipherBytes:first.ciphertext.length,
    firstLineIsWholeInput:first.raw.equals(raw),fixed48BytePrefix:rows[0].length===64};
});
const sourceResults=[];
for(const [name,target] of [['salphaseion',found.small],['cosmic',found.cosmic]]){
  const encoded=encode(target.raw),rows=lines(encoded);
  assert.equal(rows.join(''),target.raw.toString('base64'));
  assert.ok(run(['enc','-base64','-d'],encoded).equals(target.raw));
  const prefix=parseEnvelope(Buffer.from(rows[0],'base64'));
  assert.equal(prefix.raw.length,48);assert.equal(prefix.ciphertext.length,32);
  if(name==='salphaseion')assert.deepEqual(rows,[fragments[1],fragments[3]]);
  else{
    const areas=[...page.toString('utf8').matchAll(/<textarea[^>]*>([\s\S]*?)<\/textarea>/gi)];
    const sourceRows=areas[1][1].split(/\r?\n/).filter(Boolean);
    assert.deepEqual(rows,sourceRows);
  }
  sourceResults.push({name,envelopeSha256:target.sha256,envelopeBytes:target.raw.length,
    lineCount:rows.length,lineLengths:rows.map(r=>r.length),firstLineEnvelopeBytes:prefix.raw.length,
    firstLineCipherBytes:prefix.ciphertext.length,firstLineSyntacticallyParseable:true,
    firstLineIsWholeInput:prefix.raw.equals(target.raw),base64DecodeRestoresAllBytes:true,
    emittedLinesExactlyMatchSourceFragmentsOrLines:true});
}
const unwrapped=run(['enc','-base64','-A'],found.small.raw).toString('ascii');
assert.equal(unwrapped,fragments[1]+fragments[3]);assert.ok(!/[\r\n]/.test(unwrapped));
console.log(JSON.stringify({id:'S95-2026-12-07',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),sourcePageSha256:digest(page),
  opensslVersion:run(['version']).toString('utf8').trim(),
  sources:{page:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27; verified cache reused',
    docs:'https://docs.openssl.org/3.5/man1/openssl-enc/',docsRetrieved:'2026-12-07'},
  hypothesis:'Does the first 64-character fragment being a valid short salted CBC envelope independently favor the short assembly, or is that shape forced by conventional Base64 wrapping?',
  formatProof:'64 Base64 characters decode to 48 bytes. After eight magic bytes and eight salt bytes, 32 bytes remain: exactly two AES blocks. Every sufficiently long salted AES-CBC stream with this header has that first-line syntax, irrespective of the intended final ciphertext boundary.',
  fixtures,sourceResults,
  controls:{nodeBase64MatchesCliForAllInputs:true,smallNoWrapControlLength:unwrapped.length,
    smallNoWrapControlMatchesConcatenatedFragments:true},
  result:'Default 64-column Base64 encoding reproduces both small source fragments and all 28 Cosmic source lines. The 48-byte short-prefix syntax occurs automatically in long synthetic and Cosmic streams too; it is not independent evidence that the first line is the intended complete target. Enter can be consistent with a line break, but creator intent remains unverified.',
  counts:{syntheticFormatCases:fixtures.length,sourceEncodings:2,noWrapControlEncodings:1,sourceBase64Decodings:2,
    aesEncryptions:0,aesDecryptions:0,passwords:0,KDF:'none; existing bytes encoded/decoded only'},
  targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256})),
  limitations:'Synthetic fixture bytes test format only, not encryption validity. Current CLI formatting does not prove which encoder/version the creator used. This neither invalidates the short target nor authenticates the joined assembly. No new prefix target, password family or padding trial is introduced.',
  next:'Keep both documented assembly hypotheses, but do not count short-prefix block alignment as separate support or create more targets from other first lines.'
},null,2));
