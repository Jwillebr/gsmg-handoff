// S135: specified versus noticed location in the exact sole-Z reference model.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs'),{extract}=require('./audit-live-page.cjs');
const output='research/sole-z-reference-S135.json',generator=digest(fs.readFileSync(__filename));
const base=JSON.parse(fs.readFileSync('research/bifid-prefix-S5.json','utf8').replace(/^\uFEFF/,''));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html'),{faed}=extract(page.toString());
assert.equal(digest(page),base.sourceUtf8Sha256);assert.equal(digest(faed),base.faedSha256);
const source=JSON.parse(fs.readFileSync('.gsmg-private/sources/discoveries-S114.json'));assert.equal(digest(source.content),'4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500');assert.ok(source.content.includes('~0.00050206'));
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);console.log('S135 complete; repeat skipped.');process.exit(0);}
const cipher=faed.toUpperCase(),n=285,h=[...cipher].filter(c=>c==='H').length;
assert.equal(h,58);const square=base.keySquare;assert.equal(square.indexOf('Z'),24);
assert.deepEqual([...'ABCDEFGHI'].filter(c=>square.indexOf(c)%5===4),['H']);
assert.ok([...'ABCDEFGHI'].every(c=>Math.floor(square.indexOf(c)/5)<=1));
const pairs=Array.from({length:n},(_,i)=>i).filter(i=>cipher[i]==='H'&&cipher[n+i]==='H');assert.deepEqual(pairs,[48]);
function choose(a,b){if(b<0||b>a)return 0n;b=Math.min(b,a-b);let v=1n;for(let j=1;j<=b;j++)v=v*BigInt(a-b+j)/BigInt(j);return v;}
const numerator=choose(n-1,h-2)*2n**BigInt(h-2),denominator=choose(2*n,h),anywhereNumerator=BigInt(n)*numerator;
// Exhaustive small H/non-H arrangements test the combinatorial count itself.
let toyModels=0,toyArrangements=0;
for(let m=2;m<=7;m++)for(let count=2;count<=m+1;count++){
 let favorable=0;
 for(let mask=0;mask<(1<<(2*m));mask++){
  let ones=0;for(let i=0;i<2*m;i++)ones+=(mask>>i)&1;if(ones!==count)continue;toyArrangements++;
  if(!(mask&1)||!(mask&(1<<m)))continue;
  let doubles=0;for(let i=0;i<m;i++)if((mask&(1<<i))&&(mask&(1<<(m+i))))doubles++;
  if(doubles===1)favorable++;
 }
 assert.equal(BigInt(favorable),choose(m-1,count-2)*2n**BigInt(count-2));toyModels++;
}
const py=spawnSync('py',['-c',String.raw`import json,math,fractions
# After fixing the specified HH pair, every other pair permits 0 or 1 H.
# Count choices with a pair-by-pair polynomial recurrence, not binomial formula.
dp=[0]*57;dp[0]=1
for pair in range(284):
    new=dp.copy()
    for k in range(1,57):new[k]+=2*dp[k-1]
    dp=new
a=dp[56];b=math.comb(570,58);q=fractions.Fraction(a,b)
print(json.dumps({'numerator':str(a),'denominator':str(b),'reducedNumerator':str(q.numerator),'reducedDenominator':str(q.denominator)}))`],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);const independent=JSON.parse(py.stdout);assert.equal(independent.numerator,String(numerator));assert.equal(independent.denominator,String(denominator));
const specified=Number(numerator)/Number(denominator),anywhere=Number(anywhereNumerator)/Number(denominator);assert.ok(Math.abs(specified/0.00050206-1)<0.00001);
const report={id:'S135-2026-12-14',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{url:source.url,retrievedDate:source.retrievedDate,contentSha256:digest(source.content),claim:'Discovery #76 unconditional fixed-bag sole-Z specified-pair diagnostic'},
 inputs:{originalPageSha256:digest(page),faedSha256:digest(faed),square},
 model:'Uniform permutations of the original 570-letter source multiset. H occupies a uniformly chosen 58-position subset. Under the fixed canonical Bifid square, Z is equivalent to HH in one of 285 half-aligned pairs; other source letters cannot produce Z.',
 formula:'Specified pair is HH and all others avoid HH: C(284,56)*2^56 / C(570,58). Exactly one HH anywhere: 285 times that fraction, since the specified-pair events are disjoint.',
 results:{sourceHCount:h,pairCount:n,actualSolePair:48,decodedSoleZOffset:97,specifiedPairNumerator:String(numerator),denominator:String(denominator),reducedNumerator:independent.reducedNumerator,reducedDenominator:independent.reducedDenominator,specifiedPairFraction:specified,exactlyOneAnywhereNumerator:String(anywhereNumerator),exactlyOneAnywhereFraction:anywhere,locationMultiplicity:n,independentPythonRecurrenceMatches:true,toyModels,toyArrangements},
 counts:{referenceQuestions:2,independentRecurrencePairs:284,toyModels,toyArrangements,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Reproduces only the unconditional published diagnostic; its header-conditioned value is not tested. The 285-location reference is a local alternative for a noticed location, not a global correction over keys, cuts, transforms or semantic pointers. A separately pre-specified exact location is a different event; no independence among markers is assumed. No creator-intent, deletion instruction, boundary consumer or key is established.',
 next:'Do not cite the specified-location fraction as the chance of merely noticing a sole Z, and do not multiply it by overlapping marker diagnostics. No repeat of this count or new cut/password search is warranted.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({specified,anywhere,toyModels,toyArrangements}));
