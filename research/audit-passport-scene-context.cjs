// S83: trace a distinct scene-specific remark without inventing its missing media/date.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const raw=fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');
assert.equal(digest(raw),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages=JSON.parse(raw).messages,get=id=>messages.find(m=>m.id===id);
const text=m=>typeof m.text==='string'?m.text:(m.text||[]).map(t=>typeof t==='string'?t:t.text||'').join('');
const scene=get(8515),remark=get(8516),hope=get(8518);
assert.equal(remark.from_id,'user9815232');assert.equal(remark.reply_to_message_id,scene.id);
assert.equal(remark.edited_unixtime,undefined);
assert.equal(scene.from_id,'user980067088');assert.equal(scene.file_name,'matrix-keenu-reeves.mp4');
assert.ok(scene.file.startsWith('(File not included.'));
assert.match(text(remark),/expiration date of his passport/i);
assert.ok(!/[0-9]/.test(text(remark)));
assert.equal(hope.from_id,remark.from_id);assert.equal(hope.reply_to_message_id,undefined);
const inventoryRaw=fs.readFileSync('.gsmg-private/sources/passport-media-inventory-S83.json');
const inventory=JSON.parse(inventoryRaw);
assert.equal(inventory.truncated,false);assert.equal(inventory.matches.length,0);
const relatedReplies=messages.filter(m=>m.reply_to_message_id===remark.id);
console.log(JSON.stringify({id:'S83-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),exportSha256:digest(raw),inventorySha256:digest(inventoryRaw),
  sources:{export:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',
    exportRetrieved:'2026-11-28; verified cache reused',inventoryUrl:inventory.url,inventoryRetrieved:inventory.retrievedAt},
  hypothesis:'A scene-specific passport-expiry remark might have a direct creator-attributed source and supply a concrete new numerical operand.',
  directLink:{from:remark.id,to:scene.id,creatorAttributedAccount:remark.from_id,
    createdUtc:new Date(Number(remark.date_unixtime)*1000).toISOString(),edited:false,
    textSha256:digest(text(remark)),mentionsPassportExpiry:true,containsWrittenNumericValue:false},
  attachment:{record:scene.id,postedBy:scene.from_id,name:scene.file_name,bytes:scene.file_size,
    durationSeconds:scene.duration_seconds,width:scene.width,height:scene.height,
    fileOmittedFromExport:true,editedUtc:new Date(Number(scene.edited_unixtime)*1000).toISOString(),
    fileContentSha256:null,sceneIdentityVisuallyVerified:false},
  nearbyHopeRemark:{record:hope.id,textSha256:digest(text(hope)),hasExplicitReplyTarget:false,
    cannotAssumeItAnswersPassportRemark:true},
  directRepliesToPassportRemark:relatedReplies.map(m=>({id:m.id,fromId:m.from_id,textSha256:digest(text(m))})),
  mediaInventory:{treeSha:inventory.treeSha,truncated:inventory.truncated,entries:inventory.entries,
    exactFileNameMatches:inventory.matches.length,relatedDifferentNamedMp4s:inventory.related.map(x=>({path:x.path,gitBlobSha:x.sha,bytes:x.size}))},
  result:'A direct unedited creator-attributed passport-expiry remark exists, so this specific film reference has primary-record support. The numerical expiry date and exact scene remain unverified: the named solver-posted clip is omitted and its exact filename is absent from the checked archive tree. No operand or password follows from the available text.',
  limitations:'Filename-only archive search cannot exclude renamed copies or material elsewhere. A creator social comment is not automatically an intended puzzle instruction. No equivalence to the unrelated Architect-monitor proposal is established, and no standalone Hope reply link is invented.',
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; source-link and media-availability audit',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  next:'Only an identified copy of the specifically replied-to scene or an explicit source date would justify evaluating its numerical content. Do not guess a famous movie date, connect Hope by adjacency, or start film-quote/date sweeps.'
},null,2));
