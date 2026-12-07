// S96: reproduce one published checksum claim; this is not a nested-password search.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest,parseEnvelope,derive,decrypt,assess,loadTargets}=require('./tester.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
assert.equal(digest(fs.readFileSync('research/tester.cjs')),'442c49ef658688c5ce78d5908869d5c46c91025345338b48b014ead593422dd5');
const sourceRaw=fs.readFileSync('.gsmg-private/sources/github-issue-108-2026-11-30.json');
const source=JSON.parse(sourceRaw),expectedHash='e4269ed5fbb202a81e5e1aa6b5190fdd1ea126b2c8547ea7cdbdf45387ea135b';
assert.ok(source.issue.body.includes(expectedHash));
const ec=source.issue.body.match(/E_C\s*=\s*([0-9a-f]{30})/i);assert.ok(ec);
const smallPlain=fs.readFileSync('.gsmg-private/issue108-S53/plaintext.bin');
assert.equal(digest(smallPlain),'1449a2178eea7c0e3fabac8c1ad2afa294be4fc1800c594a025a056e88c626bf');
const material=smallPlain.subarray(64);assert.equal(material.length,15);
assert.ok(material.equals(Buffer.from(ec[1],'hex')));
assert.ok(source.issue.body.includes('E_C||E_S||E_B[:2]'));
const recipeRaw=fs.readFileSync('.gsmg-private/sources/github-claim-chain4-S96.json');
const recipe=JSON.parse(recipeRaw);
const fullKeyMatch=recipe.comment.body.match(new RegExp(material.toString('hex')+'[0-9a-f]{34}','i'));assert.ok(fullKeyMatch);
const fullPassword=Buffer.from(fullKeyMatch[0],'hex');assert.equal(fullPassword.length,32);
assert.ok(fullPassword.subarray(0,15).equals(material));
const pilotRaw=fs.readFileSync('.gsmg-private/chain4-claim-S96/pilot-ec-only.json');
const pilot=JSON.parse(pilotRaw);assert.equal(pilot.counts.nodeDecryptions,4);assert.equal(pilot.counts.validPadding,0);
assert.equal(digest(fs.readFileSync('.gsmg-private/chain4-claim-S96/pilot-ec-only.cjs')),pilot.manifest.generatorSha256);
const envelopeRaw=fs.readFileSync('.gsmg-private/header-mask-S72/constructed-envelope.bin');
assert.equal(digest(envelopeRaw),'f0bd54d102d8d930fbbd0c5f8e4d7b7ffd64cab5d192a3751374d688c5115add');
const target=parseEnvelope(envelopeRaw);assert.equal(target.ciphertext.length,1152);
const variants=[{id:'published-raw-32-byte-password',password:fullPassword}];
const trials=variants.flatMap(v=>['sha256','md5'].map(md=>({...v,md})));
const openssl='C:\\Program Files\\Git\\usr\\bin\\openssl.exe';
const version=spawnSync(openssl,['version'],{encoding:'utf8'});assert.equal(version.status,0);
const manifest={id:'S96-chain4-published-claim',generatorSha256:digest(fs.readFileSync(__filename)),
  coreTesterSha256:digest(fs.readFileSync('research/tester.cjs')),keyInspectorSha256:digest(fs.readFileSync('research/key-material.cjs')),
  sourceCacheSha256:digest(sourceRaw),sourceBodySha256:digest(source.issue.body),
  recipeCacheSha256:digest(recipeRaw),recipeCommentUrl:recipe.comment.html_url,
  recipeRetrievedAt:recipe.retrievedAt,pilotRecordSha256:digest(pilotRaw),
  outerSmallPlaintextSha256:digest(smallPlain),constructedEnvelopeSha256:digest(envelopeRaw),
  envelopeBytes:envelopeRaw.length,ciphertextBytes:target.ciphertext.length,
  passwordMaterialBytes:fullPassword.length,passwordMaterialSha256:digest(fullPassword),
  reproducedOuterPrefixBytes:material.length,reproducedOuterPrefixSha256:digest(material),
  expectedClaim:{bytes:1151,sha256:expectedHash},
  scope:'One full published 32-byte password on the exact S72 constructed envelope, EVP SHA256 or MD5 only. The final 17 bytes are taken from the public recipe, not independently derived here. No new word, offset, mask, target, mode or derived-key combination search.',
  algorithm:'AES-256-CBC, EVP_BytesToKey one iteration, strict PKCS7. Independent CLI digest-by-digest KDF and raw-key CBC comparison for every padding-valid result.',
  trials:trials.map(t=>({id:t.id,md:t.md,passwordBytes:t.password.length,passwordSha256:digest(t.password)})),
  opensslVersion:version.stdout.trim(),canonicalTargetsUnchanged:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))};
