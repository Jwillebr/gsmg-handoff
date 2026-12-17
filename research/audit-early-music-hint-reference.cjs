// S152: an earlier explicit hint reference, without inventing its missing media/content.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/early-music-hint-reference-S152.json',generator=digest(fs.readFileSync(__filename));
const input='.gsmg-private/sources/community-export-S148.json',raw=fs.readFileSync(input);assert.equal(digest(raw),'c9775f08dd1e7fde8f554e0eb5da819f5ac079b2a8aa4f3828d9065ead18b851');
const priorRaw=fs.readFileSync('research/original-typo-announcement-S151.json'),prior=JSON.parse(priorRaw),audioRaw=fs.readFileSync('research/audio-spectrogram-S79.json'),audio=JSON.parse(audioRaw);
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.inputs.priorTypoArtifactSha256,digest(priorRaw));assert.equal(old.inputs.audioArtifactSha256,digest(audioRaw));console.log('S152 complete; repeat skipped.');process.exit(0);}
const data=JSON.parse(raw),byId=new Map(data.messages.map(m=>[m.id,m])),flat=t=>typeof t==='string'?t:(t||[]).map(x=>typeof x==='string'?x:x.text||'').join('');
const launch=byId.get(25986),reference=byId.get(28961),site=byId.get(28812),typo=byId.get(31990);
for(const m of [launch,reference,site,typo])assert.equal(m.from_id,'user9815232');
assert.match(flat(launch.text),/Here is the GSMG Puzzle/);assert.match(flat(site.text),/gsmg\.io\/puzzle[\s\S]+All the info you need is there/);
assert.match(flat(reference.text),/except maybe a tiny one in the music channel on slack for the rabbit phase/);
assert.ok(!reference.edited_unixtime);assert.ok(Number(launch.date_unixtime)<Number(reference.date_unixtime));assert.ok(Number(reference.date_unixtime)<Number(typo.date_unixtime));
assert.equal(digest(flat(typo.text)),prior.results.earliestPublicOccurrence.textSha256);
const mediaKeys=['photo','file','media_type','mime_type','audio','video_file'];const presentMediaKeys=mediaKeys.filter(k=>reference[k]!=null);assert.equal(presentMediaKeys.length,0);
const directMediaIdentifiers=['puzzlepiece.mp3','HASHTHETEXT','decentraland','parcel'].filter(s=>flat(reference.text).toLowerCase().includes(s.toLowerCase()));assert.equal(directMediaIdentifiers.length,0);
const iso=t=>t?new Date(Number(t)*1000).toISOString():null;
const record=m=>({chatId:data.id,id:m.id,author:m.from_id,createdUtc:iso(m.date_unixtime),editedUtc:iso(m.edited_unixtime),replyTo:m.reply_to_message_id??null,textSha256:digest(flat(m.text))});
const py=spawnSync('py',['-c',String.raw`import json,sys,hashlib,datetime
d=json.load(open(sys.argv[1],encoding='utf-8'));m={x['id']:x for x in d['messages']};f=lambda t:t if isinstance(t,str) else ''.join(x if isinstance(x,str) else x.get('text','') for x in t)
out=[]
for i in [25986,28812,28961,31990]:
 x=m[i];out.append(dict(id=i,textSha256=hashlib.sha256(f(x['text']).encode()).hexdigest(),created=int(x['date_unixtime'])))
assert out[0]['created']<out[2]['created']<out[3]['created']
print(json.dumps(out))`,input],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),[launch,site,reference,typo].map(m=>({id:m.id,textSha256:digest(flat(m.text)),created:Number(m.date_unixtime)})));
const report={id:'S152-2026-12-17',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{url:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/CommunityGroup_2026-09-10_result.json',retrievedDate:'2026-12-17',sha256:digest(raw),chatId:data.id},
 inputs:{priorTypoArtifactSha256:digest(priorRaw),audioArtifactSha256:digest(audioRaw),previouslyVerifiedAudioSha256:audio.sourceSha256},
 results:{launch:record(launch),siteStatement:record(site),earlierMusicHintReference:record(reference),laterTypoAnnouncement:record(typo),musicReferencePredatesKnownMayCorrection:true,presentMediaKeys,directIdentifiersForS79Audio:directMediaIdentifiers,independentPythonDatesAndHashesMatch:true},
 hypothesis:'The known May-2019 correction is the earliest explicit hint reference across the currently available creator-attributed sources.',
 conclusion:'The public-chat record #28961 explicitly refers to a tiny music-channel hint for the rabbit phase in April 2019, after launch and before the May correction. This earlier reference weakens any chronological selection of the later first-hint directive. It reports where a hint existed, not its content or an identifier tying it to the independently reproduced later parcel MP3.',
 counts:{sourceContextRecords:4,newMediaPayloads:0,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'No global earliest-hint census is claimed; one earlier positive reference is sufficient for this bounded chronology question. Both source attribution and unedited metadata remain export evidence, not signed identity/timestamp proof. Missing media identifiers do not prove the Slack hint and S79 audio differ; their equality is simply unestablished. Neither record names the later first-hint directive as its referent.',
 next:'Retain the April reference with unknown payload. Do not hash the reference text, equate it with HASHTHETEXT by medium alone, or select a first-hint referent by chronology.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
