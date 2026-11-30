// S36/L13: apply the documented primes/zeroing hypothesis to FAED's own positions.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const root=path.resolve(__dirname,'..'),priv=path.join(root,'.gsmg-private');
const source=fs.readFileSync(path.join(priv,'sources','salphaseion-2026-11-27.html'));
assert.equal(digest(source),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {faed}=extract(source.toString('utf8'));
assert.equal(digest(faed),'066191b4aafc114fbca7f0d168382f40129c4ff18490375b689741081d5ef3c2');
const exportBytes=fs.readFileSync(path.join(priv,'sources','telegram-puzzle-2026-09-13.json'));
assert.equal(digest(exportBytes),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const m=JSON.parse(exportBytes).messages.find(m=>m.id===8000);assert.equal(m.from_id,'user9815232');
const flat=t=>typeof t==='string'?t:Array.isArray(t)?t.map(x=>typeof x==='string'?x:x.text||'').join(''):'';
const hint=flat(m.text);assert.ok(hint.includes('prime numbers'));assert.ok(hint.includes("characters need to be 'zeroed out'"));
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
assert.equal(prime(1),false);assert.equal(prime(2),true);assert.equal(prime(49),false);
const positions=[];
const decimal=[...faed].map((c,i)=>{if(prime(i+1)){positions.push(i+1);return '0';}return String(c.charCodeAt(0)-96);}).join('');
const sieve=Array(571).fill(true);sieve[0]=sieve[1]=false;
for(let n=2;n*n<=570;n++)if(sieve[n])for(let k=n*n;k<=570;k+=n)sieve[k]=false;
assert.deepEqual(positions,sieve.flatMap((isPrime,n)=>isPrime?[n]:[]));
assert.equal(positions.length,104);assert.equal(decimal.length,570);assert.equal([...decimal].filter(c=>c==='0').length,104);
const integerBytes=d=>{let hex=BigInt(d).toString(16);if(hex.length%2)hex='0'+hex;return Buffer.from(hex,'hex');};
assert.equal(integerBytes('174161018595377387932283725836301293648834223172419022725145445').toString('ascii'),'lastwordsbeforearchichoice');
assert.equal(integerBytes('36026487402470099740341006948').toString('ascii'),'thispassword');
const bytes=integerBytes(decimal),hex=bytes.toString('hex');
let strictUtf8=false,printableAscii=false,text='';try{text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);strictUtf8=true;printableAscii=/^[\x09\x0a\x0d\x20-\x7e]+$/.test(text);}catch{}
const candidates=new Set();for(const form of [decimal,hex]){candidates.add(form);candidates.add(digest(form));}candidates.add(digest(bytes));
if(printableAscii){candidates.add(text);candidates.add(digest(text));}
const oldFiles=['research/candidates-L1.txt','research/candidates-L2.txt','research/candidates-L3.txt','research/candidates-L4.txt','.gsmg-private/bifid-L5/candidates.txt','.gsmg-private/vic-L6/candidates.txt','.gsmg-private/zeroed-L7/candidates.txt','.gsmg-private/beaufort-L8/candidates.txt','.gsmg-private/first-piece-L9/candidates.txt','.gsmg-private/prime-grid-L10/candidates.txt','.gsmg-private/stripped-L11/candidates.txt','.gsmg-private/faed-rectangle-L12/candidates.txt'];
let duplicates=0;for(const f of oldFiles)for(const line of fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'').split(/\r?\n/))if(candidates.delete(line))duplicates++;
const dir=path.join(priv,'faed-zero-L13');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'integer.bin'),bytes);
const output=[...candidates].sort().join('\n')+'\n';fs.writeFileSync(path.join(dir,'candidates.txt'),output);
console.log(JSON.stringify({id:'S36-L13-2026-11-29',generatedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{pageUrl:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27',pageSha256:digest(source),faedSha256:digest(faed),exportUrl:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',exportRetrieved:'2026-11-28',exportSha256:digest(exportBytes),hintRecord:8000,hintTextSha256:digest(hint),hintAttributedToCreator:true,hintUtc:new Date(Number(m.date_unixtime)*1000).toISOString()},
 hypothesis:'The attributed original hint mentions primes and zeroing characters. Apply this specifically to one-based prime positions of the complete FAED run, then reuse the demonstrated decimal-integer codec. L7 instead zeroed parsed DBBI marker cells; this is a different data object.',
 model:'FAED only, one-based indices, prime slots -> digit zero, other a-i -> 1..9. Preserve all 570 positions. No zero-based alternative, insertion/deletion, segmentation or permutations.',
 positiveControls:'Both known page decimal-integer-to-ASCII clues reproduce exactly; trial division matches an independent sieve for all 570 positions, with 104 primes; boundary/square checks passed',
 material:{digits:decimal.length,zeroedPositions:positions.length,primePositionListSha256:digest(JSON.stringify(positions)),decimalSha256:digest(decimal),integerBytes:bytes.length,integerBytesSha256:digest(bytes),strictUtf8,printableAscii,asciiPrintableFraction:[...bytes].filter(b=>b===9||b===10||b===13||b>=32&&b<127).length/bytes.length,keys:inspectPlaintext(bytes)},
 passwordRepresentations:'Decimal/hex strings each raw or one SHA256 ASCII hex; SHA256 of integer bytes. Decoded text only if strict printable ASCII. No raw-binary password or arbitrary IV.',
 priorCandidateFiles:oldFiles,duplicatesRemoved:duplicates,candidates:candidates.size,candidateSha256:digest(output),candidateLocation:'.gsmg-private/faed-zero-L13/candidates.txt',
 limitations:'Attribution comes from a mirrored export, not cryptographic creator authentication. The hint does not specify FAED, these positions, or the codec; this tests one precise interpretation, not a prescribed solution.'
},null,2));
