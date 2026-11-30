// S33: does DBBI's signed total extend to an ordered grouping relation with original-grid bit counts?
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const read=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f),'utf8').replace(/^\uFEFF/,''));
const root=path.resolve(__dirname,'..','.gsmg-private','sources');
const html=fs.readFileSync(path.join(root,'salphaseion-2026-11-27.html'));
assert.equal(digest(html),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {dbbi}=extract(html.toString('utf8'));
const grid=read('original-grid-2026-11-27.json'),s3=read('marker-alignment-S3.json'),parses=read('prime-parser-S2.json');
assert.equal(digest(dbbi),s3.dbbiSha256);assert.equal(digest(dbbi),parses.dbbiSha256);
const image=fs.readFileSync(path.join(root,'grid-live-2026-11-27.png'));
assert.equal(digest(image),grid.imageSha256);assert.equal(grid.imageSha256,s3.gridImageSha256);
function partitions(values,targets){
 const prefix=[0];for(const value of values)prefix.push(prefix.at(-1)+value);
 let ways=Array(prefix.length).fill(0n);ways[0]=1n;let firstImpossibleTarget=null;
 for(const [j,target] of targets.entries()){
  const next=Array(prefix.length).fill(0n);
  for(let i=1;i<prefix.length;i++)for(let k=0;k<i;k++)if(prefix[i]-prefix[k]===target)next[i]+=ways[k];
  if(firstImpossibleTarget===null&&next.every(x=>x===0n))firstImpossibleTarget=j+1;
  ways=next;
 }
 return {count:ways.at(-1).toString(),firstImpossibleTargetOneBased:firstImpossibleTarget};
}
assert.equal(partitions([1,2,1,1,1],[3,3]).count,'1');
assert.equal(partitions([1,0,1],[1,1]).count,'2');
assert.equal(partitions([4,-2,1,2],[2,3]).count,'1');
assert.equal(partitions([1,1,1],[1,3]).count,'0');
const countOnes=text=>[...text].filter(c=>c==='1'||c==='B').length;
const targets=[{name:'original-image-rows',values:grid.rows.map(countOnes)},
 {name:'original-image-columns',values:Array.from({length:14},(_,c)=>countOnes(grid.rows.map(r=>r[c]).join('')))},
 {name:'decoded-url-byte-popcounts',values:[...Buffer.from(s3.recoveredUrl,'ascii')].map(b=>b.toString(2).replace(/0/g,'').length)}];
for(const target of targets)assert.equal(target.values.reduce((a,b)=>a+b,0),101);
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
const choose=(n,k)=>{let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-k+i)/BigInt(i);return x.toString();};
const results=[];
for(const model of s3.numericModels){
 const parsed=parses.solutions.find(p=>p.cells===model.cells);assert.ok(parsed);assert.equal(parsed.tokens.join(''),dbbi);
 const values=parsed.tokens.map((token,i)=>prime(i+1)?(token==='be'?i+1:-(i+1)):token.charCodeAt(0)-96);
 assert.deepEqual(values,model.values);
 for(const target of targets){
  const result=partitions(values,target.values);assert.equal(result.count,'0');
  results.push({cells:model.cells,target:target.name,groups:target.values.length,sourceTotal:model.total,targetTotal:101,totalConserved:model.total===101,possibleBoundaryPlacements:choose(values.length-1,target.values.length-1),...result});
 }
}
console.log(JSON.stringify({id:'S33-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{pageUrl:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27',pageSha256:digest(html),dbbiSha256:digest(dbbi),imageUrl:grid.source,imageRetrieved:grid.fetchedDate,imageSha256:digest(image),s3ArtifactSha256:digest(fs.readFileSync(path.join(__dirname,'marker-alignment-S3.json')))},
 hypothesis:'S3 signed 84-cell DBBI sums to the grid one-bit total 101. Test the stronger prediction that contiguous nonempty groups of its addends reproduce original image row counts, column counts, or ordered URL-byte popcounts.',
 method:'Dynamic programming counts ALL contiguous partitions with the specified target sums. Preserve source order and consume every addend exactly once. No fixed matrix reshape, reordering, sign changes, overlapping windows or discarded tokens.',
 controls:'Hand-derived unique, ambiguous, signed and impossible partition fixtures all passed',targets,results,
 conclusion:'No complete partition exists for either parse and any of the three source-derived count sequences. Scalar total equality alone does not extend to this ordered contiguous-sum model.',
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: independent structural prediction before proposing new matrix-sum passwords'},
 limitations:'Does not disprove every DBBI/grid relation or imply the total match is random. Noncontiguous grouping, reordering or another operator would require an independent rule. No solution confirmed; worker inputs unchanged.'
},null,2));
