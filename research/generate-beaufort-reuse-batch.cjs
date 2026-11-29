// L8: reuse exactly the newly reproduced historical Beaufort key on the two source letter runs.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const root=path.resolve(__dirname,'..'),priv=path.join(root,'.gsmg-private');
const source=fs.readFileSync(path.join(priv,'sources','salphaseion-2026-11-27.html'));
assert.equal(digest(source),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const historical=fs.readFileSync(path.join(priv,'phase32-S21','beaufort-cipher.bin'),'ascii').toUpperCase();
const knownPlain=fs.readFileSync(path.join(priv,'phase32-S21','beaufort-plaintext.txt'),'ascii');
assert.equal(digest(knownPlain),'56c43a300e28b86bb43b8dcbae74c43c76bde90b3e1190620fb656f2c94b2241');
const key='THEMATRIXHASYOU';
const decode=text=>[...text.toUpperCase()].map((c,i)=>String.fromCharCode(65+(key.charCodeAt(i%key.length)-c.charCodeAt(0)+26)%26)).join('');
assert.equal(decode(historical),knownPlain);
assert.equal(decode(knownPlain),historical);
const {dbbi,faed}=extract(source.toString('utf8'));
const oldFiles=['research/candidates-L1.txt','research/candidates-L2.txt','research/candidates-L3.txt','research/candidates-L4.txt','.gsmg-private/bifid-L5/candidates.txt','.gsmg-private/vic-L6/candidates.txt','.gsmg-private/zeroed-L7/candidates.txt'];
const prior=new Set(oldFiles.flatMap(f=>fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean)));
const candidates=new Set(),materials=[];let duplicateProposals=0;
for(const [name,text] of [['dbbi',dbbi],['faed',faed]]){
 const transformed=decode(text);
 materials.push({name,inputLength:text.length,inputSha256:digest(text),outputLength:transformed.length,outputSha256:digest(transformed),
  explanatoryClueMatches:['PASSWORD','PRIVATEKEY','BITCOIN','MATRIX','ENTER','HALF','HASH','GSMG'].filter(s=>transformed.includes(s))});
 for(const form of [transformed,transformed.toLowerCase()])for(const password of [form,digest(form)]){
  if(prior.has(password)){duplicateProposals++;continue;}candidates.add(password);
 }
}
const output=[...candidates].sort().join('\n')+'\n';
const outDir=path.join(priv,'beaufort-L8');fs.mkdirSync(outDir,{recursive:true});fs.writeFileSync(path.join(outDir,'candidates.txt'),output);
console.log(JSON.stringify({id:'L8-2026-11-29',generatedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),sourcePageSha256:digest(source),
 rationale:'Test exact reuse of a demonstrated upstream layer, now independently reproduced in S21, before inventing a new cipher/key. Reuse on DBBI/FAED remains a hypothesis.',
 method:'Standard Beaufort P=(K-C) mod26, A=0; key THEMATRIXHASYOU, reset at start of each full run; no byte transcoding of already-ASCII letters, no key/period search, reversal or partial-run slicing',
 positiveControl:{historicalCipherSha256:digest(historical.toLowerCase()),knownPlainSha256:digest(knownPlain),exactMatch:true,involutionMatch:true},
 materials,variants:'Each complete transformed run, uppercase/lowercase, raw or ASCII SHA256 hex',
 priorBatchesChecked:oldFiles,priorDistinctCandidates:prior.size,duplicateProposalsSkipped:duplicateProposals,
 candidates:candidates.size,candidateSha256:digest(output),candidateLocation:'.gsmg-private/beaufort-L8/candidates.txt',
 limitation:'Alphabetic output alone supplies no plaintext evidence. Validate only by strict-padding target decryptions plus meaningful structure and independent reproduction. No new solved layer or source instruction to reuse this key is asserted.'
},null,2));
