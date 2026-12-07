// S99: test issue 56's literal decoded-text assertion against its exact named output.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest,loadTargets}=require('./tester.cjs');
const sourcePath='.gsmg-private/sources/github-issue56-S99.json';
const sourceBytes=fs.readFileSync(sourcePath),source=JSON.parse(sourceBytes);
const inputPath='.gsmg-private/issue103-S55/cosmic.bin',bytes=fs.readFileSync(inputPath);
const expected='4f7a1e4efe4bf6c5581e32505c019657cb7b030e90232d33f011aca6a5e9c081';
assert.equal(bytes.length,1327);assert.equal(digest(bytes),expected);
assert.ok(source.issue.body.includes(expected));
const phrases=['THE SUM OF ALL CHOICES CONVERGING HERE','THE ARCHITECTS CHOICE WAS NEVER YOURS','FINAL CHOICE AND ITS YOURS TO MAKE'];
phrases.forEach(p=>assert.ok(source.issue.body.includes(p)));
const checks=phrases.map(text=>({phraseSha256:digest(Buffer.from(text)),bytes:Buffer.byteLength(text),literalOffset:bytes.indexOf(Buffer.from(text)),asciiCaseInsensitiveOffset:bytes.toString('latin1').toUpperCase().indexOf(text)}));
let strictUtf8=true;try{new TextDecoder('utf-8',{fatal:true}).decode(bytes);}catch{strictUtf8=false;}
const independent=spawnSync('py',['-c','import sys,json,hashlib; b=open(sys.argv[1],"rb").read(); p=json.loads(sys.argv[2]); print(json.dumps({"sha256":hashlib.sha256(b).hexdigest(),"offsets":[b.find(x.encode("ascii")) for x in p],"foldedOffsets":[b.upper().find(x.encode("ascii")) for x in p]}))',inputPath,JSON.stringify(phrases)],{encoding:'utf8'});
assert.equal(independent.status,0,independent.stderr);const py=JSON.parse(independent.stdout);
assert.equal(py.sha256,expected);assert.deepEqual(py.offsets,checks.map(x=>x.literalOffset));assert.deepEqual(py.foldedOffsets,checks.map(x=>x.asciiCaseInsensitiveOffset));
assert.equal(strictUtf8,false);assert.ok(checks.every(x=>x.literalOffset===-1&&x.asciiCaseInsensitiveOffset===-1));
const all=[source.issue,...source.comments];
const schema=all.map(x=>({url:x.html_url,headerOperandMentions:/\b(header|operand)\b/i.test(x.body)}));
console.log(JSON.stringify({id:'S99-2026-12-07',complete:true,auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),sourceCacheSha256:digest(sourceBytes),sourceUrl:source.issue.html_url,retrievedAt:source.retrievedAt,sourceCreatedAt:source.issue.created_at,sourceUpdatedAt:source.issue.updated_at,
 hypothesis:'The exact 1327-byte output fingerprint claimed by issue 56 directly contains its three fully quoted decoded lines.',
 input:{bytes:bytes.length,sha256:digest(bytes),origin:'S55 independently reproduced AES-256-CBC / EVP_BytesToKey MD5 output; no repeat decryption'},
 checks,strictUtf8,independentPython:{sha256:py.sha256,exactSearchMatchesNode:true,asciiCaseInsensitiveSearchMatchesNode:true},
 counts:{phrases:phrases.length,nodeSearches:checks.length*2,pythonSearches:checks.length*2,sourceRecords:all.length,aesDecryptions:0,newPasswords:0},
 headerOperandSourceCheck:schema,canonicalTargets:loadTargets().map(t=>({name:t.name,sha256:t.sha256})),
 result:'None of the three fully quoted lines occurs literally or ignoring ASCII case in the exact named binary output. The output is not strict UTF-8. The issue does not reproduce its asserted readable decoded text directly from the hash-named result.',
 limitations:'This excludes direct literal/ASCII-case-folded inclusion only. No unspecified downstream decoding, compression, cipher, source date authenticity or creator intent is adjudicated. Reactions and other commenters are not evidence of cryptographic correctness. No funding or contact is warranted by this unsupported assertion.',
 next:'Require an exact independently specified downstream transformation or header/operand schema. Do not treat narrative text or donation claims as a solved layer or synthesize passwords from them.'},null,2));
