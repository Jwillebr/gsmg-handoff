// One source-specified seven-token XOR claim, one identified target, two supported digests.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest,loadTargets,decrypt,derive,assess}=require('./tester.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const raw=fs.readFileSync('.gsmg-private/sources/github-issue56-S99.json'),source=JSON.parse(raw);
const comment=source.comments.find(x=>x.id===5285528019);assert.ok(comment);
const matches=[...comment.body.matchAll(/Token ([1-7]): (\S+)/g)];assert.equal(matches.length,7);
assert.deepEqual(matches.map(x=>Number(x[1])),[1,2,3,4,5,6,7]);
const tokens=matches.map(x=>x[2]);assert.equal(tokens[5],'HASHTHETEXT');
const password=Buffer.alloc(32);
for(const token of tokens){const h=crypto.createHash('sha256').update(token,'utf8').digest();for(let i=0;i<32;i++)password[i]^=h[i];}
const claimed=Buffer.from(comment.body.match(/Master XOR Key \(Hex\): ([a-f0-9]{64})/)[1],'hex');assert.ok(password.equals(claimed));
assert.equal(digest(password),'a7772dec233cfd8aecad045ef8b29b983392daa7b147ead48ff97f1c6e6750e2');
const python=spawnSync('py',['-c','import sys,json,hashlib,functools; ts=json.loads(sys.argv[1]); n=functools.reduce(int.__xor__,(int.from_bytes(hashlib.sha256(t.encode()).digest(),"big") for t in ts)); print(hashlib.sha256(n.to_bytes(32,"big")).hexdigest())',JSON.stringify(tokens)],{encoding:'utf8'});
assert.equal(python.status,0,python.stderr);assert.equal(python.stdout.trim(),digest(password));
const target=loadTargets().find(t=>t.name==='cosmic');
const manifest={id:'S100',generatorSha256:digest(fs.readFileSync(__filename)),coreTesterSha256:digest(fs.readFileSync('research/tester.cjs')),sourceCacheSha256:digest(raw),sourceUrl:comment.html_url,retrievedAt:source.retrievedAt,commentCreatedAt:comment.created_at,commentUpdatedAt:comment.updated_at,tokensSha256:digest(JSON.stringify(tokens)),passwordSha256:digest(password),passwordBytes:32,encoding:'raw XOR of seven UTF-8 token SHA-256 digests; duplicate token cancels',targetEnvelopeSha256:target.sha256,ciphertextBytes:target.ciphertext.length,digests:['md5','sha256'],KDF:'EVP_BytesToKey one iteration',cipher:'AES-256-CBC with strict PKCS#7'};
const checkpoint='research/alternative-token-S100.json',manifestSha256=digest(JSON.stringify(manifest));
if(fs.existsSync(checkpoint)){const old=JSON.parse(fs.readFileSync(checkpoint,'utf8').replace(/^\uFEFF/,''));assert.equal(old.manifestSha256,manifestSha256);assert.ok(old.complete);console.log('Completed manifest unchanged; no decryptions repeated.');process.exit(0);}
const directory='.gsmg-private/alternative-token-S100';fs.mkdirSync(directory,{recursive:true});
const openssl='C:\\Program Files\\Git\\usr\\bin\\openssl.exe',results=[];let calls=0;
for(const md of manifest.digests){
 let prev=Buffer.alloc(0),material=Buffer.alloc(0);
 while(material.length<48){const r=spawnSync(openssl,['dgst','-'+md,'-binary'],{input:Buffer.concat([prev,password,target.salt])});assert.equal(r.status,0);prev=r.stdout;material=Buffer.concat([material,prev]);calls++;}
 const node=derive(password,target.salt,md);assert.ok(node.key.equals(material.subarray(0,32)));assert.ok(node.iv.equals(material.subarray(32,48)));
 const plain=decrypt(target,password,md),cli=spawnSync(openssl,['enc','-aes-256-cbc','-d','-nosalt','-K',node.key.toString('hex'),'-iv',node.iv.toString('hex')],{input:target.ciphertext});
 assert.equal(cli.status===0,plain!==null);
 const result={md,validPkcs7:plain!==null,independentCliPaddingResultMatches:true,independentCliKdfMatches:true};
 if(plain){assert.ok(cli.stdout.equals(plain));fs.writeFileSync(`${directory}/${md}.bin`,plain);const inspection=inspectPlaintext(plain);fs.writeFileSync(`${directory}/${md}-inspection.json`,JSON.stringify(inspection,null,2));Object.assign(result,{bytes:plain.length,sha256:digest(plain),assessment:assess(plain),independentCliAllBytesMatch:true});}
 results.push(result);
}
const artifact={manifest,manifestSha256,complete:true,completedAt:new Date().toISOString(),publicXorClaimMatches:true,independentPythonXorMatches:true,results,counts:{distinctRawPasswords:1,nodeAesDecryptions:2,cliAesDecryptions:2,cliDigestCalls:calls,tokenVariants:0},limitations:'A community recipe reproduction only. Actual audio HASHTHETEXT was reproduced in S79, but its substitution here and secondanswer provenance are not creator-authenticated. Coverage is this single target and raw password, not hex encodings or other envelopes.',next:'Do not repeat this exact raw XOR/target/digest combination. Require an independent rule for further transformations; no recipe or encoding sweep.'};
fs.writeFileSync(checkpoint,JSON.stringify(artifact,null,2)+'\n');console.log(JSON.stringify(artifact,null,2));
