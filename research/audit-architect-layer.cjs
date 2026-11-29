// S21: reproduce the Architect layer from authenticated upstream bytes, then inspect the 140 claim.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {spawnSync}=require('node:child_process');
const assert=require('node:assert/strict');
const {digest,parseEnvelope,decrypt}=require('./tester.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private'),dir=path.join(root,'phase32-S21');fs.mkdirSync(dir,{recursive:true});
const upstream=fs.readFileSync(path.join(root,'upstream-S16','stage-3.bin'));
assert.equal(digest(upstream),'c4ad94559a44a927c1032cc0e024515f9510a0806a2d14458dbf4a360af9865f');
const b64=upstream.toString('utf8').match(/U2FsdGVkX1\/u\/Exb78Flah[A-Za-z0-9+/=\r\n]+/)[0].replace(/\s/g,'');
const envelope=parseEnvelope(Buffer.from(b64,'base64'));
const p=decrypt(envelope,Buffer.from(digest('jacquefrescogiveitjustonesecondheisenbergsuncertaintyprinciple')),'sha256');
assert.ok(p);assert.equal(digest(p),'b82afeb86f9e50848220f9b64b744b821400308aea273a1c949b9d2d0e408a34');
const input=path.join(dir,'plaintext.bin'),output=path.join(dir,'beaufort-cipher.bin');fs.writeFileSync(input,p);
const converter=path.join(__dirname,'convert-phase32-ebcdic.ps1');
const conversion=spawnSync('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',converter,'-InputPath',input,'-OutputPath',output],{encoding:'utf8'});
if(conversion.status!==0)throw new Error('CP1141 conversion failed: '+conversion.stderr);
const cipher=fs.readFileSync(output,'ascii').toUpperCase();
assert.match(cipher,/^[A-Z]{1539}$/);
const beaufort=(text,key)=>[...text].map((c,i)=>String.fromCharCode(65+(key.charCodeAt(i%key.length)-c.charCodeAt(0)+26)%26)).join('');
assert.equal(beaufort('B','D'),'C');
const key='THEMATRIXHASYOU',plain=beaufort(cipher,key);
assert.equal(beaufort(plain,key),cipher);
const archivePath=process.argv[2]||path.join(os.tmpdir(),'gsmg-public-puzzlehunt','README.md');
const archive=fs.readFileSync(archivePath);
assert.equal(digest(archive),'ce43cd6d13c3dbb828d7c5a677ada23a925b851e33184ca9c5580863a124f875');
const quoted=archive.toString('utf8').match(/```\s*\n(YOUR LIFE IS THE SUM[\s\S]*?)```/)[1].replace(/[^A-Z]/g,'');
assert.equal(plain,quoted);
fs.writeFileSync(path.join(dir,'beaufort-plaintext.txt'),plain);
const phrase='WORTHHUNDREDFOURTYOFTHEINVESTMENT';assert.ok(plain.includes(phrase));
console.log(JSON.stringify({id:'S21-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),converterSha256:digest(fs.readFileSync(converter)),
 sources:{liveUpstream:'https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself',retrieved:'2026-11-28',upstreamPlaintextSha256:digest(upstream),historicalRecipe:'https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/README.md',archiveSha256:digest(archive)},
 knownGate:{envelopeSha256:envelope.sha256,KDF:'EVP_BytesToKey SHA-256, AES-256-CBC, strict PKCS#7; known ASCII hexadecimal SHA256 passphrase',plaintextSha256:digest(p),priorIndependentOpenSslValidation:'S16 and phase32 verification; not rerun here'},
 transcode:{direction:'Interpret raw byte values as ISO-8859-1 characters, then ENCODE those characters with .NET CP1141 using exception fallbacks',bytes:1539,asciiLowercaseOnly:true,cipherSha256:digest(cipher.toLowerCase()),note:'Decoding raw bytes as CP1141 is the opposite operation and does not reproduce the archived lowercase ciphertext'},
 beaufort:{key,formula:'P=(K-C) mod 26, A=0',plaintextLength:plain.length,plaintextSha256:digest(plain),equalsNormalizedArchivedPlaintext:true,involutionChecked:true},
 wording:{investmentPhrasePresent:true,investmentPhraseOffsetZeroBased:plain.indexOf(phrase),literalBytePresent:plain.includes('BYTE'),literalOffsetPresent:plain.includes('OFFSET'),finding:'The authenticated layer mentions hundred fourty of the investment. Assigning it to byte offset 140 is an additional hypothesis, not the literal instruction.'},
 cryptography:{knownGateDecryptions:1,unknownTargetDecryptions:0,newCandidates:0,unknownTargetsUnchanged:true},
 next:'Use the now-reproduced Architect wording as a constraint; do not promote byte 140 or seven mandatory password fields to creator instructions. Another encoding or layering model needs an explicit bridge.',
 limitations:'This reproduces a previously solved historical layer, not Cosmic Duality. Whitespace/hyphens are supplied by the archive; underlying result is 1539 unspaced uppercase letters. No solution/private key confirmed; plaintext stays ignored locally.'
},null,2));
