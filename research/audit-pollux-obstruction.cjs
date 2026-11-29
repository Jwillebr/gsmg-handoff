// S32: test a different established Morse family using only separator and maximum-unit constraints.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private','sources');
const html=fs.readFileSync(path.join(root,'salphaseion-2026-11-27.html'));
assert.equal(digest(html),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {faed}=extract(html.toString('utf8'));
assert.equal(digest(faed),'066191b4aafc114fbca7f0d168382f40129c4ff18490375b689741081d5ef3c2');
const reference=fs.readFileSync(path.join(root,'ACA-Pollux.pdf'));
const scan=(text,isSeparator)=>{
 let currentSeparator=0,currentUnit=0,maxSeparators=0,maxUnit=0,start=0,longestStart=0;
 for(let i=0;i<text.length;i++){
  if(isSeparator(text[i])){currentUnit=0;currentSeparator++;maxSeparators=Math.max(maxSeparators,currentSeparator);}
  else{currentSeparator=0;if(currentUnit===0)start=i;currentUnit++;if(currentUnit>maxUnit){maxUnit=currentUnit;longestStart=start;}}
 }
 return {maxSeparators,maxUnit,longestStart};
};
assert.equal(scan('aaa',c=>c==='a').maxSeparators,3);
assert.equal(scan('abbbbbba',c=>c==='a').maxUnit,6);
// ACA worked example: digit -> one dot/dash/divider, not Morbit's two-symbol pairs.
const table={'1':'x','2':'-','3':'.','4':'.','5':'x','6':'.','7':'-','8':'-','9':'x','0':'.'};
const example='086393425702417685963041456234908745360';
const morse=[...example].map(c=>table[c]).join('');
const letters={'.-..':'L','..-':'U','-.-.':'C','-.-':'K','....':'H','.':'E','.--.':'P','...':'S'};
const plaintext=morse.split('xx').map(word=>word.split('x').map(c=>{assert.ok(letters[c]);return letters[c];}).join('')).join(' ');
assert.equal(plaintext,'LUCK HELPS');assert.ok(scan(morse,c=>c==='x').maxSeparators<=2);
const alphabet='abcdefghi',survivors=[];let forbiddenTripleSets=0;
for(let mask=0;mask<512;mask++){
 const separators=[...alphabet].filter((_,i)=>mask>>i&1).join('');
 const counts=scan(faed,c=>!!(mask>>(c.charCodeAt(0)-97)&1));
 if(counts.maxSeparators>=3){forbiddenTripleSets++;continue;}
 const witness=faed.slice(counts.longestStart,counts.longestStart+counts.maxUnit);
 assert.ok([...witness].every(c=>!separators.includes(c)));
 survivors.push({separators,maxNonseparatorRun:counts.maxUnit,witnessStartZeroBased:counts.longestStart,witnessSha256:digest(witness)});
}
assert.equal(forbiddenTripleSets+survivors.length,512);
const nonempty=survivors.filter(r=>r.separators.length>0),minimum=Math.min(...nonempty.map(r=>r.maxNonseparatorRun));
assert.equal(minimum,19);
const viable=survivors.filter(r=>r.maxNonseparatorRun<=8);assert.equal(viable.length,0);
console.log(JSON.stringify({id:'S32-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{pageUrl:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27',pageSha256:digest(html),faedSha256:digest(faed),referenceUrl:'https://www.cryptogram.org/downloads/aca.info/ciphers/Pollux.pdf',referenceRetrieved:'2026-11-29',referenceSha256:digest(reference)},
 motivation:'The nine-label decimal-like stream also admits the established Pollux hypothesis, where each label represents one Morse symbol. Unlike S31, this is many-to-one, so the Morbit doubled-symbol proof does not apply.',
 positiveControl:{exampleCiphertext:example,decoded:plaintext,matchesAcaWorkedExampleIgnoringPrintedPunctuation:true},
 model:'Complete untransposed fixed-label Pollux-type message: each a-i label maps to dot, dash or x, no three consecutive dividers, and each unseparated Morse unit has at most eight symbols. The test allows every dot/dash pattern of that length, even invalid Morse characters.',
 counts:{separatorSubsetsTested:512,subsetsRejectedForTripleDividers:forbiddenTripleSets,remainingIncludingEmpty:survivors.length,remainingNonempty:nonempty.length,minimumNecessaryMaxUnitForNonemptySets:minimum,viableWithMaxEight:viable.length,fixedTernaryLabelMappingsCoveredLogically:3**9},
 survivingSeparatorSetsAndLongRunWitnesses:survivors,
 result:'Every assignment either creates xxx or requires an unseparated unit at least 19 symbols long (570 if there is no separator). No dictionary or dot/dash key search can fix that under the stated model.',
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: separator grammar experiment; AES targets unchanged'},
 limitations:'Does not exclude a custom system with 19-symbol units, transposition, rekeying, segmentation, corruption or omitted separators. No such change is justified by this result. Not an English-scoring or randomness test; no confirmed solution.'
},null,2));
