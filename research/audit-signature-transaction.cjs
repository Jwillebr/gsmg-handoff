// S29: locate posted signatures in a bounded history snapshot and reconstruct their legacy sighashes.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private','sources');
const address='1GSMG1JC9wtdSwfwApgj2xcmJPAwx7prBe',api='https://blockstream.info/api';
const files=Array.from({length:6},(_,i)=>i===0?'puzzle-address-txs-2026-11-29.json':`puzzle-address-txs-page${i+1}-2026-11-29.json`);
const pages=files.map(f=>JSON.parse(fs.readFileSync(path.join(root,f))));
assert.deepEqual(pages.map(p=>p.length),[25,25,25,25,25,10]);
const transactions=pages.flat(),stats=JSON.parse(fs.readFileSync(path.join(root,'puzzle-address-stats-2026-11-29.json')));
assert.equal(new Set(transactions.map(t=>t.txid)).size,135);assert.equal(stats.chain_stats.tx_count,135);
const issue=JSON.parse(fs.readFileSync(path.join(root,'github-issue-78-2026-11-29.json')));
const tuples=[...issue.body.matchAll(/Indeks (\d+):\s*R\s*=\s*([0-9a-f]+)\s*S\s*=\s*([0-9a-f]+)\s*Z\s*=\s*([0-9a-f]+)/gi)];assert.equal(tuples.length,2);
const s28=JSON.parse(fs.readFileSync(path.join(__dirname,'issue78-signatures-S28.json'),'utf8').replace(/^\uFEFF/,''));
assert.equal(digest(issue.body),s28.source.issueBodySha256);
const pub=Buffer.from(issue.body.match(/PublicKey Target:\s*([0-9a-f]+)/i)[1],'hex');
const hash160=crypto.createHash('ripemd160').update(Buffer.from(digest(pub),'hex')).digest('hex'),script='76a914'+hash160+'88ac';
const sha=b=>crypto.createHash('sha256').update(b).digest(),double=b=>sha(sha(b));
const u32=n=>{assert.ok(Number.isInteger(n)&&n>=0&&n<=0xffffffff);const b=Buffer.alloc(4);b.writeUInt32LE(n);return b;};
const shortCount=n=>{assert.ok(n>=0&&n<253,'This bounded serializer only accepts one-byte CompactSize fields');return Buffer.from([n]);};
const vector=b=>Buffer.concat([shortCount(b.length),b]);
function serialize(tx,signingIndex=null){
 const version=Buffer.alloc(4);version.writeInt32LE(tx.version);
 const inputs=tx.vin.map((v,i)=>{
  assert.ok(!v.witness?.length,'Expected this historical transaction to have no witness');
  const code=Buffer.from(signingIndex===null?v.scriptsig:i===signingIndex?v.prevout.scriptpubkey:'','hex');
  return Buffer.concat([Buffer.from(v.txid,'hex').reverse(),u32(v.vout),vector(code),u32(v.sequence)]);
 });
 const outputs=tx.vout.map(v=>{assert.ok(Number.isSafeInteger(v.value));const value=Buffer.alloc(8);value.writeBigUInt64LE(BigInt(v.value));return Buffer.concat([value,vector(Buffer.from(v.scriptpubkey,'hex'))]);});
 return Buffer.concat([version,shortCount(inputs.length),...inputs,shortCount(outputs.length),...outputs,u32(tx.locktime)]);
}
function pushes(hex){const b=Buffer.from(hex,'hex'),parts=[];let i=0;while(i<b.length){const n=b[i++];assert.ok(n>0&&n<=75);assert.ok(i+n<=b.length);parts.push(b.subarray(i,i+n));i+=n;}return parts;}
const matches=[];
for(const tx of transactions)for(const [index,v] of tx.vin.entries()){
 if(v.prevout?.scriptpubkey_address!==address)continue;
 assert.equal(v.prevout.scriptpubkey,script);
 const p=pushes(v.scriptsig);assert.equal(p.length,2);assert.ok(p[1].equals(pub));
 const der=p[0].subarray(0,-1),sighashType=p[0][p[0].length-1];
 const record=s28.results.find(r=>r.canonicalDerSha256===digest(der));if(!record)continue;
 assert.equal(sighashType,1);const posted=tuples.find(t=>Number(t[1])===record.index);assert.ok(posted);
 const raw=serialize(tx),rawFromApi=Buffer.from(fs.readFileSync(path.join(root,'issue78-signature-transaction.hex'),'utf8').trim(),'hex');
 assert.ok(raw.equals(rawFromApi));assert.equal(Buffer.from(double(raw)).reverse().toString('hex'),tx.txid);
 const preimage=Buffer.concat([serialize(tx,index),u32(sighashType)]),z=double(preimage);
 assert.equal(z.toString('hex'),posted[4]);
 matches.push({issueIndex:record.index,txid:tx.txid,inputIndex:index,confirmedHeightReported:tx.status.block_height,blockHashReported:tx.status.block_hash,blockTimeUtcReported:new Date(tx.status.block_time*1000).toISOString(),sighashType:'SIGHASH_ALL (1)',signatureDerSha256:digest(der),preimageBytes:preimage.length,preimageSha256:digest(preimage),postedZMatchesRecomputedDoubleSha256:true,serializedTransactionMatchesRawApiBytes:true,recomputedTxidMatches:true});
}
assert.equal(matches.length,2);assert.equal(new Set(matches.map(m=>m.txid)).size,1);
console.log(JSON.stringify({id:'S29-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{addressHistoryUrl:`${api}/address/${address}/txs/chain`,addressStatsUrl:`${api}/address/${address}`,rawTransactionUrl:`${api}/tx/${matches[0].txid}/hex`,retrieved:'2026-11-29',pageSnapshots:files.map((f,i)=>({file:f,url:`${api}/address/${address}/txs/chain`+(i?'/'+pages[i-1].at(-1).txid:''),transactions:pages[i].length,sha256:digest(fs.readFileSync(path.join(root,f)))})),statsSha256:digest(fs.readFileSync(path.join(root,'puzzle-address-stats-2026-11-29.json'))),issueBodySha256:digest(issue.body)},
 boundedScope:{confirmedHistoryPages:6,uniqueTransactions:135,explorerReportedConfirmedCount:stats.chain_stats.tx_count,historySnapshotCompleteByCount:true,mempoolExamined:false},
 method:'Match canonical DER and exact public key in P2PKH scriptSig pushes. Serialize historical transaction from JSON and match raw API bytes and txid. Rebuild legacy SIGHASH_ALL with blank other scripts, current previous-output script, and uint32 sighash suffix; double SHA256 must equal posted Z.',
 matches,
 references:[{url:'https://raw.githubusercontent.com/Blockstream/esplora/master/API.md',inspected:'2026-11-29',role:'API pagination and raw transaction semantics'},{url:'https://developer.bitcoin.org/devguide/transactions.html#signature-hash-types',inspected:'2026-11-29',role:'Legacy transaction/signature hash concepts'}],
 cryptography:{newPasswords:0,AESDecryptions:0,nonceOrPrivateKeySearches:0,KDF:'Not applicable: public transaction provenance and digest reconstruction'},
 limitations:'Uses one explorer for chain history and raw transaction retrieval. Local hashing binds the exact transaction data to the reported txid, but no local full-node, header-chain or Merkle-inclusion verification was performed. Provenance does not establish nonce bias, an offset operation or private-key recovery. No solution confirmed.'
},null,2));
