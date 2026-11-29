// S20: nine symbols can represent two trits; test a fixed-width text/key prediction.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {extract}=require('./audit-live-page.cjs');
const {digest,assess}=require('./tester.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private');
const source=fs.readFileSync(path.join(root,'sources','salphaseion-2026-11-27.html'));
assert.equal(digest(source),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {faed,dbbi}=extract(source.toString('utf8'));
assert.equal(faed.length,570);
assert.equal(digest(faed),'066191b4aafc114fbca7f0d168382f40129c4ff18490375b689741081d5ef3c2');
const parseTrits=t=>[...t].reduce((n,c)=>n*3+Number(c),0);
// Independent positional-arithmetic checks for five-trit packing (range 0..242).
assert.equal(parseTrits('00000'),0);
assert.equal(parseTrits('00001'),1);
assert.equal(parseTrits('02222'),80);
assert.equal(parseTrits('22222'),242);
const seeds=['abcdefghi',[...new Set(dbbi+'abcdefghi')].join('')];
assert.equal(new Set(seeds).size,2);
const outDir=path.join(root,'ternary-S20');fs.mkdirSync(outDir,{recursive:true});
const results=[];
for(const [keyIndex,key] of seeds.entries())for(const order of ['row-column','column-row']){
 assert.equal(key.length,9);
 const trits=[...faed].map(c=>{const index=key.indexOf(c);assert.ok(index>=0);const r=Math.floor(index/3),col=index%3;return order==='row-column'?`${r}${col}`:`${col}${r}`;}).join('');
 assert.equal(trits.length%5,0);
 const bytes=Buffer.from(trits.match(/.{5}/g).map(parseTrits));
 assert.equal(bytes.length,228);
 const label=`key-${keyIndex}-${order}`;
 fs.writeFileSync(path.join(outDir,label+'.bin'),bytes);
 let strictUtf8=true;try{new TextDecoder('utf-8',{fatal:true}).decode(bytes);}catch{strictUtf8=false;}
 const printable=[...bytes].filter(b=>b===9||b===10||b===13||b>=32&&b<=126).length;
 const assessment={review:assess(bytes).review,strictUtf8,asciiPrintableFraction:printable/bytes.length},keys=inspectPlaintext(bytes);
 results.push({label,key,order,bytes:bytes.length,sha256:digest(bytes),assessment,keys});
}
console.log(JSON.stringify({id:'S20-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{url:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',retrieved:'2026-11-27',pageSha256:digest(source),faedSha256:digest(faed),dbbiSha256:digest(dbbi)},
 hypothesis:'A nine-symbol alphabet represents pairs of base-3 digits in a 3x3 square; five trits form one value in 0..242. Exact 570-symbol length gives 228 bytes without padding.',
 definedFamily:'Two source-supported symbol orders (alphabetic; first-occurrence DBBI then missing alphabet) times two coordinate orders. Start at symbol zero, big-endian five-trit values. No permutation search, offset, reversal, resynchronization or byte shifts.',
 prediction:'A direct encoding of instructions or key material should produce strict UTF-8 with meaningful printable structure or a recognized offline key format matching the puzzle address.',
 results,totals:{models:results.length,decodedBytes:results.reduce((n,x)=>n+x.bytes,0),textReviewFlags:results.filter(x=>x.assessment.review).length,structuredKeyCandidates:results.reduce((n,x)=>n+x.keys.structuredKeyCandidates,0),puzzleKeyMatches:results.reduce((n,x)=>n+x.keys.puzzleMatches,0)},
 boundary:{faedTailStart:538,tritsBeforeTail:1076,completeFiveTritUnitsBeforeTail:215,remainingTrits:1,observation:'The previously observed suffix boundary does not coincide with a five-trit byte boundary in this fixed-origin model.'},
 cryptography:{newPasswordCandidates:0,AESDecryptions:0,KDF:'Not applicable: direct decoding/structure experiment; AES target fingerprints unchanged'},
 limitations:'Negative result covers only these four direct packing models, not all ternary encodings or an encrypted payload. No entropy or randomness conclusion, no exhaustive key-window search, no solution confirmed. All decoded material stays ignored locally.'
},null,2));
