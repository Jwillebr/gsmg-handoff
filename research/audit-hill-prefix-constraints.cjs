// S92: quantify the fixed HILL-prefix sign constraints; no shape/word/key search.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
const parsed=read('research/prime-parser-S2.json'),prior=read('research/dbbi-last-cell-ownership-S90.json');
assert.equal(digest(page),parsed.sourceUtf8Sha256);
const {dbbi}=extract(page.toString('utf8')),seed=parsed.solutions.find(s=>s.cells===84);
assert.equal(seed.tokens.join(''),dbbi);assert.equal(digest(dbbi),parsed.dbbiSha256);
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
const markers=seed.tokens.flatMap((t,i)=>prime(i+1)?[{prime:i+1,column:i%12,positive:t==='be'}]:[]);
assert.equal(markers.length,23);assert.equal(markers.filter(m=>m.positive).length,7);
const base=Array(12).fill(0);
seed.tokens.forEach((t,i)=>{base[i%12]+=prime(i+1)?-(i+1):t.charCodeAt(0)-96;});
const mod=n=>(n%26+26)%26;
const render=c=>c.map(n=>String.fromCharCode(65+mod(n))).join('');
const original=[...base];markers.filter(m=>m.positive).forEach(m=>original[m.column]+=2*m.prime);
assert.equal(digest(render(original)),prior.rendered.fullTextSha256);
assert.equal(render(original).slice(0,4),'HILL');
assert.deepEqual(markers.filter(m=>m.column<4).map(m=>[m.prime,m.column+1]),[[2,2],[3,3],[13,1],[37,1],[61,1],[73,1]]);
const flipped13=[...original];const p13=markers.find(m=>m.prime===13);
flipped13[p13.column]+=p13.positive?-26:26;
assert.equal(render(flipped13),render(original));
const prefix=c=>[7,8,11,11].every((v,i)=>mod(c[i])===v);
const sums=base.reduce((a,b)=>a+b,0),columns=[...base],selected=new Set();
let total=0,hill=0,sum101=0,both=0;
function visit(start,left,positiveSum){
  if(left===0){
    total++;const hasHill=prefix(columns),hasSum=sums+2*positiveSum===101;
    // Independently derived necessary/sufficient signs for this fixed frame.
    const logical=selected.has(61)&&[2,3,37,73].every(p=>!selected.has(p));
    assert.equal(hasHill,logical);
    if(hasHill)hill++;if(hasSum)sum101++;if(hasHill&&hasSum)both++;
    return;
  }
  for(let i=start;i<=markers.length-left;i++){
    const m=markers[i];selected.add(m.prime);columns[m.column]+=2*m.prime;
    visit(i+1,left-1,positiveSum+m.prime);
    columns[m.column]-=2*m.prime;selected.delete(m.prime);
  }
}
visit(0,7,0);
const choose=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v=v*(n-k+i)/i;return Math.round(v);};
assert.equal(total,choose(23,7));assert.equal(hill,choose(18,6));
assert.equal(sum101,read('research/prime-sum-collision-S59.json').results.find(r=>r.parsedCells===84).assignmentsMatchingGridTotal);
assert.equal(sum101,1948);
console.log(JSON.stringify({id:'S92-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),pageSha256:digest(page),dbbiSha256:digest(dbbi),
  sourceDerivationArtifactSha256:digest(fs.readFileSync('research/dbbi-last-cell-ownership-S90.json')),
  earlierSumArtifactSha256:digest(fs.readFileSync('research/prime-sum-collision-S59.json')),
  sources:{page:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',retrieved:'2026-11-27; verified cache reused'},
  hypothesis:'The noticed four-letter HILL prefix might impose four independent letter constraints within the fixed seven-positive-marker model.',
  fixedModel:'S90 signed 84-cell vector, row-major 7x12, column sums mod26 A=0; hold every ordinary digit fixed and choose exactly seven positive signs among the 23 prime markers.',
  dependencies:{prefixColumns:markers.filter(m=>m.column<4).map(m=>({prime:m.prime,column:m.column+1})),
    fourthColumnHasNoPrimeMarkers:true,fourthRenderedLetterFixed:'L',
    prefixEquivalentTo:{positive:[61],negative:[2,3,37,73],allOtherPrimeSignsFreeSubjectToSevenPositiveTotal:true},
    prime13SignInvisibleInWholeRenderedText:true,reason:'A sign flip changes its column sum by 2*13=26.'},
  exactCounts:{allAssignments:total,hillPrefixAssignments:hill,sum101Assignments:sum101,bothAssignments:both,
    neitherAssignments:total-hill-sum101+both,hillConditionalFrequency:hill/total,
    hillAmongSum101Frequency:both/sum101,sum101AmongHillFrequency:both/hill},
  checks:{observedFullRenderingMatchesPriorHash:true,everyAssignmentAgreesWithDerivedSignConditions:true,
    closedFormCountsMatchEnumeration:true,previousFixedSumCountMatches:true,prime13FlipPreservesFullRendering:true},
  result:'The four noticed letters are structurally coupled: the final L is fixed, I and the first L select two signs, and H constrains three further signs while prime13 is invisible modulo26. Treating four independent random letters would exaggerate the evidence.',
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; exact conditional constraint count',targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'Exploratory fixed-frame sign null, not a global significance test or posterior probability of intent. Shape, modulus, word and ordinary values were already selected/fixed; this does not test whether the ordinary-digit layout itself was authored to make HILL. No alternative assignments are selected as password/key candidates.',
  next:'Keep the numerical dependency explicit; do not use a four-independent-letter probability or search these sign assignments for a preferred key.'
},null,2));
