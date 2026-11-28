// L4: gate the observed FAED terminal boundary against the actual AES targets.
// This tests password material, not an assertion that the boundary is a key.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { extract } = require('./audit-live-page.cjs');
const { digest } = require('./tester.cjs');
const source = fs.readFileSync(process.argv[2]);
const { faed } = extract(source.toString('utf8'));
const tailAudit = JSON.parse(fs.readFileSync(path.join(__dirname,'faed-tail-S4.json'),'utf8').replace(/^\uFEFF/,''));
if (digest(faed)!==tailAudit.faedSha256 || tailAudit.observed.startIndexZeroBased!==538 || tailAudit.observed.length!==32) throw new Error('Unexpected source/boundary');
const digitMap = (text, offset) => [...text].map(c=>String(c.charCodeAt(0)-97+offset)).join('');
assert.equal(digitMap('abc',1),'123');assert.equal(digitMap('abc',0),'012');
const boundary = tailAudit.observed.startIndexZeroBased;
const segments = [['full',faed],['prefix',faed.slice(0,boundary)],['tail',faed.slice(boundary)]];
const candidates = new Set();
for (const [, segment] of segments) {
  const representations=[segment,segment.toUpperCase(),digitMap(segment,1),digitMap(segment,0)];
  for(const form of representations) for(const value of [form,[...form].reverse().join('')]) {
    candidates.add(value);candidates.add(digest(value));
  }
}
const exclusions=[];
for(const name of ['candidates-L1.txt','candidates-L2.txt','candidates-L3.txt']) {
  const input=fs.readFileSync(path.join(__dirname,name),'utf8');exclusions.push({file:name,sha256:digest(input)});
  for(const value of input.split(/\r?\n/))candidates.delete(value);
}
if(!process.argv[3])throw new Error('Provide candidate output file');
const output=[...candidates].sort().join('\n')+'\n';
fs.writeFileSync(process.argv[3],output);
console.log(JSON.stringify({
  id:'L4-2026-11-28',generatedAt:new Date().toISOString(),sourceUtf8Sha256:digest(source),
  generatorSha256:digest(fs.readFileSync(__filename)),segments:segments.map(([name,value])=>({name,length:value.length,sha256:digest(value)})),
  family:'Full FAED, prefix538, tail32; literal lowercase/uppercase, a-i=1..9 or a-i=0..8 digit strings; forward/reversed; raw or SHA256 UTF8-hex',
  exclusions,candidates:candidates.size,candidateSha256:digest(output),
  limitation:'The boundary was observed statistically; no source explicitly calls these segments passwords. This tests EVP passphrases, not arbitrary direct-AES-key/IV constructions.'
},null,2));
