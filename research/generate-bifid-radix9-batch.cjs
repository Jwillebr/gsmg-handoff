// S38/L14: use the fixed S5 square as a nine-digit numeral alphabet, without new key search.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),priv=path.join(root,'.gsmg-private');
const notebook=fs.readFileSync(path.join(priv,'sources','naddiseo-salphaseion-2026-11-30.ipynb'));
const notebookBlob=crypto.createHash('sha1').update(Buffer.from('blob '+notebook.length+'\0')).update(notebook).digest('hex');
assert.equal(notebookBlob,'242cccd7a30af797c6ff811ba051021e65616766');
const notebookText=JSON.parse(notebook).cells.map(c=>c.source.join('')).join('\n');
assert.ok(notebookText.includes("'abcdefghio', '1234567890'"));
assert.ok(!notebookText.toLowerCase().includes('bifid'));
const source=fs.readFileSync(path.join(priv,'sources','salphaseion-2026-11-27.html'));
assert.equal(digest(source),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {dbbi,faed}=extract(source.toString('utf8'));
const s5=JSON.parse(fs.readFileSync(path.join(__dirname,'bifid-prefix-S5.json'),'utf8').replace(/^\uFEFF/,''));
const seed=[...new Set(dbbi.slice(0,13).toUpperCase())].join('');
const square=[...new Set(seed+'ABCDEFGHIKLMNOPQRSTUVWXYZ')].join('');assert.equal(square,s5.keySquare);
const alphabet=square.slice(0,9);assert.equal(alphabet,'DBIFHCEGA');
function integer9(digits){let n=0n;for(const d of digits){assert.match(d,/^[0-8]$/);n=n*9n+BigInt(d);}return n;}
assert.equal(integer9('10'),9n);assert.equal(integer9('88'),80n);assert.equal(integer9('100'),81n);
const dir=path.join(priv,'bifid-radix9-L14');fs.mkdirSync(dir,{recursive:true});
const materials=[],candidates=new Set();
for(const [name,text] of [['dbbi',dbbi],['faed',faed]]){
 const digits=[...text.toUpperCase()].map(c=>{const n=alphabet.indexOf(c);assert.ok(n>=0);return String(n);}).join('');
 const integer=integer9(digits);assert.equal(integer.toString(9),digits.replace(/^0+/,'')||'0');
 let hex=integer.toString(16);if(hex.length%2)hex='0'+hex;
 const bytes=Buffer.from(hex,'hex');fs.writeFileSync(path.join(dir,name+'.bin'),bytes);
 let strictUtf8=false,printableAscii=false,decoded='';try{decoded=new TextDecoder('utf-8',{fatal:true}).decode(bytes);strictUtf8=true;printableAscii=/^[\x09\x0a\x0d\x20-\x7e]+$/.test(decoded);}catch{}
 for(const form of [digits,hex]){candidates.add(form);candidates.add(digest(form));}candidates.add(digest(bytes));
 if(printableAscii){candidates.add(decoded);candidates.add(digest(decoded));}
 materials.push({name,symbols:text.length,inputSha256:digest(text),mappedDigitSha256:digest(digits),leadingZeroSymbols:digits.length-digits.replace(/^0+/,'').length,integerBits:integer.toString(2).length,integerBytes:bytes.length,integerBytesSha256:digest(bytes),strictUtf8,printableAscii,asciiPrintableFraction:[...bytes].filter(b=>b===9||b===10||b===13||b>=32&&b<127).length/bytes.length,keys:inspectPlaintext(bytes)});
}
const oldFiles=['research/candidates-L1.txt','research/candidates-L2.txt','research/candidates-L3.txt','research/candidates-L4.txt','.gsmg-private/bifid-L5/candidates.txt','.gsmg-private/vic-L6/candidates.txt','.gsmg-private/zeroed-L7/candidates.txt','.gsmg-private/beaufort-L8/candidates.txt','.gsmg-private/first-piece-L9/candidates.txt','.gsmg-private/prime-grid-L10/candidates.txt','.gsmg-private/stripped-L11/candidates.txt','.gsmg-private/faed-rectangle-L12/candidates.txt','.gsmg-private/faed-zero-L13/candidates.txt'];
let duplicates=0;for(const f of oldFiles)for(const old of fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'').split(/\r?\n/))if(candidates.delete(old))duplicates++;
const output=[...candidates].sort().join('\n')+'\n';fs.writeFileSync(path.join(dir,'candidates.txt'),output);
console.log(JSON.stringify({id:'S38-L14-2026-11-30',generatedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{url:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',retrieved:'2026-11-27',pageSha256:digest(source),s5Key:square,s5ArtifactSha256:digest(fs.readFileSync(path.join(__dirname,'bifid-prefix-S5.json')))},
 hypothesis:'The fixed independently reproduced S5 key starts with all nine source letters. Interpret their zero-based square positions as base-nine digits and decode the complete big-endian numeral; no new alphabet/key search.',
 mapping:Object.fromEntries([...alphabet].map((c,i)=>[c,i])),method:'Minimal unsigned big-endian integer bytes. Leading zero symbols have no value in this numeral model. No sign, endian, length-padding or offset variants.',
 distinction:'S20 packed pairs of trits into five-trit units. Here the entire base-nine integer is converted to binary bytes, a different codec. A public report calls this order canonical; that terminology is not treated as creator authority.',
 referenceContext:{curatorNotebookGitBlob:notebookBlob,curatorNotebookSha256:digest(notebook),inspected:'2026-11-30',notebookUsesKnownA1Z26NumericTranslator:true,notebookMentionsBifid:false,method:'Static source inspection only; notebook code not executed',caveat:'The inspected curator notebook does not establish the proposed Bifid-order numeric mapping. The candidate alphabet comes from S5 mathematics, not this reference.'},
 controls:'Three independent small radix fixtures and full numeral round-trip checks passed',materials,
 passwordRepresentations:'Mapped digit and minimal hex strings, each raw/one SHA256 hex; SHA256 of integer bytes. Direct decoded text only if strict printable ASCII. No raw-binary password or arbitrary IV.',
 priorCandidateFiles:oldFiles,duplicatesRemoved:duplicates,candidates:candidates.size,candidateSha256:digest(output),candidateLocation:'.gsmg-private/bifid-radix9-L14/candidates.txt',
 limitations:'The source does not prescribe a radix-nine integer codec. Using its fixed S5 alphabet is a bounded interpretation, not a validated Bifid solve or a creator-endorsed numeric mapping. No solution follows from formatting alone.'
},null,2));
