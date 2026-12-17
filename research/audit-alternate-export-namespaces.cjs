// S148: prevent false parent recovery by joining IDs from a different Telegram chat.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/alternate-export-namespaces-S148.json',generator=digest(fs.readFileSync(__filename));
const mainPath='.gsmg-private/sources/telegram-puzzle-2026-09-13.json',altPath='.gsmg-private/sources/community-export-S148.json';
const mainRaw=fs.readFileSync(mainPath),altRaw=fs.readFileSync(altPath),main=JSON.parse(mainRaw),alt=JSON.parse(altRaw);
assert.equal(digest(mainRaw),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
assert.equal(digest(altRaw),'c9775f08dd1e7fde8f554e0eb5da819f5ac079b2a8aa4f3828d9065ead18b851');
const blob=crypto.createHash('sha1').update(Buffer.from(`blob ${altRaw.length}\0`)).update(altRaw).digest('hex');assert.equal(blob,'b3346eaafd24f97cd5fbbaefeb33edc313f1afed');
const previousRaw=fs.readFileSync('research/creator-reply-coverage-S147.json'),previous=JSON.parse(previousRaw);
const supplementRaw=fs.readFileSync('.gsmg-private/sources/missing-message-supplement-S148.json'),supplement=JSON.parse(supplementRaw),extras=JSON.parse(supplement.content);
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.inputs.priorArtifactSha256,digest(previousRaw));assert.equal(old.inputs.supplementContentSha256,digest(supplement.content));console.log('S148 complete; repeat skipped.');process.exit(0);}
const mainIds=new Map(main.messages.map(m=>[m.id,m])),altIds=new Map(alt.messages.map(m=>[m.id,m]));assert.equal(altIds.size,alt.messages.length);
const targets=[...new Set(previous.results.unresolvedLineages.map(p=>p.terminal))].sort((a,b)=>a-b);
const flat=t=>typeof t==='string'?t:(t||[]).map(x=>typeof x==='string'?x:x.text||'').join('');
const apparent=targets.filter(i=>altIds.has(i)),supplementMatches=extras.filter(m=>targets.includes(m.id)).map(m=>m.id);
assert.equal(main.id,1166734859);assert.equal(alt.id,1246576180);assert.notEqual(main.id,alt.id);
assert.equal(apparent.length,8);assert.equal(supplementMatches.length,0);
const hint=flat(mainIds.get(5717).text),hintCopies=alt.messages.filter(m=>flat(m.text).includes(hint)).map(m=>m.id);assert.equal(hintCopies.length,0);
const commonIds=main.messages.filter(m=>altIds.has(m.id)).length;
const summary={mainChat:{id:main.id,name:main.name,type:main.type},alternateChat:{id:alt.id,name:alt.name,type:alt.type},mainRecords:main.messages.length,alternateRecords:alt.messages.length,numericIdsSharedAcrossChats:commonIds,missingTargetIds:targets,apparentNumericMatchesFromWrongChat:apparent,supplementRecords:extras.length,supplementMatchingTargetIds:supplementMatches,exact5717BodyCopiesInAlternate:hintCopies,recoveredValidParents:0,mergeAllowed:false};
const py=spawnSync('py',['-c',String.raw`import sys,json
a=json.load(open(sys.argv[1],encoding='utf-8'));b=json.load(open(sys.argv[2],encoding='utf-8'));r=json.load(open(sys.argv[3],encoding='utf-8'));s=json.loads(json.load(open(sys.argv[4],encoding='utf-8'))['content']);d={m['id']:m for m in a['messages']};e={m['id']:m for m in b['messages']};t=sorted(set(x['terminal'] for x in r['results']['unresolvedLineages']))
def f(x):
 z=x['text'];return z if isinstance(z,str) else ''.join(y if isinstance(y,str) else y.get('text','') for y in z)
print(json.dumps(dict(mainChat={k:a[k] for k in ['id','name','type']},alternateChat={k:b[k] for k in ['id','name','type']},mainRecords=len(a['messages']),alternateRecords=len(b['messages']),numericIdsSharedAcrossChats=len(set(d)&set(e)),missingTargetIds=t,apparentNumericMatchesFromWrongChat=[i for i in t if i in e],supplementRecords=len(s),supplementMatchingTargetIds=[m['id'] for m in s if m['id'] in t],exact5717BodyCopiesInAlternate=[m['id'] for m in b['messages'] if f(d[5717]) in f(m)],recoveredValidParents=0,mergeAllowed=a['id']==b['id'])))`,mainPath,altPath,'research/creator-reply-coverage-S147.json','.gsmg-private/sources/missing-message-supplement-S148.json'],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),summary);
const report={id:'S148-2026-12-17',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 sources:{alternateUrl:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/CommunityGroup_2026-09-10_result.json',alternateRetrievedDateUtc:'2026-12-17',alternateSha256:digest(altRaw),alternateGitBlobSha1:blob,alternateBytes:altRaw.length,supplementUrl:supplement.url,supplementRetrievedDateUtc:supplement.retrievedDateUtc,mainRetrievedDate:'2026-11-28'},
 inputs:{mainSha256:digest(mainRaw),priorArtifactSha256:digest(previousRaw),supplementContentSha256:digest(supplement.content)},
 hypothesis:'The alternate public export or its missing-message supplement recovers a referenced question absent from the main puzzle-solvers export.',
 results:{...summary,independentPythonMatches:true},
 method:'Verify downloaded export against repository Git-blob metadata; compare top-level chat identities before any ID join. Use S147 unresolved targets only, inspect numeric collisions and one exact quoted hint-body search, then reject cross-namespace recovery. Independently reproduce all sets/counts in Python. No records are merged or modified.',
 counts:{alternateExportsInspected:1,supplementsInspected:1,missingTargetIds:targets.length,validRecoveredParents:0,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Eight matching integers are not eight recovered questions: message IDs are scoped by chat. The flat supplement lacks a top-level chat identity and contains none of the nine targets anyway. This negative retrieval is limited to these two sources and does not prove a question was deleted or cannot be recovered elsewhere. No adjacent message or secondary analyst paraphrase is substituted.',
 next:'Keep reply references keyed by chat identity plus message ID. The #5715 antecedent is still unresolved; do not repeat these sources or infer its text from a colliding community-chat ID.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(summary));
