// S10/L6: validate the historical checkerboard, then test its direct reuse on DBBI/FAED.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {digest,parseEnvelope,decrypt}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const square='FUBCDORA.LETHINGKYMVPS.JQZXW',prefixes=['1','4'];
if(square.length!==28)throw new Error('Expected 28 checkerboard slots');
const table=new Map();let index=0;
for(const digit of '0123456789')if(!prefixes.includes(digit))table.set(digit,square[index++]);
for(const prefix of prefixes)for(const digit of '0123456789')table.set(prefix+digit,square[index++]);
function decode(digits){
 if(!/^\d+$/.test(digits))throw new Error('Non-decimal input');
 let result='';for(let i=0;i<digits.length;i++){
  let code=digits[i];if(prefixes.includes(code)){if(i+1===digits.length)throw new Error('Truncated prefix');code+=digits[++i];}
  if(!table.has(code))throw new Error('Invalid board code');result+=table.get(code);
 }return result;
}
assert.equal(decode('1516'),'IN');assert.equal(decode('40'),'M');
const archive=fs.readFileSync(process.argv[2]),html=fs.readFileSync(process.argv[3]);
const archived=archive.toString('utf8').match(/U2FsdGVkX1\/u\/Exb78Flah[A-Za-z0-9+/=\r\n]+/);
if(!archived)throw new Error('Historical ciphertext missing');
const envelope=parseEnvelope(Buffer.from(archived[0].replace(/\s/g,''),'base64'));
if(envelope.sha256!=='9d172dc017034564b40eb381fa61e31421f509a08430864c77ccf86cfc8fe784')throw new Error('Historical target changed');
const plain=decrypt(envelope,Buffer.from(digest('jacquefrescogiveitjustonesecondheisenbergsuncertaintyprinciple')),'sha256');
if(!plain||digest(plain)!=='b82afeb86f9e50848220f9b64b744b821400308aea273a1c949b9d2d0e408a34')throw new Error('Historical stage mismatch');
const number=plain.toString('utf8').match(/(?:^|\n)([0-9]{80,})(?:\r?\n|$)/)?.[1];
if(!number)throw new Error('Historical checkerboard number missing');
const positive=decode(number);
const expected='INCASEYOUMANAGETOCRACKTHISTHEPRIVATEKEYSBELONGTOHALFANDBETTERHALFANDTHEYALSONEEDFUNDSTOLIVE';
if(positive!==expected)throw new Error('Historical positive control failed');
const {dbbi,faed}=extract(html.toString('utf8'));
const candidates=new Set(),materials=[];
for(const [name,text] of [['dbbi',dbbi],['faed',faed]]){
 const digits=[...text].map(c=>String(c.charCodeAt(0)-96)).join('');
 const decoded=decode(digits);
 materials.push({name,sourceLength:text.length,digitsSha256:digest(digits),decodedLength:decoded.length,decodedSha256:digest(decoded),
   clueSubstrings:['PASSWORD','PRIVATEKEY','BITCOIN','MATRIX','ENTER','HALF','HASH','GSMG'].filter(s=>decoded.includes(s))});
 for(const value of [decoded,decoded.toLowerCase()]){candidates.add(value);candidates.add(digest(value));}
}
const root=path.resolve(__dirname,'..'),privateDirectory=path.join(root,'.gsmg-private','vic-L6');fs.mkdirSync(privateDirectory,{recursive:true});
const previous=[1,2,3,4].map(n=>path.join(__dirname,`candidates-L${n}.txt`)).concat(path.join(root,'.gsmg-private','bifid-L5','candidates.txt'));
for(const file of previous)for(const value of fs.readFileSync(file,'utf8').split(/\r?\n/))candidates.delete(value);
const output=[...candidates].sort().join('\n')+'\n';fs.writeFileSync(path.join(privateDirectory,'candidates.txt'),output);
console.log(JSON.stringify({id:'S10-L6-2026-11-28',generatedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sourceUtf8Sha256:digest(html),historicalArchiveSha256:digest(archive),
 method:'Reuse solved phase3.2 straddling checkerboard, row prefixes 1/4, 28-slot square; map a-i to digits1..9; no new key search, zero insertion, reversal, or board permutations',
 positiveControl:{cipherEnvelopeSha256:envelope.sha256,stagePlaintextSha256:digest(plain),decodedInstructionSha256:digest(positive),matchesKnownInstruction:true},
 square,prefixes,materials,candidates:candidates.size,candidateSha256:digest(output),candidateLocation:'.gsmg-private/vic-L6/candidates.txt',
 variants:'Direct checkerboard outputs upper/lowercase, raw/SHA256 UTF8-hex, against target envelopes; no previous candidate duplicates',
 limitation:'Direct VIC reuse has been proposed in community research. This is a bounded independent verification with a positive control, not a newly discovered broad search space. Mapping to letters alone does not establish meaningful text.'},null,2));
