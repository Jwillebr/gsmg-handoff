// S145: new adversarial known-answer control for the community's mislabeled k=2 vector.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs'),{addressForSecret,inspectPlaintext,decodeWif}=require('./key-material.cjs');
const output='research/small-scalar-oracle-S145.json',generator=digest(fs.readFileSync(__filename)),helperSha256=digest(fs.readFileSync('research/key-material.cjs'));
assert.equal(helperSha256,'0e969a208674d83031af9971640c38d076645c7c9aaf75408ef7810a4296856b');
const source=JSON.parse(fs.readFileSync('.gsmg-private/sources/discoveries-S114.json'));assert.equal(digest(source.content),'4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500');assert.ok(source.content.includes('1CUNEBjYrCn2y1SdiUMohaKUi4wpP326Lb'));
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.helperSha256,helperSha256);console.log('S145 complete; repeat skipped.');process.exit(0);}
// Independent affine field arithmetic from SEC 2 section 2.4.1 domain parameters.
// These public scalars 2 and 3 are software controls, never puzzle-derived secrets.
const python=String.raw`import hashlib,json
p=2**256-2**32-977
G=(int('79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798',16),int('483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8',16))
def add(P,Q):
    x,y=P;u,v=Q
    slope=((3*x*x)*pow(2*y,-1,p) if P==Q else (v-y)*pow(u-x,-1,p))%p
    r=(slope*slope-x-u)%p
    return r,(slope*(x-r)-y)%p
assert (G[1]**2-G[0]**3-7)%p==0
double=add(G,G);triple=add(double,G)
sha=lambda b:hashlib.sha256(b).digest()
def b58(b):
    digits='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'; n=int.from_bytes(b,'big');s=''
    while n:n,r=divmod(n,58);s=digits[r]+s
    return '1'*(len(b)-len(b.lstrip(b'\0')))+s
def check(b):return b58(b+sha(sha(b))[:4])
out=[]
for k,(x,y) in [(2,double),(3,triple)]:
    assert (y*y-x*x*x-7)%p==0
    for compressed in [False,True]:
        pub=(bytes([2+y%2])+x.to_bytes(32,'big') if compressed else b'\4'+x.to_bytes(32,'big')+y.to_bytes(32,'big'))
        address=check(b'\0'+hashlib.new('ripemd160',sha(pub)).digest())
        wif=check(b'\x80'+k.to_bytes(32,'big')+(b'\1' if compressed else b''))
        out.append(dict(scalar=k,compressed=compressed,pubkey=pub.hex(),address=address,wif=wif))
print(json.dumps(out))`;
const py=spawnSync('py',['-c',python],{encoding:'utf8'});assert.equal(py.status,0,py.stderr);const fixtures=JSON.parse(py.stdout);
let positives=0,negatives=0;const results=[];
for(const fixture of fixtures){
 const secret=Buffer.alloc(32);secret[31]=fixture.scalar;
 const ec=crypto.createECDH('secp256k1');ec.setPrivateKey(secret);
 assert.equal(ec.getPublicKey('hex',fixture.compressed?'compressed':'uncompressed'),fixture.pubkey);
 assert.equal(addressForSecret(secret,fixture.compressed),fixture.address);
 const wif=decodeWif(fixture.wif);assert.ok(wif.secret.equals(secret));assert.equal(wif.compressed,fixture.compressed);
 const wrong=fixtures.find(x=>x.scalar!==fixture.scalar&&x.compressed===fixture.compressed).address;
 for(const material of [secret,Buffer.from(secret.toString('hex')),Buffer.from(fixture.wif)]){
  assert.equal(inspectPlaintext(material,fixture.address).puzzleMatches,1);positives++;
  assert.equal(inspectPlaintext(material,wrong).puzzleMatches,0);negatives++;
 }
 results.push({scalar:fixture.scalar,compressed:fixture.compressed,pubkey:fixture.pubkey,address:fixture.address,pythonAndNodeMatch:true});
}
assert.equal(fixtures.find(x=>x.scalar===2&&x.compressed).address,'1cMh228HTCiwS8ZsaakH8A8wze1JR5ZsP');
assert.equal(fixtures.find(x=>x.scalar===3&&x.compressed).address,'1CUNEBjYrCn2y1SdiUMohaKUi4wpP326Lb');
const report={id:'S145-2026-12-15',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,helperSha256,
 sources:{domainParameters:'https://www.secg.org/sec2-v2.pdf',referenceTitle:'Standards for Efficient Cryptography 2 (SEC 2), version 2.0, section 2.4.1',inspectedDate:'2026-12-15',communityUrl:source.url,communityRetrievedDate:source.retrievedDate,communityContentSha256:digest(source.content),claim:'Discovery #78 mislabeled scalar-2 known vector actually belongs to scalar 3'},
 method:'Python stdlib affine point doubling/addition, SHA256/RIPEMD160/Base58Check from SEC2 generator; compare exact public points and both address serializations with Node ECDH and unchanged local oracle. Exercise raw/hex/WIF recognizers against correct and adjacent-scalar targets.',
 results:{publicSoftwareFixtures:results,positiveRecognizerChecks:positives,adjacentScalarRejections:negatives,communityMislabeledVectorConfirmed:true,localOracleCorrectForBothScalars:true},
 counts:{publicControlScalars:2,pubkeySerializations:4,addressChecks:4,wifDecodes:4,positiveRecognizerChecks:positives,negativeRecognizerChecks:negatives,newPuzzleKeyCandidates:0,aesDecryptions:0},kdf:null,
 limitations:'Public software fixtures only; no puzzle plaintext or derived secret is tested or published. Confirms this control case and prevents importing a bad community expectation. Does not authenticate the community oracle/search coverage or independently revalidate every past result. Production helper is unchanged, so no completed candidate batch is rerun.',
 next:'Keep the verified two-versus-three scalar distinction as an oracle control. Do not repeat this fixture audit or reinterpret it as a puzzle key/rule.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({addresses:results.map(x=>({scalar:x.scalar,compressed:x.compressed,address:x.address})),positives,negatives}));
