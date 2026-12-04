// S90: verify source accounting in the conditional 7x12/Hill-name construction.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
const s2=read('research/prime-parser-S2.json'),s3=read('research/marker-alignment-S3.json');
assert.equal(digest(page),s2.sourceUtf8Sha256);
const {dbbi}=extract(page.toString('utf8')),seed=s2.solutions.find(s=>s.cells===84);
assert.equal(seed.tokens.join(''),dbbi);assert.equal(digest(dbbi),s2.dbbiSha256);
const model=s3.numericModels.find(m=>m.cells===84),width=12,rows=7;
const markers=new Set(seed.markers.map(m=>m.position));
const values=seed.tokens.map((t,i)=>markers.has(i+1)?(t==='be'?i+1:-(i+1)):t.charCodeAt(0)-96);
assert.deepEqual(values,model.values);
let offset=0;const ownership=seed.tokens.map((token,i)=>{
  const r={cell:i+1,row:Math.floor(i/width)+1,column:i%width+1,sourceStart:offset,sourceEnd:offset+token.length,token,value:values[i]};
  assert.equal(dbbi.slice(r.sourceStart,r.sourceEnd),token);offset=r.sourceEnd;return r;
});
assert.equal(offset,91);
const uses=Array(dbbi.length).fill(0);
ownership.forEach(o=>{for(let i=o.sourceStart;i<o.sourceEnd;i++)uses[i]++;});
assert.ok(uses.every(n=>n===1));
const columns=Array.from({length:width},(_,c)=>Array.from({length:rows},(_,r)=>values[r*width+c]).reduce((a,b)=>a+b,0));
const direct=Array(width).fill(0);ownership.forEach(o=>direct[o.column-1]+=o.value);assert.deepEqual(columns,direct);
const render=v=>v.map(n=>String.fromCharCode(65+((n%26)+26)%26)).join('');
const text=render(columns);assert.equal(text,'HILLFEXMGSGQ');
const last=ownership.at(-1);assert.deepEqual([last.cell,last.row,last.column,last.sourceStart,last.sourceEnd,last.value],[84,7,12,90,91,5]);
const lastColumn=ownership.filter(o=>o.column===12).map(o=>o.value);
assert.deepEqual(lastColumn,[7,7,5,6,6,6,5]);assert.equal(columns[11],42);
const reserved=[...columns];reserved[11]-=last.value;
assert.equal(reserved[11],37);assert.equal(render(reserved).at(-1),'L');
const mismatches=model.differencesAgainstFirst23GridMarkers;
assert.equal(mismatches.length,1);assert.equal(mismatches[0].prime,73);
assert.equal(mismatches[0].dbbi,'B');assert.equal(mismatches[0].grid,'Y');
assert.equal(ownership[72].column,1);assert.equal(values[72],-73);
const counterfactual=[...columns];counterfactual[0]+=146;
assert.equal(counterfactual[0],101);assert.equal(render(counterfactual).slice(0,4),'XILL');
const report=fs.readFileSync('.gsmg-private/sources/dbbi-accounting-report-S90.md');
const directory='.gsmg-private/dbbi-ownership-S90';fs.mkdirSync(directory,{recursive:true});
fs.writeFileSync(`${directory}/details.json`,JSON.stringify({ownership,columns,text,reserved,reservedText:render(reserved),counterfactual,counterfactualText:render(counterfactual)},null,2));
console.log(JSON.stringify({id:'S90-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),pageSha256:digest(page),dbbiSha256:digest(dbbi),
  parserArtifactSha256:digest(fs.readFileSync('research/prime-parser-S2.json')),
  alignmentArtifactSha256:digest(fs.readFileSync('research/marker-alignment-S3.json')),communityReportSha256:digest(report),
  sources:{page:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27; verified cache reused',
    proposal:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/runs/2026-09-13_dbbi_accounting/REPORT.md',proposalRetrieved:'2026-12-04 UTC'},
  hypothesis:'The conditional signed 7x12 column-sum construction leaves the final source e unused, justifying appending it to an eight-character proposed key.',
  model:'Existing 84-cell signed-prime model; row-major 7x12; twelve column sums rendered modulo 26 with A=0. Source ownership tracked before any displayed-prefix interpretation.',
  accounting:{sourceCharacters:dbbi.length,logicalCells:values.length,eachSourceCharacterConsumedExactlyOnce:true,
    independentlyAccumulatedColumnsMatch:true,unconsumedSourceCharacters:0,
    finalSourceRangeZeroBasedHalfOpen:[90,91],finalCell:84,finalRow:7,finalColumn:12,finalValue:5,
    finalColumnValues:lastColumn,finalColumnSum:42,originalFinalRenderedLetter:'Q',
    reservingFinalCellChangesColumnSumTo:37,reservedFinalRenderedLetter:'L'},
  rendered:{fullTextSha256:digest(text),startsWithCipherNameHill:true,
    reservedTextSha256:digest(render(reserved)),counterfactualTextSha256:digest(render(counterfactual))},
  mismatchDiagnostic:{markerPrime:73,dbbiSign:-1,gridSign:1,valueChange:146,affectedColumn:1,
    originalColumnSum:columns[0],changedColumnSum:counterfactual[0],preservesHillPrefix:false,
    sourceModified:false,description:'Changing only the known marker disagreement to the poster sign changes the leading H to X; this diagnostic is not a repair.'},
  result:'The proposed leftover premise is false: final e already contributes to the final column sum. Reserving it changes the rendered remainder, while reusing it requires an independent rule. Repairing the single grid-marker mismatch also destroys the noticed HILL prefix under this model.',
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; source ownership and conditional matrix arithmetic',targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'This verifies accounting within an unproven signed-prime/shape/mod26 construction, not the intended cipher or a key. Reuse is not prohibited in puzzles; it simply cannot be justified by a nonexistent leftover. Full candidate-bearing renderings remain private. No archive code executed.',
  next:'Do not append the final e as unused source material or normalize marker signs silently. A Hill/key interpretation requires a separately supported rule and a complete authenticated result.'
},null,2));
