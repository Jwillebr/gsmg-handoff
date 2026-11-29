// S27: check the inherited physical/ghost lead against its actual primary issue text.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {addressForSecret,PUZZLE_ADDRESS}=require('./key-material.cjs');
const file=path.resolve(__dirname,'..','.gsmg-private','sources','github-issue-78-2026-11-29.json');
const snapshot=fs.readFileSync(file),issue=JSON.parse(snapshot),body=issue.body;
assert.equal(issue.number,78);assert.equal(issue.html_url,'https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/78');
const section=body.split('Raw Binary String (730 bits):')[1]?.split('B. THE BETTER HALF')[0];assert.ok(section);
const binaryLines=section.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
assert.ok(binaryLines.every(s=>/^[01]+$/.test(s)));
const bits=binaryLines.join('');assert.equal(bits.length,890);
const entries=[...body.matchAll(/^(\d+)\. ([^\n]+)\r?\n\s+Source:/gm)].map(m=>({index:Number(m[1]),value:m[2].trim()}));
assert.deepEqual(entries.map(x=>x.index),Array.from({length:16},(_,i)=>i+1));
const concatenation=entries.map(x=>x.value).join('');assert.equal(concatenation.length,372);
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest();
function publicKeyAddress(pub){
 crypto.ECDH.convertKey(pub,'secp256k1'); // Reject invalid curve points.
 const hash=crypto.createHash('ripemd160').update(sha(pub)).digest(),payload=Buffer.concat([Buffer.from([0]),hash]);
 const checked=Buffer.concat([payload,sha(sha(payload)).subarray(0,4)]);
 let n=BigInt('0x'+checked.toString('hex')),result='';const alphabet='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
 while(n){result=alphabet[Number(n%58n)]+result;n/=58n;}for(const b of checked){if(b!==0)break;result='1'+result;}
 return result;
}
// Cross-check the public-key route against the previously validated secret-to-address helper.
const fixtureSecret=Buffer.alloc(32);fixtureSecret[31]=1;
const fixture=crypto.createECDH('secp256k1');fixture.setPrivateKey(fixtureSecret);
assert.equal(publicKeyAddress(fixture.getPublicKey(null,'uncompressed')),addressForSecret(fixtureSecret,false));
const pub=Buffer.from(body.match(/PublicKey Target:\s*([0-9a-f]+)/i)[1],'hex');assert.equal(pub.length,65);
const derived=publicKeyAddress(pub);assert.equal(derived,PUZZLE_ADDRESS);
console.log(JSON.stringify({id:'S27-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{url:issue.html_url,apiUrl:'https://api.github.com/repos/puzzlehunt/gsmgio-5btc-puzzle/issues/78',retrieved:'2026-11-29',method:'Connected GitHub fetch, original issue resource',snapshotSha256:digest(snapshot),bodySha256:digest(body),createdAt:issue.created_at,updatedAt:issue.updated_at,comments:issue.comments},
 fragmentCountAudit:{claimedBits:730,actualBits:bits.length,wholeBytes:Math.floor(bits.length/8),remainingBits:bits.length%8,claimedPhysicalBytes:112,claimedMatchingBytes:91,bitStringSha256:digest(bits),finding:'The literal bit lines are not 730 bits and do not form 91 or 112 complete bytes. Padding/truncation would be an additional unspecified operation; no such operation was applied.'},
 passwordListAudit:{entries:entries.length,claimedConcatenatedCharacters:372,actualConcatenatedCharacters:concatenation.length,exactCountMatches:true,concatenationSha256:digest(concatenation),finding:'The length claim is correct. This does not authenticate the entries as sixteen intended passwords or establish the prescribed combination.'},
 publicKeyAudit:{bytes:pub.length,validSecp256k1Point:true,publicKeySha256:digest(pub),derivedMainnetUncompressedP2pkh:derived,matchesPuzzleAddress:true,routeCrossChecked:true,finding:'The posted public key corresponds to the public puzzle address. This is not a private-key recovery or proof that the proposed halves/offsets are correct.'},
 unresolvedClaims:['No transaction IDs or raw transactions are supplied for the alleged OP_RETURN messages, so their provenance was not verified here','The issue supplies alternatives for 140 (nonce bias, iterations, byte offset) without a reproducible selection rule','S22 already shows that the source does not literally supply the claimed secondanswer value','Signature R/S/Z provenance and mathematical verification were not checked in this bounded audit'],
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: count and public-key consistency checks; no private-key or nonce search'},
 next:'Require a reproducible fragment extraction and transaction provenance before considering this issue as a numerical constraint. Do not pad/truncate its inconsistent bits to force a half-key model.',
 limitations:'Original issue authorship is a community proposal, not a creator endorsement. Some independently checkable details are correct and others inconsistent; neither blanket acceptance nor blanket dismissal is justified. No solution confirmed.'
},null,2));
