// S101: fixed published split; control plug-in entropy's unequal sample-size bias.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const sourceRaw=fs.readFileSync('.gsmg-private/sources/github-entropy-claim-S101.json'),source=JSON.parse(sourceRaw);
const bytes=fs.readFileSync('.gsmg-private/chain4-claim-S96/1.bin');
assert.equal(bytes.length,1151);assert.equal(digest(bytes),'e4269ed5fbb202a81e5e1aa6b5190fdd1ea126b2c8547ea7cdbdf45387ea135b');
const split=246,head=bytes.subarray(0,split),tail=bytes.subarray(split);
assert.match(source.comment.body,/head\[0:246\] entropy 7\.150 vs tail\[246:1151\] entropy 7\.790/);
const expected='9f06936a48d393c858a6fdce281540946e8f5365d632ad756c280b400c9d632c';
assert.ok(source.comment.body.includes(expected));assert.equal(digest(tail),expected);
function entropy(b){const counts=new Uint32Array(256);for(const x of b)counts[x]++;let h=0;for(const n of counts)if(n){const p=n/b.length;h-=p*Math.log2(p);}return h;}
const h=entropy(head),t=entropy(tail),difference=t-h;
assert.equal(h.toFixed(3),'7.150');assert.equal(t.toFixed(3),'7.790');
// Exact expectation of the empirical plug-in entropy for n IID uniform bytes.
function expectedEntropy(n){let probability=(255/256)**n,term=0;for(let k=1;k<=n;k++){probability*=((n-k+1)/k)/255;term+=k*Math.log2(k)*probability;}return Math.log2(n)-256*term/n;}
const python=spawnSync('py',['-c','import sys,json,hashlib,math,collections; b=open(sys.argv[1],"rb").read(); H=lambda x:-sum((n/len(x))*math.log2(n/len(x)) for n in collections.Counter(x).values()); print(json.dumps({"head":H(b[:246]),"tail":H(b[246:]),"tailSha256":hashlib.sha256(b[246:]).hexdigest()}))','.gsmg-private/chain4-claim-S96/1.bin'],{encoding:'utf8'});
assert.equal(python.status,0,python.stderr);const py=JSON.parse(python.stdout);assert.equal(py.tailSha256,expected);assert.ok(Math.abs(py.head-h)<1e-12);assert.ok(Math.abs(py.tail-t)<1e-12);
let state=0x10124635;
function uint(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;}
function below(n){const bound=2**32-(2**32%n);let v;do{v=uint();}while(v>=bound);return v%n;}
const iterations=10000,differences=[];let atLeast=0;
for(let run=0;run<iterations;run++){const copy=Buffer.from(bytes);for(let i=copy.length-1;i>0;i--){const j=below(i+1),temp=copy[i];copy[i]=copy[j];copy[j]=temp;}const d=entropy(copy.subarray(split))-entropy(copy.subarray(0,split));differences.push(d);if(d>=difference-1e-12)atLeast++;}
const mean=differences.reduce((a,b)=>a+b,0)/iterations;differences.sort((a,b)=>a-b);
const report={id:'S101-2026-12-07',complete:true,auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),sourceCacheSha256:digest(sourceRaw),sourceUrl:source.comment.html_url,retrievedAt:source.retrievedAt,input:{bytes:bytes.length,sha256:digest(bytes),source:'Frozen independently reproduced S96 output'},model:'Empirical byte Shannon entropy in bits/byte, exact source-prescribed split 246/905; no split optimization',observed:{headBytes:head.length,tailBytes:tail.length,headEntropy:h,tailEntropy:t,difference,tailSha256:expected,reportedRoundedEntropiesMatch:true},independentPython:{entropyAgreementTolerance:1e-12,tailHashMatches:true},iidUniformReference:{headExpectedEntropy:expectedEntropy(head.length),tailExpectedEntropy:expectedEntropy(tail.length),expectedDifference:expectedEntropy(tail.length)-expectedEntropy(head.length),explanation:'Finite-sample empirical entropy is downward biased; unequal lengths alone create a gap even for IID uniform bytes.'},countPreservingReference:{iterations,algorithm:'xorshift32 seed 0x10124635; rejection-sampled Fisher-Yates; restart from identical source bytes each draw',fixedSplit:split,meanDifference:mean,quantile025:differences[249],quantile975:differences[9749],atLeastObservedDifference:atLeast,smoothedOneSidedFraction:(atLeast+1)/(iterations+1),caveat:'Conditional reference for this fixed statistic, not a global discovery p-value. Published split selection and earlier searches are unknown.'},counts:{sourceSpecifiedSplits:1,bytePermutationReplicates:iterations,aesDecryptions:0,newPasswords:0},result:'The exact tail checksum and reported entropy values reproduce. Their difference must be assessed against unequal sample sizes and count-preserving reference before calling the boundary structural.',limitations:'This does not authenticate a 246-byte header, a 905-byte semantic field, a key operand or creator intent; nor does it exclude a binary structure established by other evidence. Raw bytes and any key-like fields remain private.',next:'Do not adopt the entropy gap alone as an operand gate. Require an independently specified format or transformation; no boundary or key search.'};
fs.writeFileSync('research/chain4-entropy-S101.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
