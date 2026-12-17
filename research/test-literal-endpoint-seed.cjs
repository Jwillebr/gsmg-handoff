// S150: one predeclared literal SHA endpoint -> ordinary Bitcoin scalar hypothesis.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs'),{addressForSecret,PUZZLE_ADDRESS}=require('./key-material.cjs');
const output='research/literal-endpoint-seed-S150.json',generator=digest(fs.readFileSync(__filename));
const helper=digest(fs.readFileSync('research/key-material.cjs'));assert.equal(helper,'0e969a208674d83031af9971640c38d076645c7c9aaf75408ef7810a4296856b');
const decoded=fs.readFileSync('.gsmg-private/bifid-S5/decoded.txt','utf8');assert.equal(digest(decoded),'0c5d984f90e9baefc09f1d3888e62acbd101f9b0194887e2ae88fc6c9967745e');
const corpus=fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');assert.equal(digest(corpus),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages=new Map(JSON.parse(corpus).messages.map(m=>[m.id,m]));
const statement=messages.get(20223),question=messages.get(20221);assert.equal(statement.from_id,'user9815232');assert.equal(statement.reply_to_message_id,question.id);assert.equal(statement.text,'Regular Bitcoin Private key');
const priorRaw=fs.readFileSync('research/cached-bifid-header-constraints-S133.json'),prior=JSON.parse(priorRaw);assert.equal(prior.results.endpointMatchingKeys.length,1);
const model={source:'canonical S5 full output',selection:'reverse first ten zero-based odd-index carrier letters; interpret first three as SHA and remaining seven as the literal uppercase operand',hash:'SHA256 once over exact ASCII operand',consumer:'raw 32-byte big-endian secp256k1 scalar; compare mainnet P2PKH in both public-key serializations to the fixed prize address'};
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.modelSha256,digest(JSON.stringify(model)));console.log('S150 complete; repeated key evaluation skipped.');process.exit(0);}
assert.ok(decoded.startsWith('BTCSEED'));
const endpoint=[...decoded].filter((_,i)=>i%2===1).slice(0,10).reverse().join('');
assert.ok(endpoint.startsWith('SHA'));const operand=endpoint.slice(3);assert.equal(operand.length,7);assert.match(operand,/^[A-Z]+$/);
// Never write the operand digest/scalar or derived key encodings to public artifacts.
const secret=crypto.createHash('sha256').update(operand,'ascii').digest();
const nodeAddresses=[false,true].map(c=>addressForSecret(secret,c));
const ec=crypto.createECDH('secp256k1');ec.setPrivateKey(secret);
const nodePublic=[false,true].map(c=>ec.getPublicKey('hex',c?'compressed':'uncompressed'));
const python=String.raw`import json,sys,hashlib
d=open(sys.argv[1],encoding='utf-8').read(); e=d[1::2][:10][::-1]; assert e[:3]=='SHA'
k=int.from_bytes(hashlib.sha256(e[3:].encode('ascii')).digest(),'big')
p=2**256-2**32-977;n=int('fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141',16);assert 0<k<n
G=(int('79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798',16),int('483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8',16))
def add(P,Q):
 if P is None:return Q
 if Q is None:return P
 x,y=P;u,v=Q
 if x==u and (y+v)%p==0:return None
 s=((3*x*x)*pow(2*y,-1,p) if P==Q else (v-y)*pow(u-x,-1,p))%p
 r=(s*s-x-u)%p;return r,(s*(x-r)-y)%p
R=None
for b in bin(k)[2:]:
 R=add(R,R)
 if b=='1':R=add(R,G)
x,y=R;assert (y*y-x*x*x-7)%p==0
sha=lambda b:hashlib.sha256(b).digest()
def b58(b):
 a='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';i=int.from_bytes(b,'big');s=''
 while i:i,r=divmod(i,58);s=a[r]+s
 return '1'*(len(b)-len(b.lstrip(b'\0')))+s
out=[]
for compressed in [False,True]:
 pub=(bytes([2+y%2])+x.to_bytes(32,'big') if compressed else b'\4'+x.to_bytes(32,'big')+y.to_bytes(32,'big'))
 payload=b'\0'+hashlib.new('ripemd160',sha(pub)).digest();address=b58(payload+sha(sha(payload))[:4])
 out.append(dict(pubkey=pub.hex(),address=address))
print(json.dumps(out))`;
const py=spawnSync('py',['-c',python,'.gsmg-private/bifid-S5/decoded.txt'],{encoding:'utf8'});assert.equal(py.status,0,py.stderr);const independent=JSON.parse(py.stdout);
assert.deepEqual(independent.map(x=>x.pubkey),nodePublic);assert.deepEqual(independent.map(x=>x.address),nodeAddresses);
const matches=nodeAddresses.filter(a=>a===PUZZLE_ADDRESS).length;
const report={id:'S150-2026-12-17',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,modelSha256:digest(JSON.stringify(model)),model,
 sources:{originalPage:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageSnapshotRetrieved:'2026-11-27',exportUrl:'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json',exportRetrieved:'2026-11-28',keyFormatRecord:20223,keyFormatQuestion:20221,keyFormatStatementSha256:digest(statement.text)},
 inputs:{decodedSha256:digest(decoded),exportSha256:digest(corpus),canonicalEndpointArtifactSha256:digest(priorRaw),helperSha256:helper},
 rationale:'S133 verified a unique literal SHA-prefixed endpoint in the fixed eight-header-key family. The existing BTCSEED header and the explicit key-format reply #20223 supply the concrete ordinary-Bitcoin-key consumer missing from earlier endpoint-only audits. SHA256 is the demonstrated upstream hash convention. This is one conditional literal reading, not a creator-authenticated parsing instruction.',
 results:{validScalar:true,prizeAddressMatches:matches,publicKeySerializationsCompared:2,independentPythonPointsAndAddressesMatch:true},
 counts:{newLiteralSeedHypotheses:1,nodeAddressComparisons:2,independentAddressComparisons:2,aesDecryptions:0},kdf:'SHA256(exact ASCII endpoint operand) once; raw digest as scalar, no EVP or AES',
 limitations:'No lowercase, alternate word parsing, K expansion, hash chaining, digest-hex scalar, nearby cuts or alternate target is tested. A negative result excludes only this complete predeclared producer/consumer model; it does not invalidate the Bifid endpoint, a different justified consumer, or an intended use of SHA. Scalar/digest, derived addresses, WIFs and public points are omitted from public progress.',
 next:matches?'Keep all material local for independent solution review; do not publish or transact.':'Do not repeat this literal uppercase SHA256-to-prize-key reading or repair it with variants. Require new evidence before another endpoint consumer.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({prizeAddressMatches:matches,independentPythonPointsAndAddressesMatch:true,serializations:2}));
