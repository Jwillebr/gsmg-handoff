// S149: locate self-contained source evidence rather than invent a missing parent.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/standalone-offline-claim-S149.json',generator=digest(fs.readFileSync(__filename));
const input='.gsmg-private/sources/telegram-puzzle-2026-09-13.json',raw=fs.readFileSync(input);
assert.equal(digest(raw),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const priorRaw=fs.readFileSync('research/creator-reply-coverage-S147.json'),prior=JSON.parse(priorRaw);assert.equal(prior.source.sha256,digest(raw));
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.priorArtifactSha256,digest(priorRaw));console.log('S149 complete; repeat skipped.');process.exit(0);}
const messages=JSON.parse(raw).messages,byId=new Map(messages.map(m=>[m.id,m]));
const flat=t=>typeof t==='string'?t:(t||[]).map(x=>typeof x==='string'?x:x.text||'').join('');
const standalone=byId.get(16624),question=byId.get(9638),response=byId.get(9639);
assert.equal(standalone.from_id,'user9815232');assert.equal(response.from_id,standalone.from_id);
const m=flat(standalone.text).match(/^There's a question multiple people have asked me\. "([^"]+)"\s+(Nope)$/);assert.ok(m);
assert.equal(m[1],'Given the available knowledge, is internet still required to solve it?');
assert.ok(flat(question.text).includes('puzzle would no longer require the Internet'));
assert.ok(flat(response.text).includes("you'll need the internet to claim the prize"));
assert.equal(standalone.reply_to_message_id,undefined);assert.equal(response.reply_to_message_id,undefined);
assert.equal(messages.findIndex(x=>x.id===response.id),messages.findIndex(x=>x.id===question.id)+1);
const iso=t=>t?new Date(Number(t)*1000).toISOString():null;
const record=x=>({id:x.id,author:x.from_id,createdUtc:iso(x.date_unixtime),editedUtc:iso(x.edited_unixtime),replyTo:x.reply_to_message_id??null,textSha256:digest(flat(x.text))});
const py=spawnSync('py',['-c',String.raw`import json,re,sys,hashlib
ms=json.load(open(sys.argv[1],encoding='utf-8'))['messages'];d={m['id']:m for m in ms}
def f(m):
 t=m['text'];return t if isinstance(t,str) else ''.join(x if isinstance(x,str) else x.get('text','') for x in t)
m=re.fullmatch(r'There\x27s a question multiple people have asked me\. "([^"]+)"\s+(Nope)',f(d[16624]))
assert m
print(json.dumps(dict(question=m[1],answer=m[2],standaloneTextSha256=hashlib.sha256(f(d[16624]).encode()).hexdigest(),responseHasExplicitParent=d[9639].get('reply_to_message_id') is not None,adjacent=next(i for i,m in enumerate(ms) if m['id']==9639)==next(i for i,m in enumerate(ms) if m['id']==9638)+1)))`,input],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{question:m[1],answer:m[2],standaloneTextSha256:digest(flat(standalone.text)),responseHasExplicitParent:false,adjacent:true});
const report={id:'S149-2026-12-17',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,priorArtifactSha256:digest(priorRaw),
 source:{url:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json',retrievedDate:'2026-11-28',sha256:digest(raw)},
 hypothesis:'There is self-contained creator-attributed evidence for the internet-solvability statement, independent of absent parent #5715.',
 results:{standaloneClaim:record(standalone),embeddedQuestion:m[1],embeddedAnswer:m[2],earlierQuestion:record(question),earlierResponse:record(response),earlierPairAdjacentWithoutReplyEdge:true,independentPythonMatches:true,missing5715Recovered:false},
 conclusion:'Record #16624 includes the question and answer in its own body, so that specific conditional claim does not depend on recovering #5715. Earlier #9639 separates solving from claiming the prize, in adjacency to a relevant question but without an explicit reply link. This is source evidence about the available knowledge at the time, not a demonstrated solution or inventory of all required inputs.',
 counts:{newStandaloneClaimRecords:1,earlierContextRecords:2,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Export attribution is not independent identity authentication; #16624 has edit metadata and unavailable edit history. No claim of exact original creation-time wording, full cache completeness, an exclusively public operand, specific key format or a decoding algorithm follows. The lost #5715 text remains unknown. No external request or prize-claim action is performed.',
 next:'Use the self-contained claim when discussing offline research; stop using the missing #5715 question as a prerequisite for that narrower attribution. A concrete decoding consumer is still required before candidate generation.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
