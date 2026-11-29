// S16: authenticate the upstream plaintext and distinguish its orphan block from a solved gate.
const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {digest,parseEnvelope,decrypt}=require('./tester.cjs');
const html=fs.readFileSync(process.argv[2]),archive=fs.readFileSync(process.argv[3]),exportBytes=fs.readFileSync(process.argv[4]);
const fields=[...html.toString('utf8').matchAll(/<textarea\b[^>]*>([\s\S]*?)<\/textarea>/gi)].map(m=>m[1].replace(/\s/g,''));
if(fields.length!==2)throw new Error('Expected two upstream envelopes');
const envelopes=fields.map(s=>parseEnvelope(Buffer.from(s,'base64')));
const fixture=archive.toString('utf8').match(/SHA256\((causalitySafenetLunaHSM[^\r\n]+)\) = ([a-f0-9]{64})/);
if(!fixture||digest(fixture[1])!==fixture[2])throw new Error('Seven-part recipe fixture mismatch');
const passwords=[digest('causality'),fixture[2]],checks=[],plaintexts=[];
const openssl=process.env.OPENSSL_EXE||'C:\\Program Files\\Git\\usr\\bin\\openssl.exe';
for(let i=0;i<envelopes.length;i++){
 const plaintext=decrypt(envelopes[i],Buffer.from(passwords[i]),'sha256');
 if(!plaintext)throw new Error('Known upstream gate failed');
 const independent=spawnSync(openssl,['enc','-aes-256-cbc','-d','-md','sha256','-pass','env:GSMG_UPSTREAM_PASSWORD'],
  {input:envelopes[i].raw,env:{...process.env,GSMG_UPSTREAM_PASSWORD:passwords[i]}});
 if(independent.status!==0||!independent.stdout.equals(plaintext))throw new Error('Independent OpenSSL mismatch');
 plaintexts.push(plaintext);
 checks.push({index:i,envelopeSha256:envelopes[i].sha256,ciphertextBytes:envelopes[i].ciphertext.length,
  passwordHexSha256:digest(passwords[i]),plaintextBytes:plaintext.length,plaintextSha256:digest(plaintext),opensslByteMatch:true,
  knownPasswordMd5PaddingValid:decrypt(envelopes[i],Buffer.from(passwords[i]),'md5')!==null});
}
const first=plaintexts[0].toString('utf8'),second=plaintexts[1].toString('utf8');
const block=first.match(/^#\s*(X 2 S H 4 Y 0 Q B 15)\s*#\s*$/m);
if(!block)throw new Error('Expected source block missing');
const tokens=block[1].split(' '),defined=[...first.matchAll(/^([A-Z])\s*->/gm)].map(m=>m[1]).sort();
const unresolved=[...new Set(tokens.filter(t=>/^[A-Z]$/.test(t)&&!defined.includes(t)))];
const next=second.match(/U2FsdGVkX1\/u\/Exb78Flah[A-Za-z0-9+/=\r\n]+/);
if(!next)throw new Error('Next known-stage envelope missing');
const nextEnvelope=parseEnvelope(Buffer.from(next[0].replace(/\s/g,''),'base64'));
if(nextEnvelope.sha256!=='9d172dc017034564b40eb381fa61e31421f509a08430864c77ccf86cfc8fe784')throw new Error('Chain does not reach verified phase3.2');
const messages=JSON.parse(exportBytes).messages;
const flat=t=>typeof t==='string'?t:Array.isArray(t)?t.map(x=>typeof x==='string'?x:x.text||'').join(''):'';
const record=id=>{const m=messages.find(x=>x.id===id);if(!m)throw new Error('Context record missing');return {id,attributedToCreator:m.from_id==='user9815232',
 utcFromUnix:new Date(Number(m.date_unixtime)*1000).toISOString(),replyToMessageId:m.reply_to_message_id||null,textSha256:digest(flat(m.text))};};
const privateDir=path.resolve(__dirname,'..','.gsmg-private','upstream-S16');fs.mkdirSync(privateDir,{recursive:true});
plaintexts.forEach((p,i)=>fs.writeFileSync(path.join(privateDir,`stage-${i+2}.bin`),p));
console.log(JSON.stringify({id:'S16-2026-11-28',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{liveUrl:'https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself',htmlSha256:digest(html),historicalArchiveSha256:digest(archive),exportSha256:digest(exportBytes)},
 gates:checks,x2sh:{literalBlock:block[1],tokenCount:tokens.length,definedLetterRiddles:defined,lettersWithoutExplicitRiddles:unresolved},
 solvedGate:{publishedSevenPartRecipeSha256:fixture[2],opensNextStageWithoutAssigningXorY:true,nextPhase32EnvelopeSha256:nextEnvelope.sha256},
 context:[8566,8567,8568,8569].map(record),
 conclusions:'The block is present in authenticated live-stage plaintext. The established next-gate recipe does not require an X/Y assignment. Creator-attributed #8569 has no explicit reply link; mapping its three answers to three prior messages is an interpretation, not proof the orphan block is irrelevant or solved.',
 limitations:'No values for X/Y, H, Q, B or S are endorsed by this audit. Cipher reuse in later stages remains possible. No unresolved-target candidates, private-key solve, transaction or worker restart occurred.'
},null,2));
