// S143: date and scope the explicit friend-context hint without generating personal guesses.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/close-friends-hint-S143.json',generator=digest(fs.readFileSync(__filename));
const raw=fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');assert.equal(digest(raw),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);console.log('S143 complete; repeat skipped.');process.exit(0);}
const corpus=JSON.parse(raw),messages=corpus.messages,byId=new Map(messages.map(m=>[m.id,m]));
const flat=t=>typeof t==='string'?t:(t||[]).map(x=>typeof x==='string'?x:x.text||'').join('');
const statement=byId.get(66573),label=byId.get(66574),motivation=byId.get(66592),question=byId.get(66556);
assert.equal(statement.from_id,'user9815232');assert.equal(label.from_id,statement.from_id);assert.equal(motivation.from_id,statement.from_id);
assert.equal(statement.reply_to_message_id,undefined);assert.equal(label.reply_to_message_id,undefined);assert.equal(motivation.reply_to_message_id,question.id);
assert.ok(flat(statement.text).includes('My close friends have the best chance'));assert.equal(flat(label.text),'NOTE: that is a hint.');assert.ok(flat(question.text).includes('inspiration / desire to create this puzzle'));
assert.ok(!statement.edited_unixtime);assert.ok(label.edited_unixtime);
const statementText=flat(statement.text),labelText=flat(label.text),edit=Number(label.edited_unixtime);
const quotations=messages.filter(m=>m.id!==statement.id&&flat(m.text).includes(statementText));
const joint=quotations.filter(m=>flat(m.text).includes(labelText));
const earlier=joint.filter(m=>!m.edited_unixtime&&Number(m.date_unixtime)<edit).sort((a,b)=>Number(a.date_unixtime)-Number(b.date_unixtime));assert.ok(earlier.length>0);assert.equal(earlier[0].id,68300);
const replies=messages.filter(m=>[66573,66574].includes(m.reply_to_message_id));
const earlyReplies=replies.filter(m=>!m.edited_unixtime&&Number(m.date_unixtime)<edit);
assert.ok(earlyReplies.some(m=>m.id===66874&&flat(m.text).includes('close-friends hint')));
const iso=t=>t?new Date(Number(t)*1000).toISOString():null;
const record=m=>({id:m.id,author:m.from_id,createdUtc:iso(m.date_unixtime),editedUtc:iso(m.edited_unixtime),replyTo:m.reply_to_message_id??null,textSha256:digest(flat(m.text))});
const py=spawnSync('py',['-c',String.raw`import json,sys,hashlib
a=json.load(open(sys.argv[1],encoding='utf-8'))['messages']; d={m['id']:m for m in a}
def text(m):
 t=m['text'];return t if isinstance(t,str) else ''.join(x if isinstance(x,str) else x.get('text','') for x in t)
s=text(d[66573]);h=text(d[66574]); edit=int(d[66574]['edited_unixtime'])
quotes=[m for m in a if m['id']!=66573 and s in text(m)]
joint=[m for m in quotes if h in text(m)]
early=sorted([m for m in joint if not m.get('edited_unixtime') and int(m['date_unixtime'])<edit],key=lambda m:int(m['date_unixtime']))
replies=[m['id'] for m in a if m.get('reply_to_message_id') in [66573,66574]]
print(json.dumps({'quotations':[m['id'] for m in quotes],'joint':[m['id'] for m in joint],'earliestUneditedJointBeforeLabelEdit':early[0]['id'],'replies':replies,'motivationParent':d[66592]['reply_to_message_id']}))`,'.gsmg-private/sources/telegram-puzzle-2026-09-13.json'],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{quotations:quotations.map(m=>m.id),joint:joint.map(m=>m.id),earliestUneditedJointBeforeLabelEdit:earlier[0].id,replies:replies.map(m=>m.id),motivationParent:question.id});
const report={id:'S143-2026-12-15',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{url:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json',retrievedDate:'2026-11-28',sha256:digest(raw),records:messages.length},
 method:'Verify creator-attributed statement/adjacent hint label, full-corpus literal quotation matches, timestamps/edit flags and explicit reply edges. Independently reproduce quote/reply sets in Python. No personal-name, location, biography, phrase or password search.',
 results:{statement:record(statement),hintLabel:record(label),adjacentCreationGapSeconds:Number(label.date_unixtime)-Number(statement.date_unixtime),exactStatementQuotations:quotations.map(record),jointStatementAndLabelCopies:joint.map(record),earliestUneditedJointBeforeLabelEdit:record(earlier[0]),directReplies:replies.map(record),earlyDirectReplies:earlyReplies.map(record),motivationReply:record(motivation),motivationQuestion:record(question),independentPythonMatches:true},
 conclusions:'The exported friend-context statement is explicitly accompanied by a hint label, though neither has an explicit parent. The label was edited later; unedited joint copy #68300 establishes that its current wording was circulating before that edit, while #66874 establishes earlier solver interpretation as a close-friends hint. Motivation record #66592 explicitly replies to the inspiration question, not to the friends statement. No exact puzzle operand, required private information, algorithm or key consumer is specified by this exchange.',
 counts:{creatorContextRecords:3,exactStatementQuotationCopies:quotations.length,jointCopies:joint.length,directReplies:replies.length,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Export attribution is not independent creator identity authentication. No edit history is available; a later unedited copy proves circulation by its own creation, not the exact original creation-time wording. Adjacency is context, not an explicit reply link. Lack of a specified operand does not refute the hint or prove public information is sufficient. No community phrase-sweep negatives are inherited.',
 next:'Retain the verified hint and dated scope without inventing a biographical/password operand. An independently named public artifact or operator is needed before further cryptographic tests.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({statement:record(statement),label:record(label),earliestJoint:record(earlier[0]),earlyReplies:earlyReplies.map(record),motivationParent:question.id}));
