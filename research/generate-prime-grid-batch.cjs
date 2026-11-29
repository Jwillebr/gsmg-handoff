// L10: original grid geometry, prime-weighted coloured cells, fixed S3 sign convention.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..'),priv=path.join(root,'.gsmg-private');
const read=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f),'utf8').replace(/^\uFEFF/,''));
const grid=read('original-grid-2026-11-27.json'),s3=read('marker-alignment-S3.json');
const image=fs.readFileSync(path.join(priv,'sources','grid-live-2026-11-27.png'));
assert.equal(digest(image),'5e8d84b88f8f829428df5d2a8bf36c7268346f169b799ac7570b6223990d204f');
assert.equal(grid.imageSha256,digest(image));assert.equal(s3.gridImageSha256,digest(image));
const hint=fs.readFileSync(path.join(priv,'source-hints','message-8446-decoded.txt'));
assert.equal(digest(hint),'d13afe77dd6969a438e2020cc3df22e0e7d589ae88196caa9162c9168e25a018');
assert.ok(hint.toString().startsWith('yellowblueprimesmatrixsumlist'));
const values=grid.rows.map(r=>[...r].map(c=>c==='1'?1:0));
assert.equal(values.length,14);assert.ok(values.every(r=>r.length===14));
const primes=[];for(let n=2;primes.length<24;n++){let prime=true;for(let k=2;k*k<=n;k++)if(n%k===0){prime=false;break;}if(prime)primes.push(n);}
assert.deepEqual(primes,s3.primes);
assert.equal(s3.markers.length,24);
let blueWeight=0,yellowWeight=0;
for(const [i,m] of s3.markers.entries()){
 assert.ok(['B','Y'].includes(m.kind));assert.equal(grid.rows[m.row-1][m.col-1],m.kind);
 values[m.row-1][m.col-1]=(m.kind==='B'?-1:1)*primes[i];
 if(m.kind==='B')blueWeight+=primes[i];else yellowWeight+=primes[i];
}
assert.equal(blueWeight,484);assert.equal(yellowWeight,479);
const rows=values.map(r=>r.reduce((a,b)=>a+b,0));
const columns=Array.from({length:14},(_,c)=>values.reduce((sum,r)=>sum+r[c],0));
const blackCells=grid.rows.join('').split('').filter(x=>x==='1').length;
assert.equal(blackCells,86);assert.equal(rows.reduce((a,b)=>a+b,0),81);assert.equal(columns.reduce((a,b)=>a+b,0),81);
const oldFiles=['research/candidates-L1.txt','research/candidates-L2.txt','research/candidates-L3.txt','research/candidates-L4.txt','.gsmg-private/bifid-L5/candidates.txt','.gsmg-private/vic-L6/candidates.txt','.gsmg-private/zeroed-L7/candidates.txt','.gsmg-private/beaufort-L8/candidates.txt','.gsmg-private/first-piece-L9/candidates.txt'];
const prior=new Set(oldFiles.flatMap(f=>fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean)));
const proposals=[],materials=[];
for(const [name,list] of [['rows',rows],['columns',columns],['rows-columns',[...rows,...columns]],['columns-rows',[...columns,...rows]]]){
 materials.push({name,values:list});
 for(const separator of ['',','])proposals.push(digest(list.join(separator)));
}
const candidates=[...new Set(proposals)].filter(x=>!prior.has(x)),output=candidates.sort().join('\n')+'\n';
assert.equal(candidates.length,8);
const outDir=path.join(priv,'prime-grid-L10');fs.mkdirSync(outDir,{recursive:true});fs.writeFileSync(path.join(outDir,'candidates.txt'),output);
console.log(JSON.stringify({id:'L10-2026-11-29',generatedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{imageUrl:grid.source,imageRetrieved:grid.fetchedDate,imageSha256:digest(image),hintRecord:8446,hintDecodedSha256:digest(hint),hintExportUrl:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',hintExportRetrieved:'2026-11-28',gridArtifactSha256:digest(fs.readFileSync(path.join(__dirname,'original-grid-2026-11-27.json'))),markerArtifactSha256:digest(fs.readFileSync(path.join(__dirname,'marker-alignment-S3.json')))},
 model:'Keep original 14x14 positions; uncoloured black=1, white/near-white=0; replace each coloured cell by its ordinal prime in the demonstrated URL spiral, blue negative and yellow positive as in S3. No DBBI reshape, colour inversion or image-cell mutation.',
 rationale:'S23 supports returning to the initial piece; the independently decoded hint starts yellowblueprimesmatrixsumlist. Test a specific prime-valued grid, distinct from inherited binary sums and L3 signed DBBI 6x14 sums.',
 counts:{blackCells,colouredCells:24,blueWeight,yellowWeight,total:81},materials,
 variants:'Four signed-decimal lists (rows, columns, rows-columns, columns-rows), concatenate or comma delimit, then exactly one SHA256 to ASCII hex; no raw/mod26/extra-separator variants',
 candidates:candidates.length,duplicateProposalsSkipped:proposals.length-candidates.length,priorCandidateFiles:oldFiles,candidateSha256:digest(output),candidateLocation:'.gsmg-private/prime-grid-L10/candidates.txt',
 limitations:'Prime assignment and sign convention remain hypotheses. Source does not explicitly state this operation. Negative gates reject only the eight exact password models; arithmetic agreement is not a solution.'
},null,2));
