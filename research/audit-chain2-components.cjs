// S98: reproduce one published WIF-password step and reconstruct the S96 password.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest,derive,decrypt,assess,loadTargets}=require('./tester.cjs');
const {decodeWif,inspectPlaintext}=require('./key-material.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
assert.equal(digest(fs.readFileSync('research/tester.cjs')),'442c49ef658688c5ce78d5908869d5c46c91025345338b48b014ead593422dd5');
const sourceRaw=fs.readFileSync('.gsmg-private/sources/github-claim-chain4-S96.json'),source=JSON.parse(sourceRaw);
const body=source.comment.body,wifMatch=body.match(/Password: WIF\(uncompressed\) of K_C1\s+(5[1-9A-HJ-NP-Za-km-z]{50})/);
assert.ok(wifMatch);assert.ok(body.includes('E_C || E_S || E_B[:2]'));
const outer=fs.readFileSync('.gsmg-private/issue108-S53/plaintext.bin');
const cosmic=fs.readFileSync('.gsmg-private/issue103-S55/cosmic.bin');
assert.equal(digest(outer),'1449a2178eea7c0e3fabac8c1ad2afa294be4fc1800c594a025a056e88c626bf');
assert.equal(digest(cosmic),'4f7a1e4efe4bf6c5581e32505c019657cb7b030e90232d33f011aca6a5e9c081');
const secret=outer.subarray(0,32),decodedWif=decodeWif(wifMatch[1]);
assert.ok(decodedWif.secret.equals(secret));assert.equal(decodedWif.compressed,false);
const sha=b=>crypto.createHash('sha256').update(b).digest();
const payload=Buffer.concat([Buffer.from([0x80]),secret]);
const checked=Buffer.concat([payload,sha(sha(payload)).subarray(0,4)]),alphabet='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
let n=BigInt('0x'+checked.toString('hex')),wif='';
while(n){wif=alphabet[Number(n%58n)]+wif;n/=58n;}
assert.equal(wif,wifMatch[1]);
const publishedKey=Buffer.from(body.match(new RegExp(outer.subarray(64).toString('hex')+'[0-9a-f]{34}','i'))[0],'hex');
assert.equal(publishedKey.length,32);
const priorPaths=[1,2,3,4].map(n=>`research/candidates-L${n}.txt`).concat([
  'bifid-L5','vic-L6','zeroed-L7','beaufort-L8','first-piece-L9','prime-grid-L10','stripped-L11','faed-rectangle-L12','faed-zero-L13','bifid-radix9-L14'
].map(p=>`.gsmg-private/${p}/candidates.txt`));
const union=new Set(),oldInputs=[];
for(const [batch,file] of priorPaths.map((p,i)=>[i+1,p]).concat([[16,'.gsmg-private/terminal-L16/candidates.txt'],[17,'.gsmg-private/zero-matrix-L17/candidates.txt'],[18,'.gsmg-private/seven-rows-L18/candidates.txt']])){
  const b=fs.readFileSync(file),state=read(`research/checkpoint-L${batch}.json`);
  assert.ok(state.complete);assert.equal(digest(b),state.manifest.inputSha256);
  b.toString('utf8').replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean).forEach(p=>union.add(p));oldInputs.push({batch,inputSha256:digest(b)});
}
assert.equal(union.size,622);assert.equal(union.has(wif),false);
const target=loadTargets().find(t=>t.name==='phase32end');
assert.equal(target.salt.toString('hex'),'b45a5e3d827593ca');
const password=Buffer.from(wif,'ascii'),digests=['sha256','md5'];
const manifest={id:'S98-chain2-components',generatorSha256:digest(fs.readFileSync(__filename)),
  coreTesterSha256:digest(fs.readFileSync('research/tester.cjs')),keyInspectorSha256:digest(fs.readFileSync('research/key-material.cjs')),
  sourceCacheSha256:digest(sourceRaw),sourceUrl:source.comment.html_url,retrievedAt:source.retrievedAt,
  outerPlaintextSha256:digest(outer),cosmicPlaintextSha256:digest(cosmic),
  priorChain4AuditSha256:digest(fs.readFileSync('research/chain4-claim-S96.json')),
  target:{name:target.name,envelopeSha256:target.sha256},passwordEncoding:'ASCII uncompressed mainnet WIF of S53 first 32 bytes',
  passwordBytes:password.length,passwordSha256:digest(password),wifEncodingMatchesPublishedValue:true,
  publishedKeySha256:digest(publishedKey),priorDistinctFullTargetCandidates:union.size,oldInputs,
  scope:'One published password on the one canonical salt-identified envelope, both supported EVP digests, AES256CBC strict PKCS7. Source-designated 32/32/15 fields only; no slice, encoding, key-combination or password search.',
  componentScheme:'E_C=outer[64:79]; E_S=new79bytePlaintext[64:79]; E_B[:2]=existingCosmic[64:66]. The scheme is a community assertion, not independently established field semantics.',digests};
