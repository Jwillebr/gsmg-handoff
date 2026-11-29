// S26/L11: separate the grammar's prime control tokens from its ordinary numeric payload.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const root=path.resolve(__dirname,'..'),priv=path.join(root,'.gsmg-private');
const html=fs.readFileSync(path.join(priv,'sources','salphaseion-2026-11-27.html'));
assert.equal(digest(html),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {dbbi}=extract(html.toString('utf8'));
const parseFile=path.join(__dirname,'prime-parser-S2.json'),parses=JSON.parse(fs.readFileSync(parseFile,'utf8').replace(/^\uFEFF/,''));
assert.equal(digest(dbbi),parses.dbbiSha256);
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
const decimalBytes=n=>{let h=BigInt(n).toString(16);if(h.length%2)h='0'+h;return Buffer.from(h,'hex');};
assert.equal(decimalBytes('174161018595377387932283725836301293648834223172419022725145445').toString('ascii'),'lastwordsbeforearchichoice');
assert.equal(decimalBytes('36026487402470099740341006948').toString('ascii'),'thispassword');
const directory=path.join(priv,'stripped-L11');fs.mkdirSync(directory,{recursive:true});
const candidates=new Set(),materials=[];
for(const s of parses.solutions){
 assert.equal(s.tokens.join(''),dbbi);assert.ok([83,84].includes(s.cells));
 let removed=0;
 const digits=s.tokens.map((token,i)=>{
  if(prime(i+1)){assert.ok(['b','be'].includes(token));removed++;return '';}
  assert.match(token,/^[a-i]$/);return String(token.charCodeAt(0)-96);
 }).join('');
 assert.equal(removed,23);assert.equal(digits.length,s.cells-removed);
 const bytes=decimalBytes(digits);fs.writeFileSync(path.join(directory,`${s.cells}.bin`),bytes);
 let validUtf8=false,ascii=false,text='';try{text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);validUtf8=true;ascii=/^[\x09\x0a\x0d\x20-\x7e]+$/.test(text);}catch{}
 if(ascii){candidates.add(text);candidates.add(digest(text));}
 for(const value of [digits,bytes.toString('hex')]){candidates.add(value);candidates.add(digest(value));}
 candidates.add(digest(bytes));
 materials.push({cells:s.cells,removedPrimeTokens:removed,decimalDigits:digits.length,decimalSha256:digest(digits),integerBytes:bytes.length,integerBytesSha256:digest(bytes),validUtf8,ascii,printableByteFraction:[...bytes].filter(b=>b===9||b===10||b===13||b>=32&&b<127).length/bytes.length,keys:inspectPlaintext(bytes)});
}
const oldFiles=['research/candidates-L1.txt','research/candidates-L2.txt','research/candidates-L3.txt','research/candidates-L4.txt','.gsmg-private/bifid-L5/candidates.txt','.gsmg-private/vic-L6/candidates.txt','.gsmg-private/zeroed-L7/candidates.txt','.gsmg-private/beaufort-L8/candidates.txt','.gsmg-private/first-piece-L9/candidates.txt','.gsmg-private/prime-grid-L10/candidates.txt'];
let duplicateProposals=0;for(const f of oldFiles)for(const old of fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'').split(/\r?\n/))if(candidates.delete(old))duplicateProposals++;
const output=[...candidates].sort().join('\n')+'\n';fs.writeFileSync(path.join(directory,'candidates.txt'),output);
console.log(JSON.stringify({id:'S26-L11-2026-11-29',generatedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{url:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',retrieved:'2026-11-27',htmlSha256:digest(html),dbbiSha256:digest(dbbi),parseArtifactSha256:digest(fs.readFileSync(parseFile))},
 hypothesis:'In the independently reproduced prime-slot grammar, b/be are control markers rather than decimal payload. Remove complete prime tokens, retain ordinary symbols a-i=1..9, and reuse the demonstrated decimal-integer to hex-byte codec.',
 distinction:'L7 replaced prime cells with digit zero; this family removes them entirely. No shape/ordering change or deletion of raw character indices.',
 positiveControls:'Both known page decimal-to-ASCII clues match exactly',materials,
 passwordRepresentations:'Retained decimal and integer hex strings, each raw or SHA256 ASCII hex; SHA256 of integer bytes; decoded text only if strict printable ASCII. No raw-binary passphrase, arbitrary IV, offset or reversal.',
 priorCandidateFiles:oldFiles,duplicatesRemoved:duplicateProposals,candidates:candidates.size,candidateSha256:digest(output),candidateLocation:'.gsmg-private/stripped-L11/candidates.txt',
 limitations:'The source grammar does not itself prescribe discarding these markers or identify the result as an answer. Negative gates cover only the stated representations. No solution claimed by valid padding alone.'
},null,2));
