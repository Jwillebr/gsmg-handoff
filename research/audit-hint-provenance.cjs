// S11: inspect original export records, not the later prose hint digest.
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {digest}=require('./tester.cjs');
const bytes=fs.readFileSync(process.argv[2]);
const gitBlobSha=crypto.createHash('sha1').update(Buffer.from('blob '+bytes.length+'\0')).update(bytes).digest('hex');
if(gitBlobSha!=='a7fabadb52f4ddc13c25c0639cd6b1217ddd4581')throw new Error('Export differs from retrieved Git blob');
const chat=JSON.parse(bytes);
const records=new Map(chat.messages.map(m=>[m.id,m]));
const flatten=t=>typeof t==='string'?t:Array.isArray(t)?t.map(x=>typeof x==='string'?x:x.text||'').join(''):'';
const hint=records.get(8446),reply=records.get(8448);
if(!hint||!reply)throw new Error('Required source records missing');
const text=flatten(hint.text),groups=text.trim().split(/\s+/);
if(!groups.every(g=>/^[01]{8}$/.test(g)))throw new Error('Expected only eight-bit binary groups');
function decode(bits){if(bits.length%8)throw new Error('Unaligned bits');let s='';for(let i=0;i<bits.length;i+=8)s+=String.fromCharCode(parseInt(bits.slice(i,i+8),2));return s;}
const bits=groups.join(''),decoded=decode([...bits].reverse().join(''));
const replyDecoded=flatten(reply.text).replace(/^reversed binary:\s*/i,'').trim();
if(decoded!==replyDecoded)throw new Error('Contemporaneous reply differs from independent decoding');
const privateDir=path.resolve(__dirname,'..','.gsmg-private','source-hints');fs.mkdirSync(privateDir,{recursive:true});
fs.writeFileSync(path.join(privateDir,'message-8446-decoded.txt'),decoded);
const known=['yellowblueprimes','matrixsumlist','lastwordsbeforearchichoice','yinyang'];
const knownLocations=known.map(fragment=>({fragment,indexZeroBased:decoded.indexOf(fragment),occurrences:decoded.split(fragment).length-1}));
function metadata(m){return {id:m.id,sourceLocalDate:m.date,utcFromUnix:m.date_unixtime?new Date(Number(m.date_unixtime)*1000).toISOString():null,
 edited:m.edited||null,textSha256:digest(flatten(m.text)),textLength:flatten(m.text).length};}
const nearby=[5966,5969,8000,8311,8328,8483].map(id=>records.get(id)).filter(Boolean).map(m=>({...metadata(m),
 attributedToSameAccount:m.from_id===hint.from_id,replyToMessageId:m.reply_to_message_id||null}));
console.log(JSON.stringify({
 id:'S11-2026-11-28',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{url:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',
  gitBlobSha,sha256:digest(bytes),bytes:bytes.length,chatName:chat.name,messageCount:chat.messages.length,
  status:'community-hosted export of attributed messages; not cryptographic authentication of Telegram authorship or original edit history'},
 hint:{...metadata(hint),attributedDisplayName:hint.from,attributedAccountId:hint.from_id,binaryGroups:groups.length,bits:bits.length},
 decode:{method:'Remove group whitespace, reverse the entire bitstream, then decode 8-bit ASCII',length:decoded.length,sha256:digest(decoded),
  containsOnlyUnspacedLowercaseLetters:/^[a-z]+$/.test(decoded),hasExplicitWordOrFieldSeparators:/[^a-z]/.test(decoded),
  knownClueLocations:knownLocations,startsWithConcatenatedFourKnownClues:decoded.startsWith(known.join('')),
  explicitLiteralStrings:{xor:decoded.includes('xor'),md5:decoded.includes('md5'),secondanswer:decoded.includes('secondanswer')}},
 reply:{...metadata(reply),independentlyDecodedBytesMatchReplyText:true,sameExportOnly:true},
 contextualRecordMetadata:nearby,
 limitations:'Word boundaries and seven-ingredient recipes are interpretations, not explicit fields in this binary message. Absence of an operator name does not rule it out, but cannot be cited as the creator prescribing it. Edited metadata alone does not prove a textual change. Full export and decoded text remain local.'
},null,2));
