// S154: one fixed two-lane coordinate-seed model, with no hash or bit-order variants.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs'),{extract}=require('./audit-live-page.cjs'),{addressForSecret,PUZZLE_ADDRESS}=require('./key-material.cjs');
const output='research/filtered-coordinate-seeds-S154.json',generator=digest(fs.readFileSync(__filename));
const helper=digest(fs.readFileSync('research/key-material.cjs'));assert.equal(helper,'0e969a208674d83031af9971640c38d076645c7c9aaf75408ef7810a4296856b');
const decoded=fs.readFileSync('.gsmg-private/bifid-S5/decoded.txt','utf8');assert.equal(digest(decoded),'0c5d984f90e9baefc09f1d3888e62acbd101f9b0194887e2ae88fc6c9967745e');
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');assert.equal(digest(page),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {faed}=extract(page.toString()),square='DBIFHCEGAKLMNOPQRSTUVWXYZ';
const priorRaw=fs.readFileSync('research/bifid-io-filter-S116.json'),prior=JSON.parse(priorRaw),consumerRaw=fs.readFileSync('research/literal-endpoint-seed-S150.json'),consumer=JSON.parse(consumerRaw);
const community=JSON.parse(fs.readFileSync('.gsmg-private/sources/discoveries-S114.json'));assert.equal(digest(community.content),'4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500');assert.ok(community.content.includes('two canonical 256-bit coordinate streams'));
const model={filter:'S116 exact carrier I/O omissions; retain aligned zero-based even controls',mapping:'canonical Bifid-square row and column coordinates separately, each 0/1',packing:'original source-pair order, first bit is MSB of first byte, no fill',consumer:'each 256-bit lane as a raw big-endian secp256k1 scalar, fixed prize P2PKH address in both serializations'};
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.modelSha256,digest(JSON.stringify(model)));console.log('S154 complete; repeated key evaluation skipped.');process.exit(0);}
const carrier=decoded.split('').filter((_,i)=>i%2===1),keep=carrier.flatMap((c,i)=>'IO'.includes(c)?[]:[i]);assert.equal(keep.length,256);
assert.equal(digest(keep.map(i=>carrier[i]).join('')),prior.results.filteredSha256);
const coordinates=c=>{const p=square.indexOf(c);assert.ok(p>=0);return [Math.floor(p/5),p%5];};
assert.deepEqual([...'DBCE'].map(coordinates),[[0,0],[0,1],[1,0],[1,1]]);
const lanes=[[],[]];for(const i of keep){const pair=coordinates(decoded[2*i]);assert.ok(pair.every(v=>v===0||v===1));assert.equal(pair[0],coordinates(faed[i].toUpperCase())[0]);assert.equal(pair[1],coordinates(faed[285+i].toUpperCase())[0]);pair.forEach((bit,k)=>lanes[k].push(bit));}
function pack(bits){assert.equal(bits.length%8,0);return Buffer.from(Array.from({length:bits.length/8},(_,i)=>bits.slice(i*8,i*8+8).reduce((a,b)=>a*2+b,0)));}
assert.equal(pack([0,0,0,1,1,0,1,1]).toString('hex'),'1b');
const secrets=lanes.map(pack);assert.ok(!secrets[0].equals(secrets[1]));
const node=secrets.map(secret=>{const ec=crypto.createECDH('secp256k1');ec.setPrivateKey(secret);return [false,true].map(c=>({pubkey:ec.getPublicKey('hex',c?'compressed':'uncompressed'),address:addressForSecret(secret,c)}));});
const python=String.raw`import sys,json,hashlib
d=open(sys.argv[1],encoding='utf-8').read();s='DBIFHCEGAKLMNOPQRSTUVWXYZ';keep=[i for i,c in enumerate(d[1::2]) if c not in 'IO'];assert len(keep)==256
lanes=[[divmod(s.index(d[2*i]),5)[j] for i in keep] for j in [0,1]]
p=2**256-2**32-977;n=int('fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141',16)
G=(int('79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798',16),int('483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8',16))
def add(P,Q):
 if P is None:return Q
 if Q is None:return P
 x,y=P;u,v=Q
 if x==u and (y+v)%p==0:return None
 t=((3*x*x)*pow(2*y,-1,p) if P==Q else (v-y)*pow(u-x,-1,p))%p;r=(t*t-x-u)%p
 return r,(t*(x-r)-y)%p
sha=lambda b:hashlib.sha256(b).digest()
def b58(b):
 a='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';k=int.from_bytes(b,'big');out=''
 while k:k,r=divmod(k,58);out=a[r]+out
 return '1'*(len(b)-len(b.lstrip(b'\0')))+out
out=[]
for bits in lanes:
 k=int(''.join(map(str,bits)),2);assert 0<k<n;R=None
 for bit in bin(k)[2:]:
  R=add(R,R)
  if bit=='1':R=add(R,G)
 x,y=R;assert (y*y-x*x*x-7)%p==0;row=[]
 for compressed in [False,True]:
  pub=bytes([2+y%2])+x.to_bytes(32,'big') if compressed else b'\4'+x.to_bytes(32,'big')+y.to_bytes(32,'big')
  payload=b'\0'+hashlib.new('ripemd160',sha(pub)).digest();row.append(dict(pubkey=pub.hex(),address=b58(payload+sha(sha(payload))[:4])))
 out.append(row)
print(json.dumps(out))`;
const py=spawnSync('py',['-c',python,'.gsmg-private/bifid-S5/decoded.txt'],{encoding:'utf8'});assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),node);
const matches=node.flat().filter(x=>x.address===PUZZLE_ADDRESS).length;
const report={id:'S154-2026-12-17',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,modelSha256:digest(JSON.stringify(model)),model,
 sources:{communityUrl:community.url,communityRetrieved:community.retrievedDate,communityContentSha256:digest(community.content),claim:'Discovery #70 two canonical 256-bit coordinate streams',pageRetrieved:'2026-11-27',keyConsumerRecord:consumer.sources.keyFormatRecord},
 inputs:{pageSha256:digest(page),faedSha256:digest(faed),decodedSha256:digest(decoded),filterArtifactSha256:digest(priorRaw),consumerArtifactSha256:digest(consumerRaw),helperSha256:helper},
 rationale:'The published I/O-filter model gives 256 aligned four-state controls with canonical 0/1 square coordinates. Together with BTCSEED and the explicit ordinary-key consumer, test only the two direct coordinate lanes; do not assume 256 characters automatically imply a seed or that the deletion rule is intended.',
 results:{retainedPairs:256,sourceCoordinateChecks:512,bitsPerLane:256,bytesPerLane:32,distinctLanes:2,validScalars:2,prizeAddressMatches:matches,independentPythonPublicPointsAndAddressesMatch:true},
 counts:{fixedModels:1,newDirectSeedMaterials:2,nodeAddressComparisons:4,independentAddressComparisons:4,aesDecryptions:0},kdf:null,
 limitations:'Both direct raw coordinate lanes fail if matches is zero. Does not establish or refute the I/O filter, another consumer, or intended seed meaning. No stream reversal, complement, hash, alternate square, XOR, BIP32 or alternate prize is tried; no community negative family is inherited. Raw bits/scalars, candidate fingerprints, WIFs, public points and derived addresses are omitted from public artifacts.',
 next:matches?'Keep material local for solution review; do not publish or transact.':'This exact pair of raw coordinate-lane-to-prize-key readings is closed. Require new independent evidence instead of repairing it with bit/hash/XOR/seed-format variants.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
