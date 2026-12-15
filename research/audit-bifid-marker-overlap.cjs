// S134: exact fixed-bag joint marker count, accounting for shared decoded letters.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs'),{extract}=require('./audit-live-page.cjs');
const output='research/bifid-marker-overlap-S134.json',generator=digest(fs.readFileSync(__filename));
const base=JSON.parse(fs.readFileSync('research/bifid-prefix-S5.json','utf8').replace(/^\uFEFF/,''));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html'),{faed}=extract(page.toString());
assert.equal(digest(page),base.sourceUtf8Sha256);assert.equal(digest(faed),base.faedSha256);
const source=JSON.parse(fs.readFileSync('.gsmg-private/sources/discoveries-S114.json'));assert.equal(digest(source.content),'4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500');assert.ok(source.content.includes('~1.1298e-12'));
const priorRaw=fs.readFileSync('research/bifid-header-information-S105.json'),prior=JSON.parse(priorRaw);
const decoded=fs.readFileSync('.gsmg-private/bifid-S5/decoded.txt','utf8');assert.equal(digest(decoded),base.decodedSha256);
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.inputs.headerArtifactSha256,digest(priorRaw));console.log('S134 complete; repeat skipped.');process.exit(0);}
const square=base.keySquare,letters='ABCDEFGHI',coords=c=>{const p=square.indexOf(c);return [Math.floor(p/5),p%5];};
const demands=new Map([...'BTCSEED'].map((c,i)=>[i,c]));let overlaps=0;
for(const [j,c] of [...'KMODEST'].reverse().entries()){const i=2*j+1;if(demands.has(i)){assert.equal(demands.get(i),c);overlaps++;}demands.set(i,c);}
const domains=new Map();
for(const [i,c] of demands){assert.equal(decoded[i],c);const [row,col]=coords(c);for(const [index,want] of [[i>>1,row],[285+(i>>1),col]]){
 const allowed=domains.get(index)||[...letters];domains.set(index,allowed.filter(x=>coords(x)[i%2]===want));
}}
const constraints=[...domains].sort((a,b)=>a[0]-b[0]).map(([index,allowed])=>({index,allowed:allowed.sort().join('')}));
assert.equal(overlaps,3);assert.equal(demands.size,11);assert.equal(constraints.length,14);
assert.ok(constraints.every(({index,allowed})=>allowed.includes(faed[index].toUpperCase())));
const counts=Object.fromEntries([...letters].map(c=>[c,[...faed.toUpperCase()].filter(x=>x===c).length]));
const falling=(n,k)=>{let v=1n;for(let i=0;i<k;i++)v*=BigInt(n-i);return v;};
// After singleton constraints, all remaining domains are disjoint column classes.
const singles=Object.fromEntries([...letters].map(c=>[c,0])),groups={};
for(const c of constraints){if(c.allowed.length===1)singles[c.allowed]++;else groups[c.allowed]=(groups[c.allowed]||0)+1;}
const groupNames=Object.keys(groups);assert.ok(groupNames.every((g,i)=>groupNames.every((h,j)=>i===j||![...g].some(c=>h.includes(c)))));
let numerator=1n;for(const c of letters)numerator*=falling(counts[c],singles[c]);
for(const [g,k] of Object.entries(groups))numerator*=falling([...g].reduce((s,c)=>s+counts[c]-singles[c],0),k);
const denominator=falling(570,constraints.length);
const py=spawnSync('py',['-c',String.raw`import json,sys,functools,math,fractions
cs=json.loads(sys.argv[1]); counts=json.loads(sys.argv[2]); letters='ABCDEFGHI'
@functools.lru_cache(None)
def f(i,remaining):
    if i==len(cs):return 1
    total=0
    for c in cs[i]['allowed']:
        j=letters.index(c); n=remaining[j]
        if n:
            nxt=list(remaining); nxt[j]-=1
            total+=n*f(i+1,tuple(nxt))
    return total
n=f(0,tuple(counts[c] for c in letters)); d=math.prod(range(570-len(cs)+1,571)); q=fractions.Fraction(n,d)
print(json.dumps({'numerator':str(n),'denominator':str(d),'reducedNumerator':str(q.numerator),'reducedDenominator':str(q.denominator),'states':f.cache_info().currsize}))`,JSON.stringify(constraints),JSON.stringify(counts)],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);const independent=JSON.parse(py.stdout);assert.equal(independent.numerator,String(numerator));assert.equal(independent.denominator,String(denominator));
const probability=Number(numerator)/Number(denominator);assert.ok(Math.abs(probability/1.1298e-12-1)<0.0001);
const h=prior.references.unconditional;
const report={id:'S134-2026-12-14',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{url:source.url,retrievedDate:source.retrievedDate,contentSha256:digest(source.content),claim:'Discovery #73 fixed-bag joint BTCSEED/KMODEST diagnostic'},
 inputs:{originalPageSha256:digest(page),faedSha256:digest(faed),decodedSha256:digest(decoded),headerArtifactSha256:digest(priorRaw),square},
 model:'Uniform permutations of the actual 570-letter FAED multiset, fixed canonical square, whole-message period, source offset and both noticed marker strings/locations. Joint constraints are intersected before counting.',
 sourceConditions:constraints,results:{nominalDecodedMarkerLetters:14,sharedDecodedPositions:overlaps,distinctDecodedPositions:demands.size,constrainedSourcePositions:constraints.length,sourceCounts:counts,numerator:String(numerator),denominator:String(denominator),reducedNumerator:independent.reducedNumerator,reducedDenominator:independent.reducedDenominator,jointReferenceFraction:probability,conditionalOnHeaderReferenceFraction:probability/h.fraction,independentPythonMatches:true,pythonDPStates:independent.states},
 counts:{specifiedJointModels:1,sourceConditions:constraints.length,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'The marker tests share three decoded letters and source dependencies. Their separate probabilities must not be multiplied. This reproduces the published fixed-bag reference only; noticed words, reversal, locations, square and family selection are not globally corrected. No creator intent, hash instruction, independent evidence or key consumer is established. No alternative marker or candidate is generated.',
 next:'Retain the exact joint constraint and conditional scope; do not repeat marker probability/count searches, multiply dependent criteria, or turn the endpoint into a password without independent evidence.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
