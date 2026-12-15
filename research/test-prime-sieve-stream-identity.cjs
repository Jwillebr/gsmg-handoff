// S142: test the published prime-sieve stream identity as bytes, not just lengths.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs'),{extract}=require('./audit-live-page.cjs');
const output='research/prime-sieve-stream-identity-S142.json',generator=digest(fs.readFileSync(__filename));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');assert.equal(digest(page),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {areas,dbbi,faed}=extract(page.toString()),mid=areas[0].slice(dbbi.length,dbbi.length+104),stream=dbbi+mid+faed,expected=dbbi+faed;
assert.equal(dbbi.length,91);assert.equal(faed.length,570);assert.equal(stream.length,765);assert.equal(areas[0].slice(0,765),stream);
const source=JSON.parse(fs.readFileSync('.gsmg-private/sources/discoveries-S114.json'));assert.equal(digest(source.content),'4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500');assert.ok(source.content.includes('765 - pi(570) = 661'));
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);console.log('S142 complete; repeat skipped.');process.exit(0);}
const sieve=Array(571).fill(true);sieve[0]=sieve[1]=false;for(let i=2;i*i<=570;i++)if(sieve[i])for(let j=i*i;j<=570;j+=i)sieve[j]=false;
const primes=Array.from({length:571},(_,i)=>i).filter(i=>sieve[i]);assert.equal(primes.length,104);
const rows=[0,1].map(origin=>{
 const removedIndices=primes.map(p=>p-origin),selected=new Set(removedIndices);
 const kept=[...stream].filter((_,i)=>!selected.has(i)).join(''),removed=[...stream].filter((_,i)=>selected.has(i)).join('');
 assert.equal(kept.length,661);assert.equal(removed.length,104);
 const firstMismatch=[...kept].findIndex((c,i)=>c!==expected[i]);assert.ok(firstMismatch>=0);
 return {origin,removedIndices,keptLength:kept.length,removedLength:removed.length,keptSha256:digest(kept),removedSha256:digest(removed),retainedEqualsCanonical:false,removedEqualsBinaryMarker:removed===mid,firstMismatchZeroBased:firstMismatch,firstMismatchOneBased:firstMismatch+1,expected:expected[firstMismatch],actual:kept[firstMismatch]};
});
const py=spawnSync('py',['-c',String.raw`import re,json,sys,hashlib,math
html=open(sys.argv[1],encoding='utf-8').read(); a=re.search(r'<textarea\b[^>]*>([\s\S]*?)</textarea>',html,re.I).group(1);a=re.sub(r'\s','',a)
stream=re.match(r'[a-i]+',a).group();assert len(stream)==765
expected=stream[:91]+stream[195:]; mid=stream[91:195]
primes=[p for p in range(2,571) if all(p%d for d in range(2,math.isqrt(p)+1))]
s=lambda x:hashlib.sha256(x.encode()).hexdigest(); out=[]
for origin in [0,1]:
    ix=[p-origin for p in primes]; selected=set(ix); k=''.join(c for i,c in enumerate(stream) if i not in selected); r=''.join(c for i,c in enumerate(stream) if i in selected)
    m=next(i for i,(x,y) in enumerate(zip(k,expected)) if x!=y)
    out.append({'origin':origin,'removedIndices':ix,'keptLength':len(k),'removedLength':len(r),'keptSha256':s(k),'removedSha256':s(r),'retainedEqualsCanonical':k==expected,'removedEqualsBinaryMarker':r==mid,'firstMismatchZeroBased':m,'firstMismatchOneBased':m+1,'expected':expected[m],'actual':k[m]})
print(json.dumps(out))`,'.gsmg-private/sources/salphaseion-2026-11-27.html'],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),rows);
const report={id:'S142-2026-12-15',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{originalPageUrl:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27',pageSha256:digest(page),claimUrl:source.url,claimRetrieved:source.retrievedDate,claimContentSha256:digest(source.content),claim:'Discovery #45 prime-sieve deletion reconstructs LEAD91+TAIL570 from LEAD91+MID104+TAIL570'},
 inputs:{dbbiSha256:digest(dbbi),binaryMarkerSha256:digest(mid),faedSha256:digest(faed),streamSha256:digest(stream),canonicalRemainderSha256:digest(expected)},
 model:'Delete prime-numbered positions with numerical labels <=570 from the unchanged 765-character raw concatenation. Test both explicitly declared origins, keeping all other positions and their order. Compare exact retained bytes to DBBI+FAED and deleted bytes to MID104; no digit mapping, reversal, offsets or repairs.',
 results:{primesThrough570:104,expectedRemainingLength:661,indexingModels:rows,independentPythonMatches:true},
 counts:{newIndexingModels:2,streamIdentityPredictions:2,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Reproduces the failure of the specified deletion identity despite matching lengths. It does not rule out a different independently specified prime operation. This differs from S36 positional zeroing of FAED alone, and from S46 extending DBBI logical-cell grammar. No community AES/matrix/interleaving sweep or its negative coverage is inherited.',
 next:'Do not promote 765-pi(570)=661 into a verified stream identity, or shift/repair the sieve to force a match. Require a source-backed object/operator before more prime transformations.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(rows.map(({removedIndices,...r})=>r)));
