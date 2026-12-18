// S161: distinguish key-location replies from confirmation of a split-key recipe.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const input='.gsmg-private/sources/telegram-puzzle-2026-09-13.json',output='research/key-location-claims-S161.json';
const raw=fs.readFileSync(input),generator=digest(fs.readFileSync(__filename));
assert.equal(digest(raw),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
if(fs.existsSync(output)){assert.equal(JSON.parse(fs.readFileSync(output)).generatorSha256,generator);console.log('S161 complete; source audit skipped.');process.exit(0);}
const data=JSON.parse(raw),map=new Map(data.messages.map(m=>[m.id,m])),creator='user9815232';
const ids=[2906,2910,2911,2918,7826,7830,7831,7832],get=id=>{assert.ok(map.has(id));return map.get(id);};
const flat=t=>typeof t==='string'?t:(t||[]).map(x=>typeof x==='string'?x:x.text||'').join('');
const edges=[[2910,2906],[2911,2910],[2918,2911],[7830,7826],[7832,7831]];
for(const [a,b] of edges)assert.equal(get(a).reply_to_message_id,b);
for(const id of [2910,2918,7830,7832])assert.equal(get(id).from_id,creator);
for(const id of [2906,2911,7826,7831])assert.notEqual(get(id).from_id,creator);
assert.match(flat(get(2906).text),/complete pk[\s\S]*divided into pieces/);
assert.equal(flat(get(2910).text),'Answering that would be too much of a hint.');
assert.match(flat(get(2911).text),/PK is in the last cipher of 3.2 decoded/);
assert.equal(flat(get(2918).text),'There must at least be something hidden in there.');
assert.match(flat(get(7830).text),/^Technically we do/);
assert.equal(flat(get(7831).text),'Do you mean the encrypted private key stored online?');
assert.equal(flat(get(7832).text),'The one to be found by solving the puzzle yes');
assert.ok(!get(2910).edited_unixtime&&!get(2918).edited_unixtime&&!get(7830).edited_unixtime);
assert.ok(get(7832).edited_unixtime);
const iso=t=>t?new Date(Number(t)*1000).toISOString():null;
const records=ids.map(id=>{const m=get(id);return {chatId:data.id,id,authorId:m.from_id,replyTo:m.reply_to_message_id??null,
  createdUtc:iso(m.date_unixtime),editedUtc:iso(m.edited_unixtime),textSha256:digest(flat(m.text))};});
const py=spawnSync('py',['-c',String.raw`import json,hashlib,sys
d=json.load(open(sys.argv[1],encoding='utf-8'));a={m['id']:m for m in d['messages']}
f=lambda t:t if isinstance(t,str) else ''.join(x if isinstance(x,str) else x.get('text','') for x in t or [])
print(json.dumps([dict(id=i,replyTo=a[i].get('reply_to_message_id'),textSha256=hashlib.sha256(f(a[i]['text']).encode()).hexdigest()) for i in [2906,2910,2911,2918,7826,7830,7831,7832]]))`,input],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),records.map(({id,replyTo,textSha256})=>({id,replyTo,textSha256})));
const report={id:'S161-2026-12-18',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
  source:{url:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json',retrieved:'2026-11-28',sha256:digest(raw),chatId:data.id},
  hypothesis:'These creator replies establish that the complete key, rather than a fragment, is directly inside the last phase-3.2 ciphertext.',
  records,edges,results:{wholeVersusSplitQuestionExplicitlyDeclined:true,lastCipherReplyOnlySaysSomethingHidden:true,
    onlineKeyDiscussionPresent:true,onlineEncryptedKeyQuestionHasAffirmativeLinkedReply:true,
    affirmationHasLaterEditMetadata:true,noSpecificCiphertextOrKdfSpecified:true,independentPythonEdgesAndHashesMatch:true},
  conclusion:'The creator explicitly declines the whole-versus-distributed-key question. A later reply to the last-cipher question only confirms something hidden. The separate online-key conversation supports a puzzle-hidden key in its current wording without identifying a blob, serialization or share-combination rule.',
  limitations:'Export attribution and current text only; no edit history or cryptographic solution. No completeness claim about all creator statements. Do not infer a unique cryptographic mechanism from these replies.',
  counts:{sourceRecords:8,replyEdges:5,newPasswords:0,aesDecryptions:0},kdf:null,
  next:'Keep whole-key and share models as unconfirmed alternatives; require a specific clue-bound consumer instead of treating these replies as endorsement of XOR/addition or a chosen envelope.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
