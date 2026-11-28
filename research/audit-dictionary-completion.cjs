// S8: reconstruct v1's attempt counts from exact input snapshots; no AES rerun.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const root=path.resolve(__dirname,'..');
const workerDir=path.join(process.env.USERPROFILE,'Downloads','Worker data');
const script=fs.readFileSync(path.join(root,'gsmg_worker.ps1'));
const activeScript=fs.readFileSync(path.join(workerDir,'gsmg_worker.ps1'));
const words=fs.readFileSync(path.join(workerDir,'wordlist.txt'));
const repoWords=fs.readFileSync(path.join(root,'wordlist.txt'));
const log=fs.readFileSync(path.join(workerDir,'progress.log'),'utf8');
const normalize=bytes=>bytes.toString('utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').trimEnd();
function array(name){
 const match=script.toString('utf8').match(new RegExp('\\$'+name+'\\s*=\\s*@\\(([\\s\\S]*?)\\)'));
 if(!match)throw new Error('Array missing: '+name);
 const values=[...match[1].matchAll(/"([^"\r\n]*)"/g)].map(m=>m[1]);
 if(match[1].replace(/"[^"\r\n]*"/g,'').replace(/[\s,]/g,''))throw new Error('Unsupported array syntax');
 if(new Set(values.map(s=>s.toLowerCase())).size!==values.length)throw new Error('Case-insensitive duplicate tokens need separate accounting');
 return values;
}
function variants(p){
 const result=new Set();
 for(const f of [p,p.toLowerCase(),p.toUpperCase(),p.replace(/\s/g,''),p.replace(/\s/g,'').toLowerCase()]){
  if(f){result.add(f);result.add(digest(f));}
 }
 return result.size;
}
assert.equal(variants('abc'),4);assert.equal(variants('123'),2);assert.equal(variants('a b'),6);
const tokens=array('TOK'),core=array('core'),targets=loadTargets();
const singles=tokens.reduce((sum,s)=>sum+variants(s),0)*targets.length;
const pairs=tokens.length*(tokens.length-1)*2*targets.length;
const triples=core.length*(core.length-1)*(core.length-2)*2*targets.length;
const lines=normalize(words).split('\n');
let candidateLines=0,blankLines=0,commentLines=0,variantCount=0;
const histogram={};
const started=Date.now();
for(const raw of lines){
 const word=raw.trim();if(!word){blankLines++;continue;}if(word.startsWith('#')){commentLines++;continue;}
 candidateLines++;const n=variants(word);variantCount+=n;histogram[n]=(histogram[n]||0)+1;
}
const expected=singles+pairs+triples+variantCount*targets.length;
const completions=[...log.matchAll(/ALL PHASES COMPLETE, tried=(\d+), NO HIT\. ([^\r\n]+)/g)];
const last=completions.at(-1);if(!last)throw new Error('No v1 completion line');
const done=[...log.matchAll(/wordlist done \((\d+) words\), tried=(\d+) ([^\r\n]+)/g)].at(-1);
const activeBlobs=[...activeScript.toString('utf8').matchAll(/"(cosmic|salphaseion|phase32end)"\s*=\s*"([A-Za-z0-9+/=]+)"/g)]
 .map(m=>({name:m[1],envelopeSha256:digest(Buffer.from(m[2],'base64'))}));
const activeTargetsMatch=activeBlobs.length===3&&activeBlobs.every(b=>targets.find(t=>t.name===b.name)?.sha256===b.envelopeSha256);
const resumeFile=path.join(workerDir,'resume.txt');
const resumeLine=fs.existsSync(resumeFile)?Number(fs.readFileSync(resumeFile,'utf8').trim()):null;
console.log(JSON.stringify({
 id:'S8-2026-11-28',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 inputs:{repoV1ScriptSha256:digest(script),currentLocalScriptSha256:digest(activeScript),wordlistSha256:digest(words),repoWordlistSha256:digest(repoWords),
  normalizedWordlistsMatch:normalize(words)===normalize(repoWords),scriptVersionsDiffer:normalize(script)!==normalize(activeScript)},
 recipe:{targets:targets.map(t=>({name:t.name,sha256:t.sha256})),tokenCount:tokens.length,coreCount:core.length,singles,pairs,triples,
  wordlistPhysicalLines:lines.length,candidateLines,blankLines,commentLines,variantHistogram:histogram,variantCount,wordlistDecryptions:variantCount*targets.length,totalExpectedDecryptions:expected},
 completion:{logLine:last[0],reportedDecryptions:Number(last[1]),countMatchesExpected:Number(last[1])===expected,
  reportedCandidateLines:done?Number(done[1]):null,candidateLineCountMatches:!!done&&Number(done[1])===candidateLines},
 currentLocalVersion:{resumeHeaderPresent:activeScript.toString('utf8').includes('WORKER v2'),resumeCheckpointPresent:fs.existsSync(resumeFile),resumeLine,
  targetEnvelopesMatchVerifiedRepo:activeTargetsMatch},elapsedMs:Date.now()-started,
 limitations:'Counts are reconstructed against current snapshots, not a tamper-proof per-candidate execution record. No proof inputs stayed fixed throughout the historical run. V1 uses a printable heuristic without PKCS7 validation. No success is inferred from arithmetic agreement; no workers or inputs were changed.'
},null,2));
