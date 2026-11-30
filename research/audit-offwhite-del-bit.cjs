// S43: combine independently sourced observations, then test one exact DEL-based deletion prediction.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private');
const read=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f),'utf8').replace(/^\uFEFF/,''));
const grid=read('original-grid-2026-11-27.json'),palette=read('grid-palette-2026-11-28.json'),s3=read('marker-alignment-S3.json'),s6=read('byte-bridge-S6.json'),s11=read('hint-provenance-S11.json'),s37=read('ascii127-context-S37.json');
const image=fs.readFileSync(path.join(root,'sources','grid-live-2026-11-27.png'));
assert.equal(digest(image),grid.imageSha256);assert.equal(palette.imageSha256,grid.imageSha256);assert.equal(s6.imageSha256,grid.imageSha256);
assert.deepEqual(palette.offWhiteCells,{'7,4':625});assert.equal(palette.palette.fefefe,625);
assert.equal(s37.externalCodeCheck.decimal,127);assert.equal(s37.externalCodeCheck.name,'DEL / Delete');
assert.ok(s11.decode.method.toLowerCase().includes('reverse the entire bitstream'));
const exportBytes=fs.readFileSync(path.join(root,'sources','telegram-puzzle-2026-09-13.json'));
assert.equal(digest(exportBytes),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const related=JSON.parse(exportBytes).messages.find(m=>m.id===66395);assert.ok(related);
const relatedText=typeof related.text==='string'?related.text:related.text.map(x=>typeof x==='string'?x:x.text||'').join('');
assert.ok(relatedText.includes('01111111')&&relatedText.includes('11111110'));
function reverse8(n){let out=0;for(let i=0;i<8;i++){out=out*2+(n&1);n>>=1;}return out;}
assert.equal(reverse8(1),128);assert.equal(reverse8(128),1);assert.equal(reverse8(0x96),0x69);
assert.equal(reverse8(254),127);assert.equal(reverse8(255),255);
const directions=[[1,0],[0,1],[-1,0],[0,-1]],visited=new Set();let r=0,c=0,d=0,bits='',selected=-1;
for(let i=0;i<196;i++){
 const kind=grid.rows[r][c];assert.ok('01BY'.includes(kind));bits+=kind==='1'||kind==='B'?'1':'0';
 if(r===s6.offWhite.rowZeroBased&&c===s6.offWhite.columnZeroBased)selected=i;
 visited.add(`${r},${c}`);let nr=r+directions[d][0],nc=c+directions[d][1];
 if(nr<0||nr>=14||nc<0||nc>=14||visited.has(`${nr},${nc}`)){d=(d+1)%4;nr=r+directions[d][0];nc=c+directions[d][1];}r=nr;c=nc;
}
assert.equal(selected,163);assert.equal(selected,s6.offWhite.spiralIndexZeroBased);assert.equal(bits[selected],'0');
const bytesFrom=bitString=>Buffer.from(bitString.slice(0,Math.floor(bitString.length/8)*8).match(/.{8}/g).map(s=>parseInt(s,2)));
assert.equal(bytesFrom(bits).toString('ascii'),s3.recoveredUrl);assert.equal(bits.slice(192),'0000');
const deleted=bits.slice(0,selected)+bits.slice(selected+1),payload=bytesFrom(deleted),tail=deleted.slice(payload.length*8);
let text='',strictUtf8=true;try{text=new TextDecoder('utf-8',{fatal:true}).decode(payload);}catch{strictUtf8=false;}
const validRoute=strictUtf8&&/^gsmg\.io\/[A-Za-z0-9/_-]+$/.test(text);assert.equal(validRoute,false);
const dir=path.join(root,'offwhite-del-S43');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'deleted-bit.bin'),payload);
console.log(JSON.stringify({id:'S43-2026-11-30',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{imageUrl:grid.source,imageRetrieved:grid.fetchedDate,imageSha256:digest(image),s6ArtifactSha256:digest(fs.readFileSync(path.join(__dirname,'byte-bridge-S6.json'))),s11ArtifactSha256:digest(fs.readFileSync(path.join(__dirname,'hint-provenance-S11.json'))),s37ArtifactSha256:digest(fs.readFileSync(path.join(__dirname,'ascii127-context-S37.json')))},
 numericalBridge:{offWhiteGrayChannelHex:'fe',offWhiteGrayChannelDecimal:254,eightBitRepresentation:'11111110',reversedEightBits:'01111111',reversedValue:127,verifiedAsciiName:'DEL / Delete',unchangedOrdinaryWhite:reverse8(255)===255,scope:'Bytewise reversal is motivated by the bit-reversal method demonstrated in S11; applying it to RGB channels is a hypothesis, not an explicit source instruction.'},
 relatedCommunityRecord:{id:66395,attributedToCreator:related.from_id==='user9815232',textSha256:digest(relatedText),scope:'This solver record also juxtaposes the 127/254 bit patterns. Its underdefined prime-comparison recipe was not adopted; the present operation is the single marked-bit deletion test.'},
 hypothesis:'If the uniquely marked grid cell is an encoded DEL marker, remove exactly its one logical bit from the demonstrated URL spiral before byte framing. Predict another valid route without guessing replacements.',
 model:'Original grid/direction/origin, selected zero-based bit 163, delete one bit only, regroup from original first bit in eight-bit MSB-first bytes. No additional offsets, flips, byte deletion, URL substitutions or hashing.',
 result:{originalBits:bits.length,deletedPositionZeroBased:selected,deletedPositionOneBased:selected+1,resultBits:deleted.length,fullBytes:payload.length,remainingBits:tail,strictUtf8,nonAsciiBytes:[...payload].filter(n=>n>127).length,knownHostPrefixPreserved:payload.subarray(0,8).toString('ascii')==='gsmg.io/',syntacticallyValidDecodedRoute:validRoute,payloadSha256:digest(payload)},
 distinction:'S9 removed or changed an entire selected URL byte; this test removes the marked logical bit before decoding. No URL request was made from the invalid output.',
 cryptography:{newPasswords:0,AESDecryptions:0,networkRouteProbes:0,KDF:'Not applicable: exact deletion/route prediction; all AES target fingerprints unchanged'},
 limitations:'The 254-to-127 relationship is exact but not a unique possible numerical operation or proof of an intended DEL marker. The named ASCII remark does not identify this object/operator. Failure rejects only this single bit-deletion route model, not every use of the marker. No solution confirmed; derived bytes stay ignored locally.'
},null,2));
