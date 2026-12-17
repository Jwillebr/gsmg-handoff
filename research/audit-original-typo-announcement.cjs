// S151: corroborate a scoped historical correction in a second chat, not by ID join.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/original-typo-announcement-S151.json',generator=digest(fs.readFileSync(__filename));
const mainPath='.gsmg-private/sources/telegram-puzzle-2026-09-13.json',publicPath='.gsmg-private/sources/community-export-S148.json';
const mainRaw=fs.readFileSync(mainPath),publicRaw=fs.readFileSync(publicPath),main=JSON.parse(mainRaw),other=JSON.parse(publicRaw);
assert.equal(digest(mainRaw),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');assert.equal(digest(publicRaw),'c9775f08dd1e7fde8f554e0eb5da819f5ac079b2a8aa4f3828d9065ead18b851');assert.notEqual(main.id,other.id);
const priorRaw=fs.readFileSync('research/earliest-hint-S57.json'),prior=JSON.parse(priorRaw);
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.priorArtifactSha256,digest(priorRaw));console.log('S151 complete; repeat skipped.');process.exit(0);}
const flat=t=>typeof t==='string'?t:(t||[]).map(x=>typeof x==='string'?x:x.text||'').join('');
const old=main.messages.find(m=>m.id===867);assert.equal(digest(flat(old.text)),prior.context.find(m=>m.id===867).textSha256);assert.ok(old.edited_unixtime);
const phrase='giveit = givetit',creator=other.messages.filter(m=>m.from_id==='user9815232'),matches=creator.filter(m=>flat(m.text).includes(phrase)).sort((a,b)=>Number(a.date_unixtime)-Number(b.date_unixtime));
assert.equal(matches[0].id,31990);assert.ok(matches.some(m=>m.id===35284));assert.ok(matches.some(m=>m.id===36714));assert.ok(matches.every(m=>!m.edited_unixtime));
const earliest=matches[0];assert.match(flat(earliest.text),/mistake in phase III/);assert.match(flat(earliest.text),/add 1 extra character between the 3 answers/);assert.match(flat(earliest.text),/hint for phase3: giveit = givetit/);
const a='giveit',b='givetit',insertions=[];for(let i=0;i<=a.length;i++)if(a.slice(0,i)+'t'+a.slice(i)===b)insertions.push(i);assert.deepEqual(insertions,[4]);
const iso=t=>t?new Date(Number(t)*1000).toISOString():null;
const record=(m,chat)=>({chatId:chat.id,id:m.id,author:m.from_id,createdUtc:iso(m.date_unixtime),editedUtc:iso(m.edited_unixtime),replyTo:m.reply_to_message_id??null,textSha256:digest(flat(m.text))});
const py=spawnSync('py',['-c',String.raw`import sys,json
d=json.load(open(sys.argv[1],encoding='utf-8'))
def f(m):
 t=m['text'];return t if isinstance(t,str) else ''.join(x if isinstance(x,str) else x.get('text','') for x in t)
cs=[m for m in d['messages'] if m.get('from_id')=='user9815232']; ms=sorted([m for m in cs if 'giveit = givetit' in f(m)],key=lambda m:int(m['date_unixtime']))
print(json.dumps(dict(creatorRecords=len(cs),matches=[m['id'] for m in ms],allWithoutEditMetadata=all(not m.get('edited_unixtime') for m in ms),insertionPositions=[i for i in range(7) if 'giveit'[:i]+'t'+'giveit'[i:]=='givetit'])))`,publicPath],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{creatorRecords:creator.length,matches:matches.map(m=>m.id),allWithoutEditMetadata:true,insertionPositions:insertions});
const report={id:'S151-2026-12-17',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,priorArtifactSha256:digest(priorRaw),
 sources:{mainUrl:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json',mainRetrieved:'2026-11-28',mainSha256:digest(mainRaw),publicUrl:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/CommunityGroup_2026-09-10_result.json',publicRetrieved:'2026-12-17',publicSha256:digest(publicRaw)},
 hypothesis:'An unedited creator-attributed public-chat announcement corroborates the historical correction wording earlier than the edited main-chat copy can alone establish.',
 results:{editedMainCopy:record(old,main),publicCreatorRecordsScanned:creator.length,uneditedPublicOccurrences:matches.map(m=>record(m,other)),earliestPublicOccurrence:record(earliest,other),exactCorrection:phrase,uniqueLiteralInsertion:{character:'t',zeroBasedPosition:4},scopeExplicitlyPhaseIIIThreeAnswers:true,independentPythonMatches:true},
 method:'Search only exact correction text in creator-attributed records of the separately identified public chat; verify metadata and earliest body scope. Match wording/author identity, never message IDs across chats. Compare main record with S57 hash and independently repeat the extraction and insertion relation in Python.',
 counts:{publicCreatorRecords:creator.length,publicCorrectionRecords:matches.length,literalInsertionRelations:1,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Both exports are secondary records, not independent identity authentication or complete edit histories. Unedited metadata corroborates recorded circulation but is not a signed timestamp. This scopes one historical Phase-III correction; it does not select the later first-hint referent, authorize arbitrary typo repair or define how to change current accepted passwords/ciphertexts. No correction is applied to any puzzle material.',
 next:'Use the public May-2019 announcement to document this specific historical correction and its scope. Do not repeat its census, promote it into the final endpoint rule, or generate typo/password variants without new evidence.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
