// S84: inspect a credited film-frame reproduction, keeping the missing Telegram clip distinct.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const frame=fs.readFileSync('.gsmg-private/passport-S84/euronews-film-frame.jpg');
const article=fs.readFileSync('.gsmg-private/passport-S84/euronews-article.html');
const priorRaw=fs.readFileSync('research/passport-scene-context-S83.json');
const prior=JSON.parse(priorRaw);
assert.equal(digest(frame),'fb4893121e365be6a70b8e3cb68b0168932ec4b9ee937b6fc3d328a084f69222');
assert.ok(article.toString('utf8').includes('65fc7d40-a0ab-53eb-953d-5a6776a5ff68'));
assert.ok(article.toString('utf8').includes('Warner Bros.'));
assert.equal(prior.directLink.from,8516);assert.equal(prior.attachment.fileContentSha256,null);
console.log(JSON.stringify({id:'S84-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),frameSha256:digest(frame),frameBytes:frame.length,
  articleCaptureSha256:digest(article),priorAuditSha256:digest(priorRaw),
  sources:{article:'https://www.euronews.com/2024/04/08/the-matrix-25-years-on-and-a-new-viral-conspiracy-emerges',
    frame:'https://static.euronews.com/articles/stories/08/35/93/32/808x454_cmsv2_65fc7d40-a0ab-53eb-953d-5a6776a5ff68-8359332.jpg',
    retrieved:'2026-12-04 UTC',articlePublicationDate:'2024-04-08',
    imageAttributionOnPublisherPage:'Warner Bros. - YouTube',
    provenance:'Film-frame reproduction on a secondary publisher; neither the exact Telegram animation nor a fresh rights-holder video capture.'},
  hypothesis:'A visible passport frame could resolve the numerical content suggested by S83 without relying only on a famous-date recollection.',
  visualReading:{method:'Direct visual inspection of the unchanged JPEG; no OCR, image enhancement or generated image.',
    dimensions:[808,454],name:'THOMAS A. ANDERSON',
    expiryField:'11 SEP/SEP 01',issueField:'12 SEP/SEP 91',
    interpretation:'September 11, 2001 is consistent with the displayed two-digit years and the film context; the expiry field itself prints 01, not a four-digit year.'},
  sourceGapStatus:{creatorRemarkExists:true,creatorRemarkSuppliesDate:false,
    independentlyViewedDateInFilmFrameReproduction:true,
    exactRepliedToTelegramAnimationRecovered:false,matchingOfAnimationToThisFrameVerified:false,
    intendedPuzzleOperandConfirmed:false},
  result:'The date is legible in this film-frame reproduction. That narrows a potential scene reference, but does not recover the 13-second Telegram clip or establish a date-to-cipher operation. No date/password batch follows.',
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; source-frame verification',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'Expected date was known from discovery results before inspection. The image is credited by its host, not independently authenticated against a complete original film. Matching subject matter does not prove identity with the omitted animation or that a social remark is an intended hint. No conspiracy inference is made.',
  next:'Require the specifically replied-to media or another explicit source link and an operation before using the date. Do not expand date formats, number combinations or quote guesses.'
},null,2));
