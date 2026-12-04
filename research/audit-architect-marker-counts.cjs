// S81: compare one authenticated numeric phrase with the already-complete DBBI parses.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {digest,loadTargets} = require('./tester.cjs');
const {extract} = require('./audit-live-page.cjs');
const read = p => JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const parseRaw=fs.readFileSync('research/prime-parser-S2.json'), parsed=read('research/prime-parser-S2.json');
const architectRaw=fs.readFileSync('research/architect-layer-S21.json'), architect=read('research/architect-layer-S21.json');
const plain=fs.readFileSync('.gsmg-private/phase32-S21/beaufort-plaintext.txt','utf8');
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(plain),architect.beaufort.plaintextSha256);
assert.equal(digest(page),parsed.sourceUtf8Sha256);
const {dbbi}=extract(page.toString('utf8'));
assert.equal(digest(dbbi),parsed.dbbiSha256);
const phrase='REINSERTINGTHEPRIMEBASICSAFTERWHICHYOUWILLBEREQUIREDTOSELECTFROMOVERTWENTYTHREECIPHERSSIXTEENENCRYPTIONSANDORSEVENINTERTWINEDPASSWORDS';
assert.equal(plain.split(phrase).length-1,1);
const expected={allPrimeMarkers:23,b:16,be:7};
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
const results=parsed.solutions.map(solution=>{
  assert.equal(solution.tokens.join(''),dbbi);
  const markers=solution.tokens.filter((_,i)=>prime(i+1));
  assert.ok(markers.every(t=>t==='b'||t==='be'));
  const counts={allPrimeMarkers:markers.length,b:markers.filter(t=>t==='b').length,be:markers.filter(t=>t==='be').length};
  assert.equal(counts.b,solution.bMarkers);assert.equal(counts.be,solution.beMarkers);
  return {cells:solution.cells,counts,
    numeralTupleMatches:counts.allPrimeMarkers===expected.allPrimeMarkers&&counts.b===expected.b&&counts.be===expected.be,
    literalOverTwentyThreeCondition:counts.allPrimeMarkers>23};
});
assert.deepEqual(results.map(r=>[r.cells,r.numeralTupleMatches]),[[84,true],[83,false]]);
let common=0;
while(common<Math.min(...parsed.solutions.map(s=>s.tokens.length))&&parsed.solutions.every(s=>s.tokens[common]===parsed.solutions[0].tokens[common]))common++;
assert.equal(common,82);
console.log(JSON.stringify({id:'S81-2026-12-03',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),sourcePageSha256:digest(page),dbbiSha256:digest(dbbi),
  parseArtifactSha256:digest(parseRaw),architectArtifactSha256:digest(architectRaw),
  authenticatedArchitectPlaintextSha256:digest(plain),
  sources:{upstream:architect.sources.liveUpstream,upstreamRetrieved:architect.sources.retrieved,
    salphaseion:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',salphaseionRetrieved:'2026-11-27',
    method:'Previously authenticated source caches; no solved gate or old batch rerun'},
  hypothesis:'The Architect numeric phrase could identify which completed DBBI parse to use by its total and two marker-category counts.',
  phrase:{offsetZeroBased:plain.indexOf(phrase),sha256:digest(phrase),
    contextMentionsReinsertingPrimeBasics:true,numeralsInOrder:[23,16,7],
    firstNumeralHasOverQualifier:true,categoriesInOrder:['ciphers','encryptions','intertwined passwords'],
    explicitlyMapsCategoriesToPrimeMarkers:false},
  conditionalMapping:'23 ciphers -> all prime markers; 16 encryptions -> b markers; 7 passwords -> be markers. This mapping is proposed here, not explicitly written in the source.',
  results,ambiguity:{commonInitialLogicalCells:common,remainingSourceSuffix:'be',
    alternatives:[{cells:84,tailTokens:['b','e']},{cells:83,tailTokens:['be']}]},
  finding:'The numeral tuple matches only the 84-cell parse (23/16/7); its alternative is 23/15/8. Neither satisfies a strict greater-than-23 reading of over. The numerical concordance is real but not a source-prescribed category mapping or proof of intended encoding.',
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; cross-source count prediction',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'Exploratory post-selection cross-artifact observation, without a global significance estimate. Does not assign operations to b/be, establish seven password values, solve the missing marker/mismatch, or authorize trying count strings as passwords.',
  next:'A useful continuation must independently connect the three source categories to marker operations or reproduce a target. Preserve over and and/or when interpreting the wording; do not report an exact creator mandate for this tuple.'
},null,2));