const manifestHash=digest(JSON.stringify(manifest)),checkpoint='research/chain4-claim-S96.json';
let state={manifest,manifestHash,next:0,complete:false,
  preliminaryCorrection:{nodeDecryptions:4,validPadding:0,reason:'Initial E_C-only raw/hex trials used only the first 15 bytes. The source specifies a full 32-byte concatenation; those preliminary negatives do not test or refute that claim. Pilot code/checkpoint retained privately.'},
  counts:{nodeDecryptions:0,validPadding:0,
  independentCliDigestCalls:0,independentCliDecryptions:0,publishedChecksumMatches:0,reviewCandidates:0,structuredKeyCandidates:0,puzzleMatches:0},results:[]};
if(fs.existsSync(checkpoint)){state=read(checkpoint);assert.equal(state.manifestHash,manifestHash);}
const directory='.gsmg-private/chain4-claim-S96';fs.mkdirSync(directory,{recursive:true});
for(let i=state.next;i<trials.length;i++){
  const t=trials[i],plain=decrypt(target,t.password,t.md);state.counts.nodeDecryptions++;
  const result={id:t.id,md:t.md,paddingValid:plain!==null};
  if(plain!==null){
    state.counts.validPadding++;
    let previous=Buffer.alloc(0),keyiv=Buffer.alloc(0);
    while(keyiv.length<48){
      const r=spawnSync(openssl,['dgst','-'+t.md,'-binary'],{input:Buffer.concat([previous,t.password,target.salt])});
      assert.equal(r.status,0);previous=r.stdout;keyiv=Buffer.concat([keyiv,previous]);state.counts.independentCliDigestCalls++;
    }
    const node=derive(t.password,target.salt,t.md);
    assert.ok(node.key.equals(keyiv.subarray(0,32)));assert.ok(node.iv.equals(keyiv.subarray(32,48)));
    const r=spawnSync(openssl,['enc','-aes-256-cbc','-d','-nosalt','-K',keyiv.subarray(0,32).toString('hex'),'-iv',keyiv.subarray(32,48).toString('hex')],{input:target.ciphertext});
    assert.equal(r.status,0);assert.ok(r.stdout.equals(plain));state.counts.independentCliDecryptions++;
    const assessment=assess(plain),keys=inspectPlaintext(plain);let utf8=true;
    try{new TextDecoder('utf-8',{fatal:true}).decode(plain);}catch{utf8=false;}
    Object.assign(result,{bytes:plain.length,plaintextSha256:digest(plain),strictUtf8:utf8,
      publishedChecksumMatch:plain.length===1151&&digest(plain)===expectedHash,
      independentCliKdfAndPlaintextMatch:true,reviewCandidate:assessment.review,
      structuredKeyCandidates:keys.structuredKeyCandidates,puzzleMatches:keys.puzzleMatches});
    if(result.publishedChecksumMatch)state.counts.publishedChecksumMatches++;
    if(assessment.review)state.counts.reviewCandidates++;
    state.counts.structuredKeyCandidates+=keys.structuredKeyCandidates;state.counts.puzzleMatches+=keys.puzzleMatches;
    fs.writeFileSync(`${directory}/${i}.bin`,plain);
    fs.writeFileSync(`${directory}/${i}-inspection.json`,JSON.stringify({assessment,keys},null,2));
  }
  state.results.push(result);state.next=i+1;
  fs.writeFileSync(checkpoint+'.tmp',JSON.stringify(state,null,2)+'\n');fs.renameSync(checkpoint+'.tmp',checkpoint);
}
state.complete=true;state.updatedAt=new Date().toISOString();
fs.writeFileSync(checkpoint,JSON.stringify(state,null,2)+'\n');
console.log(JSON.stringify(state,null,2));
