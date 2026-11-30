// S44: determine whether normalization discarded an independent layout/whitespace channel.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const source=fs.readFileSync(path.resolve(__dirname,'..','.gsmg-private','sources','salphaseion-2026-11-27.html'));
assert.equal(digest(source),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const html=source.toString('utf8'),fields=[...html.matchAll(/(<textarea\b[^>]*>)([\s\S]*?)<\/textarea>/gi)];
assert.equal(fields.length,2);
const raw=fields.map(m=>m[2]),compact=raw.map(s=>s.replace(/\s/g,''));
const parsed=extract(html);assert.deepEqual(compact,parsed.areas);
const formatting=[...compact[0]].join(' ');
assert.equal(raw[0],formatting);
const wrapped=compact[1].match(/.{1,64}/g);
assert.equal(wrapped.length,28);assert.ok(wrapped.every(line=>line.length===64));
assert.equal(raw[1],'\n'+wrapped.join('\n'));
const models=raw.map((text,i)=>{
 const gaps=[...text.matchAll(/\s+/g)].map(m=>m[0]);
 const patterns=[...new Set(gaps.map(s=>[...s].map(c=>c.codePointAt(0)).join(',')))];assert.equal(patterns.length,1);
 const counts={};for(const c of text)if(/\s/.test(c))counts['U+'+c.codePointAt(0).toString(16).padStart(4,'0')]=(counts['U+'+c.codePointAt(0).toString(16).padStart(4,'0')]||0)+1;
 assert.ok([...text].every(c=>c.codePointAt(0)<=127));
 assert.ok(!/\b(?:rows|cols|wrap)\s*=/i.test(fields[i][1]));
 return {index:i,openingTag:fields[i][1],rawCharacters:text.length,compactCharacters:compact[i].length,rawSha256:digest(text),compactSha256:digest(compact[i]),whitespaceCounts:counts,distinctWhitespaceRuns:patterns.length,whitespaceRunCodepoints:patterns,lineLengths:text.split('\n').map(s=>s.length),nonAsciiCharacters:0,reconstructionExact:true};
});
// The first field's source positions are fixed by single-space formatting, not by a matrix row width.
const binaryMarkerBits=8*'matrixsumlist'.length,faedStart=parsed.dbbi.length+binaryMarkerBits;
assert.equal(compact[0].slice(faedStart,faedStart+parsed.faed.length),parsed.faed);
const tailBoundary=faedStart+538;assert.equal(raw[0][tailBoundary*2-1],' ');
const cosmic=loadTargets().find(t=>t.name==='cosmic');assert.ok(Buffer.from(compact[1],'base64').equals(cosmic.raw));
console.log(JSON.stringify({id:'S44-2026-11-30',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{url:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',retrieved:'2026-11-27',pageSha256:digest(source)},
 hypothesis:'A matrix/segmentation rule might be present in original whitespace that compact parsing discarded. Inspect raw fields before proposing more reshapes or treating the statistical tail boundary as an explicit delimiter.',
 fields:models,
 identities:{firstField:'Exactly one ASCII space between every adjacent compact character, no leading/trailing whitespace, one raw line',secondField:'One initial LF followed by exactly 28 full 64-character lines separated by LF, no trailing LF',firstRawLengthEqualsTwiceCompactMinusOne:raw[0].length===compact[0].length*2-1,rawTextareaColumnsOrRowsDeclared:false,style:'Both textareas specify width:100%; height:200px. No explicit row/column text grid is declared.'},
 tailBoundary:{faedStartCompactIndex:faedStart,tailStartWithinFaed:538,tailStartCompactIndex:tailBoundary,tailStartRawIndex:tailBoundary*2,precedingGap:'The same single ASCII space as every other adjacent pair',explicitWhitespaceBoundary:false},
 wrappingArithmetic:{base64CharactersPerLine:64,decodedBytesPerFullLine:48,fullEnvelopeBlocksPerLine:3,lines:28,totalEnvelopeBlocks:84,cosmicEnvelopeSha256:cosmic.sha256,interpretation:'This follows mechanically from the uniform Base64 wrapping; it is not an additional independently encoded dimension or operator.'},
 conclusion:'In this exact snapshot, both raw fields reconstruct from their compact content and fixed simple formatting rules. Normalization did not discard irregular spacing, non-ASCII invisible characters, or authored line rows within DBBI/FAED.',
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: lossless source-format audit; envelope fingerprints unchanged'},
 limitations:'Does not exclude information in compact character content, historical versions, rendered overlays or other resources. No proof of creator intent from formatting uniformity. No new payload or solution confirmed; worker inputs unchanged.'
},null,2));
