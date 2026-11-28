// S7: bounded offline validation of structured keys in existing padding-valid outputs.
const fs=require('node:fs');
const path=require('node:path');
const {digest}=require('./tester.cjs');
const {inspectPlaintext,PUZZLE_ADDRESS}=require('./key-material.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private');
const totals={recordsChecked:0,syntacticWifTokens:0,validWifTokens:0,hexKeyTokens:0,rawKeyTokens:0,structuredKeyCandidates:0,puzzleMatches:0};
const records=[];
for(const entry of fs.readdirSync(root,{withFileTypes:true}).filter(e=>e.isDirectory()&&/^[0-9a-f]{64}$/.test(e.name)).sort((a,b)=>a.name.localeCompare(b.name))){
 for(const name of fs.readdirSync(path.join(root,entry.name)).filter(n=>n.endsWith('.json')).sort()){
  if(totals.recordsChecked>=10000)throw new Error('Record limit reached; checkpoint a separate scan');
  const record=JSON.parse(fs.readFileSync(path.join(root,entry.name,name),'utf8'));
  if(typeof record.plaintextBase64!=='string')continue;
  const plain=Buffer.from(record.plaintextBase64,'base64'),assessment=inspectPlaintext(plain);
  totals.recordsChecked++;
  for(const key of Object.keys(assessment))totals[key]+=assessment[key];
  records.push({batch:entry.name,file:name,plaintextSha256:digest(plain),...assessment});
 }
}
console.log(JSON.stringify({id:'S7-2026-11-28',auditedAt:new Date().toISOString(),target:PUZZLE_ADDRESS,
 generatorSha256:digest(fs.readFileSync(__filename)),validatorSha256:digest(fs.readFileSync(path.join(__dirname,'key-material.cjs'))),
 method:'Offline WIF Base58Check/mainnet/scalar checks and secp256k1 P2PKH target comparison; standalone 64-hex tokens and exactly 32-byte plaintext also tested in both pubkey encodings',
 totals,records,
 limitation:'Only structured whole keys and text tokens are checked, not arbitrary binary windows or all encodings. Matching a known funded target is stronger evidence than checksum or printable text; this scan makes no network calls or transactions.'},null,2));
