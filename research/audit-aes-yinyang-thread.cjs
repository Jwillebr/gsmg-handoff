// S160: separate the AES/next-phase exchange from the adjacent Que? thread.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/aes-yinyang-thread-S160.json',generator=digest(fs.readFileSync(__filename));
const inputs=[
  {path:'.gsmg-private/sources/telegram-puzzle-2026-09-13.json',sha:'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505',retrieved:'2026-11-28',url:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json'},
  {path:'.gsmg-private/sources/community-export-S148.json',sha:'c9775f08dd1e7fde8f554e0eb5da819f5ac079b2a8aa4f3828d9065ead18b851',retrieved:'2026-12-17',url:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/CommunityGroup_2026-09-10_result.json'}
];
const corpora=inputs.map(i=>{const b=fs.readFileSync(i.path);assert.equal(digest(b),i.sha);return JSON.parse(b);});
if(fs.existsSync(output)){assert.equal(JSON.parse(fs.readFileSync(output)).generatorSha256,generator);console.log('S160 complete; thread audit skipped.');process.exit(0);}
const flat=t=>typeof t==='string'?t:(t||[]).map(x=>typeof x==='string'?x:x.text||'').join('');
const byId=new Map(corpora[0].messages.map(m=>[m.id,m]));
const ids=[39221,39224,39233,39234,39235,39237],records=ids.map(id=>{assert.ok(byId.has(id));return byId.get(id);});
const get=id=>byId.get(id),creator='user9815232';
assert.equal(get(39233).reply_to_message_id,39224);
assert.equal(get(39237).reply_to_message_id,39233);
assert.equal(get(39234).reply_to_message_id,39221);
assert.equal(get(39235).reply_to_message_id,39234);
assert.equal(get(39237).from_id,creator);assert.equal(get(39234).from_id,creator);
assert.notEqual(get(39233).from_id,creator);
assert.equal(flat(get(39233).text),'is yinyang found after decoding an AES ciphertext?');
assert.equal(flat(get(39234).text),'Que?');
assert.match(flat(get(39237).text),/^It’s the next phase, but I await the day someone finally gets there\.$/u);
assert.match(flat(get(39235).text),/Nice to see you around! Good luck little bunny hunter/);
const secondary=corpora[1].messages.find(m=>m.id===69314);assert.ok(secondary);
assert.notEqual(secondary.from_id,creator);
assert.match(flat(secondary.text),/he even reacted .Que\?. to the question/u);
assert.ok(get(39233).edited_unixtime);assert.ok(get(39237).edited_unixtime);
assert.ok(Number(get(39233).edited_unixtime)>Number(get(39237).date_unixtime));
const iso=t=>t?new Date(Number(t)*1000).toISOString():null;
const record=(m,chat)=>({chatId:chat,id:m.id,authorId:m.from_id,replyTo:m.reply_to_message_id??null,
  createdUtc:iso(m.date_unixtime),editedUtc:iso(m.edited_unixtime),textSha256:digest(flat(m.text))});
const expected=records.map(m=>({id:m.id,replyTo:m.reply_to_message_id??null,textSha256:digest(flat(m.text))}));
const py=spawnSync('py',['-c',String.raw`import json,hashlib,sys
d=json.load(open(sys.argv[1],encoding='utf-8'));a={m['id']:m for m in d['messages']}
f=lambda t:t if isinstance(t,str) else ''.join(x if isinstance(x,str) else x.get('text','') for x in t or [])
print(json.dumps([dict(id=i,replyTo=a[i].get('reply_to_message_id'),textSha256=hashlib.sha256(f(a[i]['text']).encode()).hexdigest()) for i in [39221,39224,39233,39234,39235,39237]]))`,inputs[0].path],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),expected);
const report={id:'S160-2026-12-18',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
  sources:inputs.map((i,k)=>({url:i.url,retrieved:i.retrieved,sha256:i.sha,chatId:corpora[k].id})),
  hypothesis:'The adjacent creator Que? reply addresses the AES/yinyang question, as claimed in a later solver summary.',
  records:records.map(m=>record(m,corpora[0].id)),secondaryClaim:record(secondary,corpora[1].id),
  results:{aesThreadEdges:[[39233,39224],[39237,39233]],otherThreadEdges:[[39234,39221],[39235,39234]],
    queReplyDirectlyAddressesAesQuestion:false,creatorNextPhaseReplyDirectlyAddressesAesQuestion:true,
    questionEditedAfterAnswerCreation:true,preEditQuestionRecovered:false,independentPythonEdgesAndHashesMatch:true},
  conclusion:'The secondary Que? attribution conflates adjacent threads. The next-phase response really does point to the AES question in the frozen export; its current wording identifies a milestone without explicitly specifying an AES mechanism. Both question and answer have edit metadata, so their creation-time wording is unknown.',
  limitations:'Exported reply pointers and account attribution are evidence from this snapshot, not independently authenticated immutable history. No assertion about all historical edits or author intent. Current text is not a cryptographic validation.',
  counts:{primaryRecords:6,secondaryClaims:1,newPasswords:0,aesDecryptions:0},kdf:null,
  next:'Do not use Que? as an AES rejection or the generic next-phase sentence as a cipher specification; require a source-bound transformation and independently verified plaintext.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
