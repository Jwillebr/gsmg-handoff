// S24: can the mathematically forced four-letter Bifid channel carry a direct byte payload?
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private');
const decoded=fs.readFileSync(path.join(root,'bifid-S5','decoded.txt'),'utf8');
assert.equal(digest(decoded),'0c5d984f90e9baefc09f1d3888e62acbd101f9b0194887e2ae88fc6c9967745e');
const html=fs.readFileSync(path.join(root,'sources','salphaseion-2026-11-27.html'));
assert.equal(digest(html),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {dbbi,faed}=extract(html.toString('utf8'));
const alphabet='ABCDEFGHIKLMNOPQRSTUVWXYZ',seed=[...new Set(dbbi.slice(0,13).toUpperCase())].join('');
const key=[...new Set(seed+alphabet)].join('');assert.equal(key,'DBIFHCEGAKLMNOPQRSTUVWXYZ');
const channel=[...decoded].filter((_,i)=>i%2===0);
const bits=channel.map(c=>{const index=key.indexOf(c);const row=Math.floor(index/5),col=index%5;assert.ok(row<=1&&col<=1);return String(row)+String(col);}).join('');
// Independently derive the same bits from the original ciphertext's two row-coordinate halves.
const rowBits=[...faed.toUpperCase()].map(c=>String(Math.floor(key.indexOf(c)/5))).join('');
let direct='';for(let i=0;i<285;i++)direct+=rowBits[i]+rowBits[285+i];
assert.equal(bits,direct);assert.equal(bits.length,570);assert.match(bits,/^[01]+$/);
const whole=bits.slice(0,Math.floor(bits.length/8)*8),residual=bits.slice(whole.length);
const bytes=Buffer.from(whole.match(/.{8}/g).map(x=>parseInt(x,2)));
assert.equal(bytes.length,71);
let strictUtf8=true;try{new TextDecoder('utf-8',{fatal:true}).decode(bytes);}catch{strictUtf8=false;}
const asciiPrintableFraction=[...bytes].filter(b=>b===9||b===10||b===13||b>=32&&b<=126).length/bytes.length;
const keys=inspectPlaintext(bytes),dir=path.join(root,'bifid-binary-S24');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'payload.bin'),bytes);
console.log(JSON.stringify({id:'S24-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{url:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',retrieved:'2026-11-27',inspected:'2026-11-29',htmlSha256:digest(html),faedSha256:digest(faed),s5DecodedSha256:digest(decoded)},
 hypothesis:'Interpret the forced four-letter channel as binary coordinate pairs, rather than treating its existence as evidence of plaintext. A direct encoded text/key payload with zero fill should have usable structure and zero trailing fill bits.',
 definedModel:{keySquare:key,selectedIndices:'Even zero-based indices in the complete 570-character S5 output; no prefix deletion',mapping:{D:'00',B:'01',C:'10',E:'11'},bitOrder:'Row then column; MSB-first bytes from first bit',independentCoordinateDerivationMatches:true,searches:'One fixed mapping; no inversion, reversal, offsets, 4! alphabet permutations or other channel packing'},
 result:{bits:bits.length,wholeBytes:bytes.length,residualBits:residual,zeroFillConditionSatisfied:!residual.includes('1'),payloadSha256:digest(bytes),strictUtf8,asciiPrintableFraction,keys},
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: direct binary-payload prediction; AES target fingerprints unchanged'},
 conclusion:'Nonzero trailing bits reject the stated zero-fill model. Full-byte structure/key checks are reported separately; neither a forced channel nor a short prefix validates a payload.',
 limitations:'Does not rule out another encoding or an encrypted payload. No claim that zero padding was explicitly prescribed. No solution/private key confirmed; decoded bytes remain ignored locally.'
},null,2));
