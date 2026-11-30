// S39: test one source-motivated seven-bit packing model after tracing the ASCII-127 remark.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private');
const decoded=fs.readFileSync(path.join(root,'bifid-S5','decoded.txt'),'utf8');
assert.equal(digest(decoded),'0c5d984f90e9baefc09f1d3888e62acbd101f9b0194887e2ae88fc6c9967745e');
const s5=JSON.parse(fs.readFileSync(path.join(__dirname,'bifid-prefix-S5.json'),'utf8').replace(/^\uFEFF/,''));
const s37=JSON.parse(fs.readFileSync(path.join(__dirname,'ascii127-context-S37.json'),'utf8').replace(/^\uFEFF/,''));
assert.equal(s37.originalRemark.record,32613);assert.equal(s37.externalCodeCheck.decimal,127);
const rfc=fs.readFileSync(path.join(root,'sources','rfc20-ascii.txt'));assert.equal(digest(rfc),s37.sources.rfcSnapshotSha256);
const pack7=bits=>{assert.match(bits,/^[01]+$/);const length=Math.floor(bits.length/7)*7;return {bytes:Buffer.from(bits.slice(0,length).match(/.{7}/g).map(x=>parseInt(x,2))),residual:bits.slice(length)};};
assert.equal(pack7('10000011011010').bytes.toString('ascii'),'AZ');
assert.equal(pack7('1000001101101001').residual,'01');
assert.equal(pack7('1111111').bytes[0],127);assert.equal(pack7('0000000').bytes[0],0);
const key=s5.keySquare;assert.equal(key,'DBIFHCEGAKLMNOPQRSTUVWXYZ');
const bits=[...decoded].filter((_,i)=>i%2===0).map(c=>{
 const n=key.indexOf(c),row=Math.floor(n/5),col=n%5;assert.ok(row>=0&&row<=1&&col>=0&&col<=1);return String(row)+String(col);
}).join('');assert.equal(bits.length,570);
const {bytes,residual}=pack7(bits);
const del=[...bytes].filter(n=>n===127).length,controls=[...bytes].filter(n=>n<32).length,graphic=[...bytes].filter(n=>n>=32&&n<=126).length;
const allowedWhitespace=[...bytes].filter(n=>n===9||n===10||n===13).length;
assert.equal(del+controls+graphic,bytes.length);
const withoutDel=Buffer.from([...bytes].filter(n=>n!==127));assert.ok(withoutDel.equals(bytes));
const dir=path.join(root,'sevenbit-S39');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'payload.bin'),bytes);
console.log(JSON.stringify({id:'S39-2026-11-30',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{pageUrl:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27',s5OutputSha256:digest(decoded),s37ArtifactSha256:digest(fs.readFileSync(path.join(__dirname,'ascii127-context-S37.json'))),rfcUrl:s37.sources.rfcUrl,rfcSnapshotSha256:digest(rfc),rfcRetrieved:s37.sources.rfcRetrieved},
 rationale:'S37 independently traced the explicit ASCII-127 remark. Test whether the fixed binary channel already reconstructed in S24 is packed as seven-bit ASCII rather than eight-bit bytes; do not change the alphabet, channel, origin or direction.',
 model:'Full 570-bit S24 coordinate channel, fixed row/column bit order, first bit as origin, consecutive seven-bit MSB-first values. Test residual bits as zero fill and count literal DEL codes; do not remove other control characters or trailing source bits to improve text.',
 controls:'Hand-derived AZ bit string, residual handling, DEL and NUL fixtures passed',
 result:{bits:bits.length,characters:bytes.length,remainingBits:residual,zeroFillConditionSatisfied:!residual.includes('1'),delCharacters:del,below32Characters:controls,allowedTabLfCr:allowedWhitespace,otherBelow32Characters:controls-allowedWhitespace,graphicAsciiCharacters:graphic,graphicFraction:graphic/bytes.length,payloadSha256:digest(bytes),deletingLiteralDelChangesPayload:!withoutDel.equals(bytes),keys:inspectPlaintext(bytes)},
 conclusion:'The fixed seven-bit interpretation has 18 non-tab/LF/CR below-32 characters, no DEL to remove and nonzero remaining bits. It does not establish a direct printable instruction/key payload or the stated zero-fill framing.',
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: direct encoding prediction; no random-looking byte hash was promoted to a new password',targetFingerprintReference:'research/checkpoint-L14.json; no AES work or target change'},
 limitations:'RFC 20 specifies seven-bit codes embedded in eight-bit bytes, not this packed-bit puzzle model. The remark motivates a test but does not prescribe this channel or packing. No offset, inversion or alternative channel search; other DEL meanings remain open. No confirmed solution.'
},null,2));
