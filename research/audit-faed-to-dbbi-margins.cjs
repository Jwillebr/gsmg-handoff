// S86: necessary forward-payload condition for a matrixsumlist generation model.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
const parsed=read('research/prime-parser-S2.json');
assert.equal(digest(page),parsed.sourceUtf8Sha256);
const {dbbi,faed}=extract(page.toString('utf8'));
assert.equal(digest(dbbi),parsed.dbbiSha256);
assert.equal(digest(faed),'066191b4aafc114fbca7f0d168382f40129c4ff18490375b689741081d5ef3c2');
const digits=t=>[...t].map(c=>String(c.charCodeAt(0)-96)).join('');
const values=[...faed].map(c=>c.charCodeAt(0)-96);
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
function sums(data,width){
  assert.equal(data.length%width,0);const height=data.length/width;
  const rows=Array.from({length:height},(_,r)=>data.slice(r*width,(r+1)*width).reduce((a,b)=>a+b,0));
  const columns=Array.from({length:width},(_,c)=>Array.from({length:height},(_,r)=>data[r*width+c]).reduce((a,b)=>a+b,0));
  const directRows=Array(height).fill(0),directCols=Array(width).fill(0);
  for(let i=0;i<data.length;i++){directRows[Math.floor(i/width)]+=data[i];directCols[i%width]+=data[i];}
  assert.deepEqual(rows,directRows);assert.deepEqual(columns,directCols);
  return {rows,columns};
}
function insert(payload,tokens){
  if(!/^[1-9]+$/.test(payload))return null;
  let k=0,result='';
  for(let i=0;i<tokens.length;i++){
    if(prime(i+1))result+=tokens[i];
    else {if(k>=payload.length)return null;result+=String.fromCharCode(96+Number(payload[k++]));}
  }
  return k===payload.length?result:null;
}
assert.deepEqual(sums([1,2,3,4],2),{rows:[3,7],columns:[4,6]});
assert.equal(insert(sums([1,2,3,4],2).rows.join(''),['c','be','b','g']),'cbebg');
assert.notEqual(insert('38',['c','be','b','g']),'cbebg');
const targets=parsed.solutions.map(s=>{
  assert.equal(s.tokens.join(''),dbbi);
  const payload=digits(s.tokens.filter((_,i)=>!prime(i+1)));
  assert.equal(insert(payload,s.tokens),dbbi);
  const mutation=payload.slice(0,-1)+(payload.endsWith('1')?'2':'1');
  assert.notEqual(insert(mutation,s.tokens),dbbi);
  return {cells:s.cells,tokens:s.tokens,payload};
});
let rectangles=0;const records=[],materials=new Set();
for(let width=1;width<=values.length;width++){
  if(values.length%width)continue;rectangles++;
  const {rows,columns}=sums(values,width);
  for(const [order,list] of [['rows',rows],['columns',columns],['rows-columns',[...rows,...columns]],['columns-rows',[...columns,...rows]]]){
    for(const reverse of [false,true]){
      const ordered=reverse?[...list].reverse():list,material=ordered.join('');materials.add(material);
      const checks=targets.map(t=>({cells:t.cells,targetDigits:t.payload.length,
        lengthMatches:material.length===t.payload.length,exactPayloadMatch:material===t.payload,
        fullFieldForwardMatch:insert(material,t.tokens)===dbbi}));
      records.push({width,height:values.length/width,order,reverse,sumCount:list.length,
        serializedLength:material.length,containsZero:material.includes('0'),sha256:digest(material),checks});
    }
  }
}
const dir='.gsmg-private/faed-to-dbbi-S86';fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(`${dir}/comparisons.json`,JSON.stringify(records,null,2));
const claimRaw=fs.readFileSync('.gsmg-private/sources/dbbi-forward-validation-manifest-S86.json');
console.log(JSON.stringify({id:'S86-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),pageSha256:digest(page),dbbiSha256:digest(dbbi),faedSha256:digest(faed),
  parserArtifactSha256:digest(fs.readFileSync('research/prime-parser-S2.json')),communityManifestSha256:digest(claimRaw),
  sources:{page:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27; verified cache reused',
    proposal:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/runs/2026-09-14_dbbi_forward_validation/manifest.json',proposalRetrieved:'2026-12-04 UTC'},
  hypothesis:'FAED a-i=1..9 matrix margins, serialized as ordinary decimal digits, supply the ordinary DBBI payload before insertion of prime markers.',
  scope:'One source representation; all exact row-major factor rectangles; rows, columns, rows-then-columns, columns-then-rows; each whole sum list forward/reversed; unpadded decimal serialization; complete-field equality only.',
  controls:{independentMarginIndexingForEveryRectangle:true,handDerivedPlantedForwardFixture:true,
    plantedTerminalMutationRejected:true,actualPayloadsReconstructOriginal:true,actualPayloadTerminalMutationsRejected:true},
  counts:{rectangles,orderedModels:records.length,distinctSerializedLists:materials.size,targetPayloads:targets.map(t=>({cells:t.cells,digits:t.payload.length,sha256:digest(t.payload)})),
    matchingLengthComparisons:records.reduce((n,r)=>n+r.checks.filter(c=>c.lengthMatches).length,0),
    exactPayloadComparisons:records.reduce((n,r)=>n+r.checks.filter(c=>c.exactPayloadMatch).length,0),
    completeForwardMatches:records.reduce((n,r)=>n+r.checks.filter(c=>c.fullFieldForwardMatch).length,0)},
  matchingLengthModels:records.filter(r=>r.checks.some(c=>c.lengthMatches)),
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; exact numerical forward-model check',targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'Markers are copied from each observed parse solely to test a favorable necessary ordinary-payload condition; this does not independently predict marker signs. No archive code executed. Does not cover modular sums, padding, selected margins, transpositions, whole-integer byte representations, or other digit mappings. No partial substring or output-format success is accepted.',
  next:'Use the reported complete-field result only for this model. Do not repair margins with offsets/padding or expand representations without a separate source constraint.'
},null,2));