const manifestHash=digest(JSON.stringify(manifest)),checkpoint='research/chain2-components-S98.json';
let state={manifest,manifestHash,next:0,complete:false,counts:{nodeDecryptions:0,validPadding:0,cliDigestCalls:0,cliDecryptions:0,
  reconstructedPasswordMatches:0,namedScalarSlicesChecked:0,namedScalarPrizeMatches:0},results:[]};
if(fs.existsSync(checkpoint)){state=read(checkpoint);assert.equal(state.manifestHash,manifestHash);if(state.complete){console.log(JSON.stringify(state,null,2));process.exit(0);}}
const directory='.gsmg-private/chain2-components-S98';fs.mkdirSync(directory,{recursive:true});
const openssl='C:\\Program Files\\Git\\usr\\bin\\openssl.exe';
for(let i=state.next;i<digests.length;i++){
  const md=digests[i],plain=decrypt(target,password,md);state.counts.nodeDecryptions++;
  const result={md,paddingValid:plain!==null};
  if(plain!==null){
    state.counts.validPadding++;
    let previous=Buffer.alloc(0),keyiv=Buffer.alloc(0);
    while(keyiv.length<48){const r=spawnSync(openssl,['dgst','-'+md,'-binary'],{input:Buffer.concat([previous,password,target.salt])});assert.equal(r.status,0);previous=r.stdout;keyiv=Buffer.concat([keyiv,previous]);state.counts.cliDigestCalls++;}
    const node=derive(password,target.salt,md);assert.ok(node.key.equals(keyiv.subarray(0,32)));assert.ok(node.iv.equals(keyiv.subarray(32,48)));
    const r=spawnSync(openssl,['enc','-aes-256-cbc','-d','-nosalt','-K',keyiv.subarray(0,32).toString('hex'),'-iv',keyiv.subarray(32,48).toString('hex')],{input:target.ciphertext});
    assert.equal(r.status,0);assert.ok(r.stdout.equals(plain));state.counts.cliDecryptions++;
    Object.assign(result,{bytes:plain.length,plaintextSha256:digest(plain),independentCliMatch:true,reviewCandidate:assess(plain).review});
    if(plain.length===79){
      const eC=outer.subarray(64),eS=plain.subarray(64),eB2=cosmic.subarray(64,66),reconstructed=Buffer.concat([eC,eS,eB2]);
      Object.assign(result,{eSBytes:eS.length,eSSha256:digest(eS),eSMatchesPublishedPasswordMiddle:eS.equals(publishedKey.subarray(15,30)),
        eBFirstTwoMatchPublishedSuffix:eB2.equals(publishedKey.subarray(30)),reconstructedPasswordBytes:reconstructed.length,
        reconstructedPasswordSha256:digest(reconstructed),fullPublishedPasswordMatch:reconstructed.equals(publishedKey)});
      if(result.fullPublishedPasswordMatch)state.counts.reconstructedPasswordMatches++;
      const slices=[plain.subarray(0,32),plain.subarray(32,64)].map(b=>inspectPlaintext(b));
      state.counts.namedScalarSlicesChecked+=2;result.namedScalarPrizeMatches=slices.reduce((s,k)=>s+k.puzzleMatches,0);
      state.counts.namedScalarPrizeMatches+=result.namedScalarPrizeMatches;
      fs.writeFileSync(`${directory}/${i}-named-slice-inspection.json`,JSON.stringify(slices,null,2));
    }
    fs.writeFileSync(`${directory}/${i}.bin`,plain);
  }
  state.results.push(result);state.next=i+1;fs.writeFileSync(checkpoint+'.tmp',JSON.stringify(state,null,2)+'\n');fs.renameSync(checkpoint+'.tmp',checkpoint);
}
state.complete=true;state.updatedAt=new Date().toISOString();fs.writeFileSync(checkpoint,JSON.stringify(state,null,2)+'\n');
console.log(JSON.stringify(state,null,2));
