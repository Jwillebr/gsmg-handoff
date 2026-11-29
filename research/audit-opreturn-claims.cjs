// S30: search the finite address-history snapshots for exact claimed messages and distinguish attribution.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private','sources');
function pushes(script){
 const b=Buffer.from(script,'hex');assert.equal(b[0],0x6a);let i=1;const parts=[];
 while(i<b.length){
  let n=b[i++];
  if(n===76){if(i+1>b.length)return {complete:false};n=b[i++];}
  else if(n===77){if(i+2>b.length)return {complete:false};n=b.readUInt16LE(i);i+=2;}
  else if(n===78){if(i+4>b.length)return {complete:false};n=b.readUInt32LE(i);i+=4;}
  else if(n>75)return {complete:false};
  if(i+n>b.length)return {complete:false};parts.push(b.subarray(i,i+n));i+=n;
 }return {complete:true,payload:Buffer.concat(parts)};
}
for(const hex of ['6a024142','6a4c024142','6a4d02004142','6a4e020000004142'])assert.equal(pushes(hex).payload.toString(),'AB');
assert.equal(pushes('6a0341').complete,false);assert.equal(pushes('6a51').complete,false);
const claims=['for ying yang thank you!','it myself 140 investment'];
const scopes=[{label:'puzzle address',address:'1GSMG1JC9wtdSwfwApgj2xcmJPAwx7prBe',stats:'puzzle-address-stats-2026-11-29.json',files:Array.from({length:6},(_,i)=>i?`puzzle-address-txs-page${i+1}-2026-11-29.json`:'puzzle-address-txs-2026-11-29.json')},
 {label:'address called donation address by issue #78; ownership not established here',address:'1JK27jtvE1wS4VG9k7Zpo8wBufMbYwy3r8',stats:'donation-address-stats-2026-11-29.json',files:['donation-address-txs-page1-2026-11-29.json']}];
const results=scopes.map(scope=>{
 const pages=scope.files.map(f=>JSON.parse(fs.readFileSync(path.join(root,f)))),txs=pages.flat(),stats=JSON.parse(fs.readFileSync(path.join(root,scope.stats)));
 assert.equal(new Set(txs.map(t=>t.txid)).size,stats.chain_stats.tx_count);
 let opReturns=0,parsed=0,strictUtf8=0;const matches=[];
 for(const tx of txs)for(const [output,v] of tx.vout.entries()){
  if(!v.scriptpubkey.startsWith('6a'))continue;opReturns++;
  const decoded=pushes(v.scriptpubkey);if(!decoded.complete)continue;parsed++;
  let text;try{text=new TextDecoder('utf-8',{fatal:true}).decode(decoded.payload);strictUtf8++;}catch{continue;}
  const normalized=text.toLowerCase().replace(/\s+/g,' ').trim();
  for(const claim of claims)if(normalized===claim){
   matches.push({claim,txid:tx.txid,outputIndex:output,scriptSha256:digest(Buffer.from(v.scriptpubkey,'hex')),payloadBytes:decoded.payload.length,payloadSha256:digest(decoded.payload),blockHeightReported:tx.status.block_height,blockTimeUtcReported:new Date(tx.status.block_time*1000).toISOString(),hasInputSpendingQuotedAddress:tx.vin.some(v=>v.prevout?.scriptpubkey_address===scope.address),paysQuotedAddress:tx.vout.some(v=>v.scriptpubkey_address===scope.address)});
  }
 }
 return {label:scope.label,address:scope.address,transactions:txs.length,explorerReportedConfirmedTransactions:stats.chain_stats.tx_count,completeSnapshotByCount:true,opReturnOutputs:opReturns,fullyParsedPushOnlyScripts:parsed,strictUtf8Payloads:strictUtf8,matches,
  snapshots:scope.files.map((file,i)=>({file,url:`https://blockstream.info/api/address/${scope.address}/txs/chain`+(i?'/'+pages[i-1].at(-1).txid:''),sha256:digest(fs.readFileSync(path.join(root,file)))})),statsUrl:`https://blockstream.info/api/address/${scope.address}`,statsSha256:digest(fs.readFileSync(path.join(root,scope.stats)))};
});
assert.equal(results[0].matches.length,0);assert.equal(results[1].matches.length,2);
assert.ok(results[1].matches.every(m=>!m.hasInputSpendingQuotedAddress&&m.paysQuotedAddress));
assert.deepEqual(results[1].matches.map(m=>m.claim).sort(),[...claims].sort());
console.log(JSON.stringify({id:'S30-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sourcesRetrieved:'2026-11-29',issueUrl:'https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/78',scope:'All confirmed transactions in the two finite explorer snapshots; no mempool, unrelated-address traversal or new history polling',
 method:'Decode OP_RETURN push data including direct pushes and PUSHDATA1/2/4, strict UTF8, then case-fold and whitespace-normalize for exact full-payload equality. Preserve unrelated messages privately; no arbitrary substring used as proof.',
 results,
 finding:'Both literal messages are present in incoming transactions paying the address called donation address by the issue. Neither matched transaction spends that address. They do not occur in the cached puzzle-address history. Their presence does not authenticate creator authorship or prescribe XOR, nonce bias, 140 hashes, or byte offset 140.',
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: public message provenance audit; no transactions constructed or broadcast'},
 limitations:'Snapshot completeness is against one explorer count; no local full-node or Merkle-inclusion check. A transaction paying an address need not be authored by its owner, and common ownership of sending/receiving keys is not determined. Exact-match absence does not exclude paraphrases, other encodings or other addresses. No solution confirmed.'
},null,2));
