// S136: independently reproduce the now-explicit header-conditioned sole-Z model.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs'),{extract}=require('./audit-live-page.cjs');
const out='research/conditioned-sole-z-S136.json',generator=digest(fs.readFileSync(__filename));
const sourceRaw=fs.readFileSync('.gsmg-private/sources/bridge-probe-S136.json'),source=JSON.parse(sourceRaw);
assert.ok(source.content.includes('comb(274, h - 4)'));assert.ok(source.content.includes('count_assignments == 1024'));
const base=JSON.parse(fs.readFileSync('research/bifid-prefix-S5.json','utf8').replace(/^\uFEFF/,''));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html'),{faed}=extract(page.toString());
assert.equal(digest(page),base.sourceUtf8Sha256);assert.equal(digest(faed),base.faedSha256);
const previousRaw=fs.readFileSync('research/sole-z-reference-S135.json'),previous=JSON.parse(previousRaw);
assert.equal(previous.inputs.faedSha256,digest(faed));
if(fs.existsSync(out)){const old=JSON.parse(fs.readFileSync(out));assert.equal(old.generatorSha256,generator);assert.equal(old.source.contentSha256,digest(source.content));console.log('S136 complete; repeat skipped.');process.exit(0);}
const square=base.keySquare,letters='ABCDEFGHI',xy=c=>{const p=square.indexOf(c);return [Math.floor(p/5),p%5];};
// Independently intersect demands on raw coordinates; do not run fetched code.
const demands=new Map([...'BTCSEED'].map((c,i)=>[i,c]));
for(const [j,c] of [...'SHAKMODEST'].reverse().entries()){const i=2*j+1;if(demands.has(i))assert.equal(demands.get(i),c);demands.set(i,c);}
const domains=new Map();for(const [i,c] of demands){const [r,col]=xy(c);for(const [index,want] of [[i>>1,r],[285+(i>>1),col]])domains.set(index,(domains.get(index)||[...letters]).filter(x=>xy(x)[i%2]===want));}
assert.equal(domains.size,20);assert.ok([...domains].every(([i,a])=>a.includes(faed[i].toUpperCase())));
const ordered=[...domains].sort((a,b)=>a[0]-b[0]);let assignments=0;const hConsumed=new Set(),headerDoublePairs=new Set();
function visit(k,values){if(k===ordered.length){assignments++;hConsumed.add(Object.values(values).filter(c=>c==='H').length);headerDoublePairs.add(Array.from({length:10},(_,i)=>i).filter(i=>values[i]==='H'&&values[285+i]==='H').length);return;}
 const [i,a]=ordered[k];for(const c of a)visit(k+1,{...values,[i]:c});}
visit(0,{});assert.equal(assignments,1024);assert.deepEqual([...hConsumed],[2]);assert.deepEqual([...headerDoublePairs],[0]);
const h=[...faed].filter(c=>c==='h').length;assert.equal(h,58);
function choose(n,k){let x=1n;k=Math.min(k,n-k);for(let i=1;i<=k;i++)x=x*BigInt(n-k+i)/BigInt(i);return x;}
const numerator=choose(274,54)*2n**54n,denominator=choose(550,56);
const py=spawnSync('py',['-c',String.raw`import math,json,fractions
dp=[0]*55;dp[0]=1
for i in range(274):
    dp=[dp[k]+(2*dp[k-1] if k else 0) for k in range(55)]
n=dp[54];d=math.comb(550,56);f=fractions.Fraction(n,d)
print(json.dumps({'numerator':str(n),'denominator':str(d),'reducedNumerator':str(f.numerator),'reducedDenominator':str(f.denominator)}))`],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);const independent=JSON.parse(py.stdout);assert.equal(independent.numerator,String(numerator));assert.equal(independent.denominator,String(denominator));
const specified=Number(numerator)/Number(denominator),anywhere=275*specified;assert.ok(Math.abs(specified/0.00056154-1)<0.00001);
const report={id:'S136-2026-12-14',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{url:source.url,retrievedDateUtc:source.retrievedDate,contentSha256:digest(source.content),cacheSha256:digest(sourceRaw),scope:'bridge_probe.py lines 118-140 inspected as data only, never executed'},
 inputs:{originalPageSha256:digest(page),faedSha256:digest(faed),unconditionalArtifactSha256:digest(previousRaw),square},
 conditioning:'Joint BTCSEED header and reversed first ten carrier letters SHAKMODEST, fixing coordinate requirements at 20 original source slots (first ten aligned pairs). Not conditioning on BTCSEED alone.',
 sourceConditions:ordered.map(([index,allowed])=>({index,allowed:allowed.join('')})),
 results:{allowedHeaderAssignments:assignments,consumedHForEveryAssignment:2,hhPairsForEveryHeaderAssignment:0,residualH:56,residualPairs:275,specifiedPairOriginalIndex:48,numerator:String(numerator),denominator:String(denominator),reducedNumerator:independent.reducedNumerator,reducedDenominator:independent.reducedDenominator,specifiedPairFraction:specified,exactlyOneAnywhereResidualFraction:anywhere,locationMultiplicity:275,independentPythonRecurrenceMatches:true},
 reasoning:'Although allowed header assignments have unequal full-letter multiset weights, every assignment removes exactly two H and forbids HH in its ten pairs. Conditional on any assignment, the residual H positions are uniform among 56 of 550 slots; mixing such assignments leaves the same residual-H model. Thus C(274,54)*2^54/C(550,56) applies, and 275 disjoint locations give the anywhere event.',
 counts:{conditioningModels:1,headerAssignmentsChecked:assignments,referenceQuestions:2,independentRecurrencePairs:274,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Reproduces the explicit community conditioning, not a creator instruction or a global probability. BTCSEED-only conditioning is a different question and is not evaluated. No probabilities are multiplied as independent evidence; location, words, key and endpoints were already noticed. No candidate, plaintext hash or key consumer is generated.',
 next:'The unconditional and explicitly marker-conditioned sole-Z diagnostics are complete. Do not repeat probability refinements or treat the marker as a deletion/key instruction without independent evidence.'};
fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({assignments,specified,anywhere}));
