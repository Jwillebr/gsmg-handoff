// S34/L12: test direct ASCII sums of every factor rectangle of the run immediately after matrixsumlist.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const root=path.resolve(__dirname,'..'),priv=path.join(root,'.gsmg-private');
const html=fs.readFileSync(path.join(priv,'sources','salphaseion-2026-11-27.html'));
assert.equal(digest(html),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {faed}=extract(html.toString('utf8'));
assert.equal(digest(faed),'066191b4aafc114fbca7f0d168382f40129c4ff18490375b689741081d5ef3c2');
const values=[...faed].map(c=>c.charCodeAt(0)-96);assert.equal(values.length,570);
function sums(a,h,w){
 assert.equal(a.length,h*w);
 return {rows:Array.from({length:h},(_,r)=>a.slice(r*w,(r+1)*w).reduce((x,y)=>x+y,0)),columns:Array.from({length:w},(_,c)=>Array.from({length:h},(_,r)=>a[r*w+c]).reduce((x,y)=>x+y,0))};
}
assert.deepEqual(sums([1,2,3,4,5,6],2,3),{rows:[6,15],columns:[5,7,9]});
const total=values.reduce((a,b)=>a+b,0);assert.equal(total,3079);
const directory=path.join(priv,'faed-rectangle-L12');fs.mkdirSync(directory,{recursive:true});
const models=[],candidates=new Set();
for(let height=1;height<=values.length;height++)if(values.length%height===0){
 const width=values.length/height;
 for(const [axis,list] of Object.entries(sums(values,height,width))){
  assert.equal(list.reduce((a,b)=>a+b,0),total);
  const printableAscii=list.every(n=>n>=32&&n<=126);
  const record={height,width,axis,outputLength:list.length,min:Math.min(...list),max:Math.max(...list),sumListSha256:digest(JSON.stringify(list)),printableAscii};
  if(printableAscii){
   const bytes=Buffer.from(list),text=bytes.toString('ascii');record.outputSha256=digest(bytes);
   fs.writeFileSync(path.join(directory,`${height}x${width}-${axis}.bin`),bytes);
   for(const form of new Set([text,text.toUpperCase(),text.toLowerCase()])){candidates.add(form);candidates.add(digest(form));}
  }
  models.push(record);
 }
}
assert.equal(models.length,32);assert.equal(models.filter(m=>m.printableAscii).length,5);
const oldFiles=['research/candidates-L1.txt','research/candidates-L2.txt','research/candidates-L3.txt','research/candidates-L4.txt','.gsmg-private/bifid-L5/candidates.txt','.gsmg-private/vic-L6/candidates.txt','.gsmg-private/zeroed-L7/candidates.txt','.gsmg-private/beaufort-L8/candidates.txt','.gsmg-private/first-piece-L9/candidates.txt','.gsmg-private/prime-grid-L10/candidates.txt','.gsmg-private/stripped-L11/candidates.txt'];
let duplicates=0;for(const f of oldFiles)for(const line of fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'').split(/\r?\n/))if(candidates.delete(line))duplicates++;
const output=[...candidates].sort().join('\n')+'\n';fs.writeFileSync(path.join(directory,'candidates.txt'),output);
console.log(JSON.stringify({id:'S34-L12-2026-11-29',generatedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{url:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',retrieved:'2026-11-27',htmlSha256:digest(html),faedSha256:digest(faed)},
 hypothesis:'matrixsumlist immediately precedes FAED in the source. Treat the following numeric run as a matrix, sum its rows/columns, and test direct ASCII byte codes. This is a new data object, not L3 DBBI sums or L10 original-image sums.',
 definedFamily:'a-i=1..9, complete 570-cell run, row-major rectangles for ALL 16 exact factor heights including degenerate vectors, both axes. No padding, discarded tail, transposition search, modulo reduction, ASCII shifts or numeric-list passwords.',
 total,models,
 passwordRepresentations:'Only wholly printable ASCII sum vectors; full original/uppercase/lowercase strings, each raw or one SHA256 ASCII-hex. Printable alone is not plaintext evidence; AES gate is required.',
 priorCandidateFiles:oldFiles,duplicateProposalsRemoved:duplicates,candidates:candidates.size,candidateSha256:digest(output),candidateLocation:'.gsmg-private/faed-rectangle-L12/candidates.txt',
 limitations:'The source does not specify these dimensions or direct ASCII interpretation. Factor enumeration is a bounded hypothesis test, not an endorsed recipe. Nonprintable outputs were rejected rather than repaired. Possible transformed text remains local until a real solution is verified.'
},null,2));
