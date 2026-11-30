// S42: use the independently fixed ciphertext block dimensions for a predictive checksum test.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const source=fs.readFileSync(path.resolve(__dirname,'..','.gsmg-private','sources','salphaseion-2026-11-27.html'));
assert.equal(digest(source),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {dbbi}=extract(source.toString('utf8'));
const file=path.join(__dirname,'prime-parser-S2.json'),parses=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
assert.equal(digest(dbbi),parses.dbbiSha256);
const target=loadTargets().find(t=>t.name==='cosmic');
assert.equal(target.sha256,'b18950551a4dd0cb8a9378f0906ba18c03a15f0ee83eb98c6bc90165c5f79805');
assert.equal(target.raw.length,1344);assert.equal(target.ciphertext.length,1328);
const root=n=>n===0?0:1+(n-1)%9;
assert.equal(root(0),0);assert.equal(root(9),9);assert.equal(root(12345),6);assert.equal(root(256),4);
function repeatedDigitSum(n){while(n>=10)n=[...String(n)].reduce((a,c)=>a+Number(c),0);return n;}
const models=[];
for(const [name,bytes] of [['ciphertext-only',target.ciphertext],['whole-envelope',target.raw]]){
 const rows=bytes.length/16;assert.ok(Number.isInteger(rows));
 const parse=parses.solutions.find(s=>s.cells===rows);assert.ok(parse);assert.equal(parse.tokens.join(''),dbbi);
 const markers=new Set(parse.markers.map(m=>m.position)),comparisons=[],sums=[],roots=[];
 for(let i=0;i<rows;i++){
  const sum=[...bytes.subarray(i*16,(i+1)*16)].reduce((a,b)=>a+b,0),value=root(sum);
  assert.equal(value,repeatedDigitSum(sum));sums.push(sum);roots.push(value);
  if(markers.has(i+1))continue;
  const token=parse.tokens[i];assert.match(token,/^[a-i]$/);
  const expected=token.charCodeAt(0)-96;
  comparisons.push({positionOneBased:i+1,expected,computed:value,match:expected===value});
 }
 const matching=comparisons.filter(c=>c.match),mismatching=comparisons.filter(c=>!c.match);
 assert.ok(mismatching.length>0);
 models.push({layout:name,blockBytes:16,blocks:rows,matchingParseCells:parse.cells,ordinaryCellsCompared:comparisons.length,primeMarkerCellsExcluded:markers.size,matches:matching.length,mismatches:mismatching.length,matchingPositionsOneBased:matching.map(c=>c.positionOneBased),firstMismatch:mismatching[0],allOrdinaryCellsMatch:false,blockSumsSha256:digest(JSON.stringify(sums)),digitalRootsSha256:digest(JSON.stringify(roots)),comparisonSha256:digest(JSON.stringify(comparisons))});
}
console.log(JSON.stringify({id:'S42-2026-11-30',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{pageUrl:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27',pageSha256:digest(source),dbbiSha256:digest(dbbi),parseArtifactSha256:digest(fs.readFileSync(file)),cosmicEnvelopeSha256:target.sha256},
 sizeConstraint:{ciphertextBytes:1328,ciphertextBlocks:83,envelopeHeaderAndSaltBytes:16,envelopeBytes:1344,envelopeBlocks:84,dbbiParseLengths:[83,84],interpretation:'Both complete parse lengths match independently defined block layouts. This is an exact size relation, not proof of a decoding operation.'},
 hypothesis:'Read Cosmic as a 16-column byte matrix. At each ordinary DBBI row, its 1..9 value predicts the digital root of that row byte sum. Prime tokens are control markers, excluded from this numeric prediction. The digital root gives a specified single nonzero decimal digit; source does not explicitly prescribe it.',
 definedFamily:'Exactly the two size-matched layouts, literal source order, unsigned byte sums and decimal digital roots. No rotations, permutations, changed signs, offsets or other modular functions.',
 controls:'Independent small digital-root fixtures and iterative decimal-digit sums agree for every actual row',models,
 conclusion:'Neither layout satisfies the checksum prediction. The matching 83/84 dimensions do not validate the digital-root model or identify a password; isolated matching rows are insufficient.',
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: ciphertext-only structural prediction; no decryption or arbitrary password derivation'},
 limitations:'Does not rule out another DBBI/ciphertext relation. Another checksum, selector or grouping needs its own independent rule; these failed predictions do not justify searching alternatives automatically. No solution confirmed or worker changes.'
},null,2));
