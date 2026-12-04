// S82/L18: one conditional seven-row sum-list password, no dimension/format sweep.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest,loadTargets,parseEnvelope,decrypt,assess}=require('./tester.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const {extract}=require('./audit-live-page.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const core=fs.readFileSync('research/tester.cjs');
assert.equal(digest(core),'442c49ef658688c5ce78d5908869d5c46c91025345338b48b014ead593422dd5');
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
const parsed=read('research/prime-parser-S2.json'),alignment=read('research/marker-alignment-S3.json');
const relation=read('research/architect-marker-counts-S81.json');
assert.equal(digest(page),parsed.sourceUtf8Sha256);
const {dbbi}=extract(page.toString('utf8')),seed=parsed.solutions.find(s=>s.cells===84);
assert.equal(seed.tokens.join(''),dbbi);assert.equal(digest(dbbi),relation.dbbiSha256);
assert.ok(relation.results.find(r=>r.cells===84).numeralTupleMatches);
const markers=new Set(seed.markers.map(m=>m.position));
const values=seed.tokens.map((t,i)=>markers.has(i+1)?(t==='be'?i+1:-(i+1)):t.charCodeAt(0)-96);
assert.deepEqual(values,alignment.numericModels.find(s=>s.cells===84).values);
const rows=7,width=12;
const sums=Array.from({length:rows},(_,i)=>values.slice(i*width,(i+1)*width).reduce((a,b)=>a+b,0));
const independent=Array(rows).fill(0);
values.forEach((v,i)=>independent[Math.floor(i/width)]+=v);
assert.deepEqual(sums,independent);assert.equal(sums.reduce((a,b)=>a+b,0),101);
const material=sums.join(''),proposal=digest(material);
const priorPaths=[1,2,3,4].map(n=>`research/candidates-L${n}.txt`).concat([
  'bifid-L5','vic-L6','zeroed-L7','beaufort-L8','first-piece-L9','prime-grid-L10',
  'stripped-L11','faed-rectangle-L12','faed-zero-L13','bifid-radix9-L14'
].map(p=>`.gsmg-private/${p}/candidates.txt`));
const previous=new Set(),priorInputs=[];
for(let i=0;i<priorPaths.length;i++){
  const p=priorPaths[i],b=fs.readFileSync(p),old=read(`research/checkpoint-L${i+1}.json`);
  assert.ok(old.complete);assert.equal(digest(b),old.manifest.inputSha256);
  priorInputs.push({batch:i+1,inputSha256:digest(b)});
  b.toString('utf8').replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean).forEach(c=>previous.add(c));
}
assert.ok(read('research/checkpoint-L15.json').complete);
for(const [batch,folder] of [[16,'terminal-L16'],[17,'zero-matrix-L17']]){
  const b=fs.readFileSync(`.gsmg-private/${folder}/candidates.txt`),old=read(`research/checkpoint-L${batch}.json`);
  assert.ok(old.complete);assert.equal(digest(b),old.manifest.inputSha256);
  priorInputs.push({batch,inputSha256:digest(b)});
  b.toString('utf8').split(/\r?\n/).filter(Boolean).forEach(c=>previous.add(c));
}
assert.equal(previous.size,621);
const passwords=previous.has(proposal)?[]:[proposal],directory='.gsmg-private/seven-rows-L18';
fs.mkdirSync(directory,{recursive:true});
fs.writeFileSync(`${directory}/material.json`,JSON.stringify({sums,material},null,2));
const input=passwords.length?passwords.join('\n')+'\n':'';
fs.writeFileSync(`${directory}/candidates.txt`,input);
const targets=loadTargets(),full=targets.find(t=>t.name==='salphaseion');
targets.push({name:'salphaseion-prefix',...parseEnvelope(full.raw.subarray(0,48))});
const manifest={id:'L18-seven-row-sum',generatorSha256:digest(fs.readFileSync(__filename)),
  coreTesterSha256:digest(core),keyInspectorSha256:digest(fs.readFileSync('research/key-material.cjs')),
  sourcePageSha256:digest(page),dbbiSha256:digest(dbbi),
  relationArtifactSha256:digest(fs.readFileSync('research/architect-marker-counts-S81.json')),
  alignmentArtifactSha256:digest(fs.readFileSync('research/marker-alignment-S3.json')),
  model:'Keep the S3 signed 84-cell vector, row-major 7x12. Concatenate the seven signed decimal row sums without separators, then one SHA256 to ASCII lowercase hex as the EVP password.',
  rationale:'Conditional use of the authenticated seven-password numeral plus matrixsumlist; seven rows are a hypothesis, not an explicit source layout. Distinct from L3 6x14 and L17 zeroed/direct-ASCII matrices.',
  dimensions:{rows,width},sum:101,rowSumsSha256:digest(JSON.stringify(sums)),materialSha256:digest(material),
  priorDistinctCandidates:previous.size,priorInputs,proposedPasswords:1,duplicatesRemoved:1-passwords.length,
  uniqueCandidates:passwords.length,inputSha256:digest(input),digests:['sha256','md5'],
  targets:targets.map(t=>({name:t.name,envelopeSha256:t.sha256}))};
const manifestHash=digest(JSON.stringify(manifest)),checkpoint='research/checkpoint-L18.json';
let state={manifest,manifestHash,next:0,decryptions:0,validPadding:0,reviewCandidates:0,
  independentlyVerified:0,structuredKeyCandidates:0,puzzleMatches:0,complete:false};
if(fs.existsSync(checkpoint)){state=read(checkpoint);assert.equal(state.manifestHash,manifestHash);}
for(let i=state.next;i<passwords.length;i++){
  for(const target of targets)for(const md of manifest.digests){
    const password=passwords[i],plain=decrypt(target,Buffer.from(password,'utf8'),md);
    state.decryptions++;if(plain===null)continue;
    const assessment=assess(plain),keys=inspectPlaintext(plain);
    const r=spawnSync('C:\\Program Files\\Git\\usr\\bin\\openssl.exe',
      ['enc','-aes-256-cbc','-d','-md',md,'-pass','env:GSMG_VERIFY_PASSWORD'],
      {input:target.raw,env:{...process.env,GSMG_VERIFY_PASSWORD:password}});
    assert.equal(r.status,0);assert.ok(r.stdout.equals(plain));
    fs.writeFileSync(`${directory}/${i}-${target.name}-${md}.json`,JSON.stringify({password,plaintextBase64:plain.toString('base64'),assessment,keys},null,2));
    state.validPadding++;state.independentlyVerified++;if(assessment.review)state.reviewCandidates++;
    state.structuredKeyCandidates+=keys.structuredKeyCandidates;state.puzzleMatches+=keys.puzzleMatches;
  }
  state.next=i+1;fs.writeFileSync(checkpoint+'.tmp',JSON.stringify(state,null,2)+'\n');fs.renameSync(checkpoint+'.tmp',checkpoint);
}
state.complete=true;state.updatedAt=new Date().toISOString();
fs.writeFileSync(checkpoint,JSON.stringify(state,null,2)+'\n');
console.log(JSON.stringify(state,null,2));
