// S41: exhaustive direct binary-label model, distinct from the reordered Bifid coordinate channel.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private'),source=fs.readFileSync(path.join(root,'sources','salphaseion-2026-11-27.html'));
assert.equal(digest(source),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {areas,dbbi,faed}=extract(source.toString('utf8'));
assert.equal(digest(faed),'066191b4aafc114fbca7f0d168382f40129c4ff18490375b689741081d5ef3c2');
function pack(text,width,value){
 const bytes=[];let n=0,count=0;
 for(const c of text){const bit=value(c);assert.ok(bit===0||bit===1);n=n*2+bit;if(++count===width){bytes.push(n);n=0;count=0;}}
 return {bytes:Buffer.from(bytes),remainingBits:count,residualValue:n};
}
const binary=areas[0].slice(dbbi.length,dbbi.length+104);assert.match(binary,/^[ab]{104}$/);
assert.equal(pack(binary,8,c=>c==='b'?1:0).bytes.toString('ascii'),'matrixsumlist');
assert.equal(pack('10000011011010',7,c=>Number(c)).bytes.toString('ascii'),'AZ');
assert.equal(pack('111111101',8,c=>Number(c)).remainingBits,1);
const dir=path.join(root,'binary-label-S41');fs.mkdirSync(dir,{recursive:true});
const alphabet='abcdefghi',summaries=[];let recognizedKeys=0,puzzleMatches=0;
for(const width of [7,8]){
 let fullyPrintable=0,reviewFloor=0,best=null;
 for(let mask=0;mask<512;mask++){
  const result=pack(faed,width,c=>(mask>>(c.charCodeAt(0)-97))&1),bytes=result.bytes;
  const printable=[...bytes].filter(n=>n===9||n===10||n===13||n>=32&&n<=126).length,fraction=printable/bytes.length;
  if(printable===bytes.length)fullyPrintable++;if(fraction>=0.95)reviewFloor++;
  const keys=inspectPlaintext(bytes);recognizedKeys+=keys.structuredKeyCandidates;puzzleMatches+=keys.puzzleMatches;
  if(keys.structuredKeyCandidates||fraction>=0.95)fs.writeFileSync(path.join(dir,`${width}-${mask}.bin`),bytes);
  if(!best||fraction>best.fraction)best={fraction,printable,mask,...result};
 }
 assert.equal(fullyPrintable,0);assert.equal(reviewFloor,0);
 fs.writeFileSync(path.join(dir,`${width}-best-format.bin`),best.bytes);
 summaries.push({bitsPerCharacter:width,mappingsTested:512,completeCharacters:best.bytes.length,unconsumedBits:best.remainingBits,fullyPrintableMappings:fullyPrintable,mappingsAt95PercentPrintability:reviewFloor,bestPrintableCharacters:best.printable,bestPrintableFraction:best.fraction,bestPayloadSha256:digest(best.bytes)});
}
assert.equal(puzzleMatches,0);
const msbWitnesses=[...alphabet].map(c=>{
 const index=[...faed].findIndex((s,i)=>s===c&&i%8===0&&i+8<=faed.length);assert.ok(index>=0);return {symbol:c,firstFullByteMsbIndexZeroBased:index};
});
console.log(JSON.stringify({id:'S41-2026-11-30',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{pageUrl:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27',pageSha256:digest(source),faedSha256:digest(faed)},
 rationale:'The page demonstrates binary substitution in its ABBA runs; its separately decoded hint includes yinyang. Test the specific hypothesis that FAED is a many-label representation of binary data. Neither clue prescribes this hypothesis.',
 model:'One fixed bit per raw a-i symbol, literal FAED order, origin at first symbol, MSB-first 7/8-bit character groups. Enumerate all 2^9 mappings, including constant maps. No Bifid reordering, offsets, inversions outside the enumerated label map, deletions or case/word scoring.',
 controls:'Actual matrixsumlist binary from source and hand-derived seven-bit AZ/residual fixtures passed',summaries,
 eightBitAsciiObstruction:{msbWitnesses,proof:'Every source label occurs at a complete-byte MSB position. Strict seven-bit ASCII in eight-bit bytes therefore forces ALL labels to bit zero, giving only NUL bytes. No nonconstant mapping can produce a wholly ASCII payload at this origin.'},
 keys:{structuredKeyCandidates:recognizedKeys,puzzleMatches},
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: direct printable-payload grammar/format test',targetFingerprintReference:'research/checkpoint-L14.json; targets unchanged'},
 limitations:'Rejects only the fixed raw-order direct-character model at this origin. Binary ciphertext, another framing/order, a changing map or a prior transform remain separate hypotheses requiring a rule. Not a statistical randomness test and not a reason to hash these binary outputs as new passwords. No confirmed solution.'
},null,2));
