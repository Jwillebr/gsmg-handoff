// S12: distinguish source context from later interpretations of numeric hints.
const fs=require('node:fs');
const crypto=require('node:crypto');
const {digest}=require('./tester.cjs');
const bytes=fs.readFileSync(process.argv[2]),image=fs.readFileSync(process.argv[3]);
const blob=crypto.createHash('sha1').update(Buffer.from('blob '+bytes.length+'\0')).update(bytes).digest('hex');
if(blob!=='a7fabadb52f4ddc13c25c0639cd6b1217ddd4581')throw new Error('Unexpected source export');
const chat=JSON.parse(bytes),records=new Map(chat.messages.map(m=>[m.id,m]));
const flat=t=>typeof t==='string'?t:Array.isArray(t)?t.map(x=>typeof x==='string'?x:x.text||'').join(''):'';
const creator=records.get(8446).from_id;
const get=id=>{const m=records.get(id);if(!m)throw new Error('Missing record '+id);return m;};
const metadata=id=>{const m=get(id);return {id,attributedToCreator:m.from_id===creator,utcFromUnix:new Date(Number(m.date_unixtime)*1000).toISOString(),
  replyToMessageId:m.reply_to_message_id||null,edited:m.edited||null,textLength:flat(m.text).length,textSha256:digest(flat(m.text))};};
const checks={
 coordinatesInCreatorMessage:/-41\s*,\s*-17/.test(flat(get(1837).text))&&get(1837).from_id===creator,
 precedingParcelDiscussion:/parcel/i.test(flat(get(1835).text)),
 precedingExplicitGameClarification:/game/i.test(flat(get(1836).text)),
 smallPrimeSetFromSolver:get(5963).from_id!==creator&&/2,3,5,7/.test(flat(get(5963).text)),
 primeAcknowledgementFromCreator:get(5966).from_id===creator&&/prime part/i.test(flat(get(5966).text)),
 laterHintRemarkFromCreator:get(5969).from_id===creator&&/hint/i.test(flat(get(5969).text)),
 dimension14x15FromSolver:get(5977).from_id!==creator&&/14x15/i.test(flat(get(5977).text)),
 halfMatrixInterpretationFromSolver:get(5976).from_id!==creator&&/matrix/i.test(flat(get(5976).text))
};
if(Object.values(checks).some(v=>!v))throw new Error('Source does not support expected context; review manually');
console.log(JSON.stringify({id:'S12-2026-11-28',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{url:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',gitBlobSha:blob,sha256:digest(bytes)},
 records:[1826,1835,1836,1837,5963,5966,5969,5976,5977].map(metadata),checks,
 screenshotCorroboration:{url:'https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/photo_2020-04-26_09-24-30.jpg',
  bytes:image.length,sha256:digest(image),manualObservation:{method:'Visual inspection of the top-left map overlay; not OCR',parcelLabel:'GSMG.io Puzzle piece',coordinates:[-41,-17]}},
 conclusions:{numericPairContext:'Game/parcel location context, corroborated visually by map coordinates; not evidence for choosing these as signed DBBI primes.',
 primeContext:'Prime relevance is acknowledged, but the 2/3/5/7 set and 14x15 dimensions are solver suggestions, not explicit creator instructions in these records.'},
 caveats:'Community-export authorship attribution and edit history remain unverified independently. Adjacent messages without reply links support context but do not establish an unambiguous referent. This audit does not rule out those numbers appearing elsewhere for other reasons; no cryptographic solve is claimed.'
},null,2));
