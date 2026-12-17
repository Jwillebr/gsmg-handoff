// S153: distinguish the creator's music reference from later solver labels.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/music-hint-attribution-S153.json',generator=digest(fs.readFileSync(__filename));
const paths=['.gsmg-private/sources/telegram-puzzle-2026-09-13.json','.gsmg-private/sources/community-export-S148.json'];
const raws=paths.map(p=>fs.readFileSync(p)),data=raws.map(b=>JSON.parse(b));
assert.equal(digest(raws[0]),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');assert.equal(digest(raws[1]),'c9775f08dd1e7fde8f554e0eb5da819f5ac079b2a8aa4f3828d9065ead18b851');
const priorRaw=fs.readFileSync('research/early-music-hint-reference-S152.json'),prior=JSON.parse(priorRaw);
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.priorArtifactSha256,digest(priorRaw));console.log('S153 complete; repeat skipped.');process.exit(0);}
const maps=data.map(d=>new Map(d.messages.map(m=>[m.id,m]))),flat=t=>typeof t==='string'?t:(t||[]).map(x=>typeof x==='string'?x:x.text||'').join('');
const original=maps[1].get(28961),forward=maps[0].get(28293),label=maps[0].get(28292),guess=maps[0].get(28305),question=maps[0].get(28299);
assert.equal(original.from_id,'user9815232');assert.equal(flat(original.text),flat(forward.text));assert.equal(digest(flat(original.text)),prior.results.earlierMusicHintReference.textSha256);
assert.notEqual(forward.from_id,original.from_id);assert.ok(forward.forwarded_from);assert.equal(forward.forwarded_date,undefined);assert.equal(forward.forwarded_from_message_id,undefined);
assert.ok(/first hint, official one/i.test(flat(label.text)));assert.notEqual(label.from_id,original.from_id);
assert.match(flat(guess.text),/I think it was Decentraland hint/);assert.equal(guess.reply_to_message_id,forward.id);assert.notEqual(guess.from_id,original.from_id);
assert.equal(question.reply_to_message_id,forward.id);assert.ok(flat(question.text).includes('date of this message'));
assert.ok(!/first|decentraland|puzzlepiece\.mp3/i.test(flat(original.text)));
const iso=t=>t?new Date(Number(t)*1000).toISOString():null;
const rec=(m,k)=>({chatId:data[k].id,id:m.id,author:m.from_id,createdUtc:iso(m.date_unixtime),editedUtc:iso(m.edited_unixtime),replyTo:m.reply_to_message_id??null,textSha256:digest(flat(m.text))});
const py=spawnSync('py',['-c',String.raw`import json,sys,hashlib
aa=[json.load(open(p,encoding='utf-8')) for p in sys.argv[1:]];d=[{m['id']:m for m in a['messages']} for a in aa]
def f(m):
 t=m['text'];return t if isinstance(t,str) else ''.join(x if isinstance(x,str) else x.get('text','') for x in t)
x=d[1][28961];y=d[0][28293]
print(json.dumps(dict(exactForwardBodyMatches=f(x)==f(y),originalAuthor=x['from_id'],firstOfficialLabelAuthor=d[0][28292]['from_id'],decentralandGuessAuthor=d[0][28305]['from_id'],guessReply=d[0][28305]['reply_to_message_id'],originalBodySha256=hashlib.sha256(f(x).encode()).hexdigest(),forwardHasOriginalDate='forwarded_date' in y,forwardHasOriginalMessageId='forwarded_from_message_id' in y)))`,...paths],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{exactForwardBodyMatches:true,originalAuthor:original.from_id,firstOfficialLabelAuthor:label.from_id,decentralandGuessAuthor:guess.from_id,guessReply:forward.id,originalBodySha256:digest(flat(original.text)),forwardHasOriginalDate:false,forwardHasOriginalMessageId:false});
const report={id:'S153-2026-12-17',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,priorArtifactSha256:digest(priorRaw),
 sources:{mainUrl:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json',mainRetrieved:'2026-11-28',mainSha256:digest(raws[0]),publicUrl:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/CommunityGroup_2026-09-10_result.json',publicRetrieved:'2026-12-17',publicSha256:digest(raws[1])},
 hypothesis:'The nearby first-official-hint label and Decentraland identification are creator-supplied attributes of the original Slack music reference.',
 results:{original:rec(original,1),matchingForward:rec(forward,0),firstOfficialLabel:rec(label,0),dateQuestion:rec(question,0),decentralandGuess:rec(guess,0),exactBodyCorrespondence:true,originalPostCallsItFirst:false,originalPostNamesDecentraland:false,forwardHasOriginalDate:false,forwardHasOriginalMessageId:false,independentPythonMatches:true},
 conclusion:'The forwarded body exactly matches the independently identified public post. The first-official label is supplied by solver #28292; the Decentraland link is expressly a solver guess in #28305, replying to that forward. Neither is an attribute supplied in the creator post. Missing forward-origin metadata cannot be replaced by the forwarding record creation date. This supplies no Slack media payload or first-hint directive binding.',
 counts:{sourceRecords:5,attributionClaimsTested:2,newPayloads:0,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Content correspondence across the separately identified chats is not an ID join or complete forwarding provenance. Solver conjecture may later prove right, but these records do not verify it; absence of named identifiers does not prove two hints differ. No global claim about all creator posts, no chronological census and no hash/password test is performed.',
 next:'Keep both analyst interpretations labeled as conjectures and the original payload unknown. Do not promote the forward to a creator-designated first hint or use S79 audio as its content without a source link.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
