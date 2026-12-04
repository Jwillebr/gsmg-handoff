// S87: the separately declared whole-decimal-integer byte branch of the forward model.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest,loadTargets}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {dbbi,faed}=extract(page.toString('utf8'));
const decimal=[...faed].map(c=>String(c.charCodeAt(0)-96)).join('');
function integerBytes(d){let h=BigInt(d).toString(16);if(h.length%2)h='0'+h;return Buffer.from(h,'hex');}
assert.equal(integerBytes('65').toString('ascii'),'A');
assert.equal(integerBytes('36026487402470099740341006948').toString('ascii'),'thispassword');
const bytes=integerBytes(decimal);
const independent=spawnSync('py',['-c',"import sys; n=int(sys.stdin.read()); sys.stdout.buffer.write(n.to_bytes((n.bit_length()+7)//8,'big'))"],{input:decimal});
assert.equal(independent.status,0);assert.ok(independent.stdout.equals(bytes));
const proposalRaw=fs.readFileSync('.gsmg-private/sources/dbbi-forward-validation-manifest-S86.json');
const proposal=JSON.parse(proposalRaw);
assert.ok(proposal.representations.includes('FAED whole-decimal-integer unsigned bytes'));
const parsed=read('research/prime-parser-S2.json');
assert.equal(parsed.dbbiSha256,digest(dbbi));
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
const targets=parsed.solutions.map(s=>{
  assert.equal(s.tokens.join(''),dbbi);
  return {cells:s.cells,payload:s.tokens.filter((_,i)=>!prime(i+1)).map(t=>String(t.charCodeAt(0)-96)).join('')};
});
const results=[],distinct=new Set();let rectangles=0;
for(let width=1;width<=bytes.length;width++){
  if(bytes.length%width)continue;rectangles++;const height=bytes.length/width;
  const rows=Array(height).fill(0),columns=Array(width).fill(0);
  for(let i=0;i<bytes.length;i++){rows[Math.floor(i/width)]+=bytes[i];columns[i%width]+=bytes[i];}
  assert.equal(rows.reduce((a,b)=>a+b,0),columns.reduce((a,b)=>a+b,0));
  for(const [order,values] of [['rows',rows],['columns',columns],['rows-columns',[...rows,...columns]],['columns-rows',[...columns,...rows]]]){
    for(const reverse of [false,true]){
      const material=(reverse?[...values].reverse():values).join('');distinct.add(material);
      const checks=targets.map(t=>({cells:t.cells,lengthMatches:material.length===t.payload.length,exactPayloadMatch:material===t.payload}));
      results.push({width,height,order,reverse,serializedLength:material.length,sha256:digest(material),checks});
    }
  }
}
const directory='.gsmg-private/faed-byte-margins-S87';fs.mkdirSync(directory,{recursive:true});
fs.writeFileSync(`${directory}/integer-bytes.bin`,bytes);
fs.writeFileSync(`${directory}/comparisons.json`,JSON.stringify(results,null,2));
console.log(JSON.stringify({id:'S87-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),pageSha256:digest(page),faedSha256:digest(faed),dbbiSha256:digest(dbbi),
  parserArtifactSha256:digest(fs.readFileSync('research/prime-parser-S2.json')),proposalManifestSha256:digest(proposalRaw),
  earlierRawDigitAuditSha256:digest(fs.readFileSync('research/faed-to-dbbi-margins-S86.json')),
  sources:{page:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27; verified cache reused',
    proposal:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/runs/2026-09-14_dbbi_forward_validation/manifest.json',proposalRetrieved:'2026-12-04 UTC; cached declared second branch'},
  hypothesis:'Apply the already-solved page decimal-integer codec to full FAED, then matrixsumlist; complete decimal margins should reproduce one ordinary DBBI payload if this forward-generation branch is correct.',
  model:'a-i=1..9 decimal digits -> one unsigned integer -> minimal big-endian bytes; every exact row-major rectangle; row/column/both margin orders and whole-list reverse; unpadded decimal serialization. No text conversion, byte truncation, selected margins or modulus.',
  representation:{decimalDigits:decimal.length,bytes:bytes.length,byteSha256:digest(bytes),
    knownWordFixturePassed:true,independentPythonIntegerByteMatch:true},
  counts:{rectangles,orderedModels:results.length,distinctSerializedLists:distinct.size,
    targetPayloads:targets.map(t=>({cells:t.cells,digits:t.payload.length,sha256:digest(t.payload)})),
    matchingLengthComparisons:results.reduce((n,r)=>n+r.checks.filter(c=>c.lengthMatches).length,0),
    completePayloadMatches:results.reduce((n,r)=>n+r.checks.filter(c=>c.exactPayloadMatch).length,0)},
  matchingLengthModels:results.filter(r=>r.checks.some(c=>c.lengthMatches)),
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; source-codec forward reconstruction test',targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'This second representation was declared in the consulted community manifest before S86, and the codec is independently known from the page; it is not a padding repair of S86. A payload equality would still need independent marker generation and authentication. No archive code executed or unknown plaintext interpreted.',
  next:'Together with S86 this covers both explicitly declared representations for these fixed margin rules. Do not add codecs or alter margins merely to force the DBBI length.'
},null,2));
