// S13: validate the available attachment copy against source records and PNG structure.
const fs=require('node:fs');
const crypto=require('node:crypto');
const zlib=require('node:zlib');
const assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
assert.equal(zlib.crc32(Buffer.from('123456789')),0xcbf43926);
const image=fs.readFileSync(process.argv[2]),exportBytes=fs.readFileSync(process.argv[3]);
const gitHash=bytes=>crypto.createHash('sha1').update(Buffer.from('blob '+bytes.length+'\0')).update(bytes).digest('hex');
if(gitHash(image)!=='86e34ac88e3b5bfaf41ceadb75a7bd0d14649ba8')throw new Error('Image differs from retrieved mirror blob');
if(gitHash(exportBytes)!=='a7fabadb52f4ddc13c25c0639cd6b1217ddd4581')throw new Error('Unexpected message export');
if(image.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw new Error('Invalid PNG signature');
const chunks=[];let offset=8,header=null,ended=false;
while(offset<image.length){
 if(offset+12>image.length)throw new Error('Truncated chunk');
 const length=image.readUInt32BE(offset),type=image.subarray(offset+4,offset+8).toString('ascii'),end=offset+12+length;
 if(end>image.length)throw new Error('Chunk exceeds file');
 const data=image.subarray(offset+8,offset+8+length);
 const crc=image.readUInt32BE(offset+8+length),expected=zlib.crc32(image.subarray(offset+4,offset+8+length));
 if(crc!==expected)throw new Error('CRC mismatch: '+type);
 chunks.push({type,length,crcValid:true});
 if(type==='IHDR')header={width:data.readUInt32BE(0),height:data.readUInt32BE(4),bitDepth:data[8],colorType:data[9],interlace:data[12]};
 offset=end;if(type==='IEND'){ended=true;break;}
}
if(!header||!ended)throw new Error('Missing required PNG endpoints');
const chat=JSON.parse(exportBytes),records=new Map(chat.messages.map(m=>[m.id,m]));
const flat=t=>typeof t==='string'?t:Array.isArray(t)?t.map(x=>typeof x==='string'?x:x.text||'').join(''):'';
const attachment=records.get(8310),creator=records.get(8446).from_id;
if(!attachment)throw new Error('Attachment record missing');
const endorsement=records.get(8311);
if(endorsement.reply_to_message_id!==8310||endorsement.from_id!==creator)throw new Error('No direct attributed endorsement');
const meta=m=>({id:m.id,utcFromUnix:new Date(Number(m.date_unixtime)*1000).toISOString(),replyToMessageId:m.reply_to_message_id||null,
 attributedToCreator:m.from_id===creator,edited:m.edited||null,textSha256:digest(flat(m.text)),textLength:flat(m.text).length});
console.log(JSON.stringify({id:'S13-2026-11-28',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{exportUrl:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',exportGitBlobSha:gitHash(exportBytes),
  imageUrl:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/originals/cosmic_duality_images/barrystyle_2022-12-11_cosmic_duality.png',imageGitBlobSha:gitHash(image),imageSha256:digest(image)},
 attachmentRecord:{...meta(attachment),posterDisplayName:attachment.from,fileName:attachment.file_name,fileSize:attachment.file_size,width:attachment.width,height:attachment.height,
  exportContainsImageBytes:false,copyMatchesRecordedSizeAndDimensions:attachment.file_size===image.length&&attachment.width===header.width&&attachment.height===header.height},
 endorsements:[8311,8315,8328].map(id=>meta(records.get(id))),searchOriginRecord:meta(records.get(8312)),
 png:{header,chunks,trailingBytes:image.length-offset,textMetadataChunks:chunks.filter(c=>['tEXt','iTXt','zTXt'].includes(c.type)).length},
 formatReference:'https://www.w3.org/TR/2025/REC-png-3-20250624/',
 manualVisualObservation:{title:'Cosmic Duality',motif:'Star-filled yin-yang/taijitu figure with two bright centers on a dark cover-like image',method:'Visual inspection; no author, edition or book contents inferred'},
 interpretation:'The message log directly links an attributed creator reply to the image-post record. This supports investigating the image association, not treating its title, bytes, or an unrelated game/book as the demonstrated key.',
 limitations:'The export omits attachment bytes. Matching filename context, size and dimensions is compatible provenance, not cryptographic proof the mirror is the original attachment. Normal PNG structure does not rule out pixel steganography. No AES decryption or solution is established.'
},null,2));
