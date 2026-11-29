// S28: verify the exact public R/S/Z tuples, without nonce guessing or private-key recovery.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..'),priv=path.join(root,'.gsmg-private'),dir=path.join(priv,'signature-S28');fs.mkdirSync(dir,{recursive:true});
const issue=JSON.parse(fs.readFileSync(path.join(priv,'sources','github-issue-78-2026-11-29.json')));
const prior=JSON.parse(fs.readFileSync(path.join(__dirname,'issue78-S27.json'),'utf8').replace(/^\uFEFF/,''));
assert.equal(digest(issue.body),prior.source.bodySha256);
const openssl=process.env.OPENSSL_EXE||'C:\\Program Files\\Git\\usr\\bin\\openssl.exe';
const publicFromPoint=pub=>crypto.createPublicKey({key:{kty:'EC',crv:'secp256k1',x:pub.subarray(1,33).toString('base64url'),y:pub.subarray(33).toString('base64url')},format:'jwk'});
function verify(pub,z,sig,label){
 const key=publicFromPoint(pub);assert.equal(key.asymmetricKeyDetails.namedCurve,'secp256k1');
 const pem=path.join(dir,label+'.pem'),input=path.join(dir,label+'.digest'),signature=path.join(dir,label+'.der');
 fs.writeFileSync(pem,key.export({format:'pem',type:'spki'}));fs.writeFileSync(input,z);fs.writeFileSync(signature,sig);
 const args=['pkeyutl','-verify','-pubin','-inkey',pem,'-in',input,'-sigfile',signature,'-pkeyopt','digest:sha256'];
 const result=spawnSync(openssl,args,{encoding:'utf8'});
 if(result.error)throw result.error;
 if(result.status!==0&&!result.stdout.includes('Signature Verification Failure'))throw new Error('Unexpected verification error: '+result.stderr);
 return result.status===0;
}
// Integration controls: known-message signature, then a single changed digest bit.
const fixtureSecret=Buffer.alloc(32);fixtureSecret[31]=1;
const ec=crypto.createECDH('secp256k1');ec.setPrivateKey(fixtureSecret);const fixturePub=ec.getPublicKey(null,'uncompressed');
const fixturePrivate=crypto.createPrivateKey({key:{...publicFromPoint(fixturePub).export({format:'jwk'}),d:fixtureSecret.toString('base64url')},format:'jwk'});
const fixtureMessage=Buffer.from('GSMG S28 prehashed verification fixture');
const fixtureSig=crypto.sign('sha256',fixtureMessage,fixturePrivate),fixtureZ=Buffer.from(digest(fixtureMessage),'hex');
assert.ok(crypto.verify('sha256',fixtureMessage,publicFromPoint(fixturePub),fixtureSig));
assert.equal(verify(fixturePub,fixtureZ,fixtureSig,'fixture-valid'),true);
const changedZ=Buffer.from(fixtureZ);changedZ[0]^=1;
assert.equal(verify(fixturePub,changedZ,fixtureSig,'fixture-changed-digest'),false);
const N=BigInt('0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141');
function integer(hex){let s=BigInt('0x'+hex).toString(16);if(s.length%2)s='0'+s;let b=Buffer.from(s,'hex');if(b[0]&128)b=Buffer.concat([Buffer.from([0]),b]);return Buffer.concat([Buffer.from([2,b.length]),b]);}
const pub=Buffer.from(issue.body.match(/PublicKey Target:\s*([0-9a-f]+)/i)[1],'hex');
const tuples=[...issue.body.matchAll(/Indeks (\d+):\s*R\s*=\s*([0-9a-f]+)\s*S\s*=\s*([0-9a-f]+)\s*Z\s*=\s*([0-9a-f]+)/gi)];assert.equal(tuples.length,2);
const results=tuples.map(m=>{
 const [r,s,z]=m.slice(2).map(h=>BigInt('0x'+h));assert.ok(r>0n&&r<N&&s>0n&&s<N);assert.equal(m[4].length,64);
 const integers=Buffer.concat([integer(m[2]),integer(m[3])]),der=Buffer.concat([Buffer.from([0x30,integers.length]),integers]);
 const verified=verify(pub,Buffer.from(m[4],'hex'),der,'issue-'+m[1]);
 return {index:Number(m[1]),rAndSInScalarRange:true,digestBytes:32,derBytes:der.length,canonicalDerSha256:digest(der),digestSha256:digest(Buffer.from(m[4],'hex')),verifiedAgainstExactPostedDigestAndPublicKey:verified};
});
console.log(JSON.stringify({id:'S28-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{issueUrl:issue.html_url,issueBodySha256:digest(issue.body),issueRetrieved:'2026-11-29',documentation:'https://docs.openssl.org/3.5/man1/openssl-pkeyutl/',documentationInspected:'2026-11-29'},
 method:'Canonical DER-encode the posted scalar integers and verify their exact big-endian 32-byte Z against the posted secp256k1 public key using OpenSSL pkeyutl. No -rawin or -digest option, so Z is already a digest; -pkeyopt digest:sha256 checks length without hashing again.',
 controls:{nodeKnownMessageSignatureVerified:true,opensslExactDigestPassed:true,opensslOneBitChangedDigestFailed:true},results,
 totals:{postedTuples:results.length,verified:results.filter(r=>r.verifiedAgainstExactPostedDigestAndPublicKey).length},
 cryptography:{newPasswords:0,AESDecryptions:0,nonceOrPrivateKeySearches:0,KDF:'Not applicable: public signature verification'},
 limitations:'Tuple verification concerns the exact provided public data. It does not establish blockchain transaction provenance, nonce bias, a byte-140 instruction or a puzzle solution. No altered-endian, changed-Z, or alternative-key searches were performed on issue tuples.'
},null,2));
