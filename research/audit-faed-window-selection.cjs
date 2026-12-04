// S77: extend the S4 null to selection of any interior interval, not just a suffix.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { extract } = require('./audit-live-page.cjs');
const { digest, loadTargets } = require('./tester.cjs');
const source = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
const { faed } = extract(source.toString('utf8'));
const s4 = JSON.parse(fs.readFileSync('research/faed-tail-S4.json', 'utf8').replace(/^\uFEFF/, ''));
assert.equal(digest(source), s4.sourceUtf8Sha256);
assert.equal(digest(faed), s4.faedSha256);
const values = [...faed].map(c => c.charCodeAt(0)-97), n = values.length;
const counts = Array(9).fill(0); values.forEach(v => counts[v]++);
const pairs = [];
for(let a=0;a<9;a++) for(let b=a+1;b<9;b++) {
  const omitted = counts[a]+counts[b], scores = [0];
  for(let k=1;k<=n-omitted;k++) scores[k] = scores[k-1] - Math.log((n-omitted-k+1)/(n-k+1));
  pairs.push({a,b,scores});
}
function longestGap(data, a, b) {
  let start=0, bestStart=0, length=0;
  for(let i=0;i<=data.length;i++) {
    if(i === data.length || data[i] === a || data[i] === b) {
      if(i-start > length) { length=i-start; bestStart=start; }
      start=i+1;
    }
  }
  return {startIndexZeroBased:bestStart,length};
}
// Independent enumeration validates boundary and interior gaps on a small fixture.
const fixture=[0,1,0,2,1,2,2,0,1];
for(let a=0;a<3;a++) for(let b=a+1;b<3;b++) {
  let brute=0;
  for(let i=0;i<fixture.length;i++) for(let j=i+1;j<=fixture.length;j++)
    if(fixture.slice(i,j).every(v=>v!==a && v!==b)) brute=Math.max(brute,j-i);
  assert.equal(longestGap(fixture,a,b).length,brute);
}
let scoreFixture=0;
for(let k=0;k<2;k++) scoreFixture-=Math.log((5-2-k)/(5-k));
assert.ok(Math.abs(Math.exp(-scoreFixture)-0.3)<1e-12);
function bestWindow(data) {
  let best={score:-1};
  for(const p of pairs) {
    const gap=longestGap(data,p.a,p.b), score=p.scores[gap.length];
    if(score>best.score) best={...gap,score,omittedLetters:String.fromCharCode(97+p.a,97+p.b)};
  }
  return best;
}
const observed=bestWindow(values), suffixThreshold=s4.observed.score;
assert.ok(observed.score >= suffixThreshold-1e-12);
const originalTail=values.slice(s4.observed.startIndexZeroBased);
assert.equal(originalTail.length,32);
assert.ok(originalTail.every(v=>v!==4 && v!==6));
let state=0x53373757;
function random(){state^=state<<13;state^=state>>>17;state^=state<<5;return(state>>>0)/4294967296;}
const iterations=10000; let atLeastObservedWindow=0, atLeastOriginalSuffixThreshold=0;
const started=Date.now();
for(let iteration=0;iteration<iterations;iteration++) {
  const data=values.slice();
  for(let i=data.length-1;i>0;i--) { const j=Math.floor(random()*(i+1)); [data[i],data[j]]=[data[j],data[i]]; }
  const score=bestWindow(data).score;
  if(score>=observed.score-1e-12) atLeastObservedWindow++;
  if(score>=suffixThreshold-1e-12) atLeastOriginalSuffixThreshold++;
}
console.log(JSON.stringify({id:'S77-2026-12-03',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),sourceSha256:digest(source),faedSha256:digest(faed),
  priorArtifactSha256:digest(fs.readFileSync('research/faed-tail-S4.json')),
  source:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
  retrieved:'2026-11-27; verified cached source reused',
  hypothesis:'Does the suffix anomaly remain unusual after allowing selection of any window as well as any omitted letter pair?',
  statistic:'Maximum finite-population -log absence probability over all 36 omitted-letter pairs and every contiguous window; the longest absent interval suffices for each pair.',
  length:n,counts:Object.fromEntries(counts.map((v,i)=>[String.fromCharCode(97+i),v])),
  observed:{...observed,endsAtSourceEnd:observed.startIndexZeroBased+observed.length===n,
    originalSuffixScore:suffixThreshold,originalSuffixStartZeroBased:s4.observed.startIndexZeroBased},
  checks:{bruteForceSmallFixturePairs:3,handDerivedProbability:true,sourceAndPriorHashesMatch:true},
  control:{seedHex:'53373757',iterations,atLeastObservedWindow,atLeastOriginalSuffixThreshold,
    smoothedFrequencyObservedWindow:(atLeastObservedWindow+1)/(iterations+1),
    smoothedFrequencyOriginalSuffixThreshold:(atLeastOriginalSuffixThreshold+1)/(iterations+1),
    elapsedMs:Date.now()-started,nullModel:'Fisher-Yates permutations preserving all nine symbol counts; each control rescans every pair and every interval.'},
  cryptography:{newPasswords:0,aesDecryptions:0,KDF:'none; fixed source-statistic audit',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'Exploratory conditional randomization, not globally adjusted evidence across all puzzle statistics, encodings and prior searches. The smoothed Monte Carlo frequencies are estimates. No cipher, plaintext, intended field boundary or password follows. This changes the tested selection family from S4; it does not overwrite its suffix-only result.'
},null,2));
