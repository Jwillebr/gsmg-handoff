// S15/L7: zero prime-marker CELLS after lossless tokenization, not raw letter positions.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {TextDecoder}=require('node:util');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
function decimalBytes(decimal){let hex=BigInt(decimal).toString(16);if(hex.length%2)hex='0'+hex;return Buffer.from(hex,'hex');}
assert.equal(decimalBytes('174161018595377387932283725836301293648834223172419022725145445').toString('ascii'),'lastwordsbeforearchichoice');
assert.equal(decimalBytes('36026487402470099740341006948').toString('ascii'),'thispassword');
const read=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
const parseFile=path.join(__dirname,'prime-parser-S2.json'),parses=read(parseFile);
const source=fs.readFileSync(process.argv[2]),{dbbi}=extract(source.toString('utf8'));
if(digest(dbbi)!==parses.dbbiSha256)throw new Error('DBBI source mismatch');
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
const candidates=new Set(),materials=[];
for(const solution of parses.solutions){
 if(solution.tokens.join('')!==dbbi||![83,84].includes(solution.cells))throw new Error('Parse no longer lossless');
 const digits=solution.tokens.map((token,i)=>{
  if(prime(i+1)){if(!['b','be'].includes(token))throw new Error('Unexpected prime marker');return '0';}
  if(!/^[a-i]$/.test(token))throw new Error('Unexpected ordinary cell');return String(token.charCodeAt(0)-96);
 }).join('');
 const bytes=decimalBytes(digits),hex=bytes.toString('hex');
 let validUtf8=false,ascii=false;
 try{const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);validUtf8=true;ascii=/^[\x09\x0a\x0d\x20-\x7e]+$/.test(text);
  if(ascii){candidates.add(text);candidates.add(digest(text));}
 }catch{}
 // Defined passphrase representations; do not force invalid bytes through UTF-8.
 for(const value of [digits,hex]){candidates.add(value);candidates.add(digest(value));}
 candidates.add(digest(bytes));
 materials.push({cells:solution.cells,zeroedDecimalLength:digits.length,zeroedDecimalSha256:digest(digits),
  integerByteLength:bytes.length,integerBytesSha256:digest(bytes),validUtf8,ascii,
  printableByteFraction:[...bytes].filter(b=>b===9||b===10||b===13||(b>=32&&b<127)).length/bytes.length});
}
const root=path.resolve(__dirname,'..');
const previous=[1,2,3,4].map(n=>path.join(__dirname,`candidates-L${n}.txt`))
 .concat(path.join(root,'.gsmg-private','bifid-L5','candidates.txt'),path.join(root,'.gsmg-private','vic-L6','candidates.txt'));
const exclusions=[];
for(const file of previous){const text=fs.readFileSync(file,'utf8');exclusions.push({file:path.relative(root,file),sha256:digest(text)});for(const value of text.split(/\r?\n/))candidates.delete(value);}
const directory=path.join(root,'.gsmg-private','zeroed-L7');fs.mkdirSync(directory,{recursive:true});
const output=[...candidates].sort().join('\n')+'\n';fs.writeFileSync(path.join(directory,'candidates.txt'),output);
console.log(JSON.stringify({id:'S15-L7-2026-11-28',generatedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sourceUtf8Sha256:digest(source),dbbiSha256:digest(dbbi),parseArtifactSha256:digest(fs.readFileSync(parseFile)),
 method:'For both complete DBBI parses, replace every 1-based prime-marker cell with 0; ordinary a-i=1..9. Interpret resulting decimal as an integer, then hex bytes.',
 positiveControls:'Both known page decimal clues reproduce their documented ASCII strings.',materials,
 passwordRepresentations:'Zeroed decimal digits and integer hex, raw/SHA256 UTF8-hex; SHA256 hex of integer bytes; literal decoded text only if valid ASCII. No raw-binary password or arbitrary IV variants.',
 exclusions,candidates:candidates.size,candidateSha256:digest(output),candidateLocation:'.gsmg-private/zeroed-L7/candidates.txt',
 limitation:'Source hints mention primes and zeroing, but do not explicitly prescribe these positions or this operation. Local previous batches have no exact construction match; broad community claims may overlap. This tests one defined family, not a new general frontier.'},null,2));
