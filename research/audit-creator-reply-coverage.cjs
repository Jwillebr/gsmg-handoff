// S147: test whether the frozen corpus actually contains referenced creator context.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/creator-reply-coverage-S147.json',generator=digest(fs.readFileSync(__filename));
const input='.gsmg-private/sources/telegram-puzzle-2026-09-13.json',raw=fs.readFileSync(input);
assert.equal(digest(raw),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);console.log('S147 complete; repeat skipped.');process.exit(0);}
const messages=JSON.parse(raw).messages,byId=new Map(messages.map(m=>[m.id,m]));assert.equal(byId.size,messages.length);
const creator=messages.filter(m=>m.from_id==='user9815232');assert.equal(creator.length,492);
const replies=creator.filter(m=>m.reply_to_message_id!=null);
const missing=replies.filter(m=>!byId.has(m.reply_to_message_id));
const flat=t=>typeof t==='string'?t:(t||[]).map(x=>typeof x==='string'?x:x.text||'').join('');
const iso=t=>t?new Date(Number(t)*1000).toISOString():null;
function walk(start){let m=start,depth=0;const seen=new Set([m.id]);while(m.reply_to_message_id!=null){const parent=m.reply_to_message_id;depth++;if(seen.has(parent))return {status:'cycle',depth,terminal:parent};if(!byId.has(parent))return {status:'missingAncestor',depth,terminal:parent};seen.add(parent);m=byId.get(parent);}return {status:'exportedRoot',depth,terminal:m.id};}
const paths=replies.map(m=>({id:m.id,parent:m.reply_to_message_id,...walk(m)}));
const statuses={};for(const p of paths)statuses[p.status]=(statuses[p.status]||0)+1;
assert.equal(walk(byId.get(5717)).status,'missingAncestor');assert.equal(byId.has(5715),false);
assert.deepEqual(walk(byId.get(6509)),{status:'exportedRoot',depth:2,terminal:6491});
assert.deepEqual(walk(byId.get(20223)),{status:'exportedRoot',depth:1,terminal:20221});
assert.deepEqual(walk(byId.get(66592)),{status:'exportedRoot',depth:1,terminal:66556});
const summary={messages:messages.length,uniqueIds:byId.size,creatorRecords:creator.length,creatorWithParent:replies.length,creatorWithoutParent:creator.length-replies.length,directMissing:missing.map(m=>({id:m.id,parent:m.reply_to_message_id})),lineageStatusCounts:statuses,maxCreatorReplyDepth:Math.max(...paths.map(p=>p.depth)),unresolvedLineages:paths.filter(p=>p.status!=='exportedRoot')};
const py=spawnSync('py',['-c',String.raw`import sys,json,collections
ms=json.load(open(sys.argv[1],encoding='utf-8'))['messages']; d={m['id']:m for m in ms}; cs=[m for m in ms if m.get('from_id')=='user9815232']; rs=[m for m in cs if m.get('reply_to_message_id') is not None]
def walk(m):
 depth=0; seen={m['id']}
 while m.get('reply_to_message_id') is not None:
  p=m['reply_to_message_id'];depth+=1
  if p in seen:return dict(status='cycle',depth=depth,terminal=p)
  if p not in d:return dict(status='missingAncestor',depth=depth,terminal=p)
  seen.add(p);m=d[p]
 return dict(status='exportedRoot',depth=depth,terminal=m['id'])
paths=[dict(id=m['id'],parent=m['reply_to_message_id'],**walk(m)) for m in rs]
print(json.dumps(dict(messages=len(ms),uniqueIds=len(d),creatorRecords=len(cs),creatorWithParent=len(rs),creatorWithoutParent=len(cs)-len(rs),directMissing=[dict(id=m['id'],parent=m['reply_to_message_id']) for m in rs if m['reply_to_message_id'] not in d],lineageStatusCounts=dict(collections.Counter(p['status'] for p in paths)),maxCreatorReplyDepth=max(p['depth'] for p in paths),unresolvedLineages=[p for p in paths if p['status']!='exportedRoot'])))`,input],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),summary);
const report={id:'S147-2026-12-17',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{url:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json',retrievedDate:'2026-11-28',sha256:digest(raw)},
 hypothesis:'Every explicit reply parent and ancestor needed by creator-attributed records is present in the frozen export.',
 method:'Index all message IDs, check uniqueness, resolve every explicit creator reply and walk ancestors with cycle detection. Distinguish no parent field, missing immediate parent and missing transitive ancestor; never infer missing text from adjacency. Independent Python graph traversal must agree.',
 results:{...summary,independentPythonMatches:true,directMissingRecordMetadata:missing.map(m=>({id:m.id,parent:m.reply_to_message_id,createdUtc:iso(m.date_unixtime),editedUtc:iso(m.edited_unixtime),textSha256:digest(flat(m.text))}))},
 controls:{missingParent5717to5715Confirmed:true,resolved6509to6508to6491:true,resolved20223to20221:true,resolved66592to66556:true},
 counts:{creatorRecordsAudited:creator.length,explicitCreatorReplyChains:replies.length,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'A present ancestor chain does not supply the whole conversation, prove message authenticity, or recover earlier edits. An absent parent is not proof of deletion: export omissions, access or other loss remain possible. No-parent and missing-parent are distinct states. The offline/internet remark #5717 has an absent target, so its object cannot be established from that edge. No wording is reconstructed, no cryptographic rule is inferred and no broader archive completeness is claimed.',
 next:'Use explicit coverage states when attributing hints. Do not interpret #5717 as a documented offline-solving instruction without recovering its referenced question; seek a dated public copy rather than inventing its antecedent.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(summary));
