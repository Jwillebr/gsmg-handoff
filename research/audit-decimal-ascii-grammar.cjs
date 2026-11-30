// S35: distinguish a decimal integer codec from concatenated per-character decimal ASCII.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
function parsePrintable(decimal){
 assert.match(decimal,/^[0-9]+$/);
 const ways=Array(decimal.length+1).fill(0n);ways[0]=1n;
 for(let i=0;i<decimal.length;i++)if(ways[i]>0n)for(const width of [2,3]){
  if(i+width>decimal.length||decimal[i]==='0')continue;
  const value=Number(decimal.slice(i,i+width));
  if(value>=32&&value<=126)ways[i+width]+=ways[i];
 }
 return {completeParses:ways.at(-1).toString(),furthestReachableDigitOffset:ways.findLastIndex(n=>n>0n),reachableEndpoints:ways.filter(n=>n>0n).length};
}
assert.equal(parsePrintable('6566').completeParses,'1'); // A B
assert.equal(parsePrintable('100101').completeParses,'1'); // d e
assert.equal(parsePrintable('32126').completeParses,'1'); // space tilde
assert.equal(parsePrintable('656').completeParses,'0'); // truncated final character
assert.equal(parsePrintable('065').completeParses,'0'); // zero padding outside this model
const integerBytes=d=>{let hex=BigInt(d).toString(16);if(hex.length%2)hex='0'+hex;return Buffer.from(hex,'hex');};
const known=[['174161018595377387932283725836301293648834223172419022725145445','lastwordsbeforearchichoice'],['36026487402470099740341006948','thispassword']];
for(const [d,text] of known)assert.equal(integerBytes(d).toString('ascii'),text);
const source=fs.readFileSync(path.resolve(__dirname,'..','.gsmg-private','sources','salphaseion-2026-11-27.html'));
assert.equal(digest(source),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const runs=extract(source.toString('utf8'));
const results=['dbbi','faed'].map(name=>{
 const text=runs[name],decimal=[...text].map(c=>c.charCodeAt(0)-96).join('');
 const result=parsePrintable(decimal);assert.equal(result.completeParses,'0');
 return {name,symbols:text.length,sourceRunSha256:digest(text),decimalSha256:digest(decimal),...result};
});
console.log(JSON.stringify({id:'S35-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{url:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',retrieved:'2026-11-27',htmlSha256:digest(source)},
 hypothesis:'The unexplained a-i runs could be individual printable ASCII character values concatenated in decimal, rather than one large decimal integer. Test that exact numeric encoding before treating decimal/ASCII probes as interchangeable.',
 model:'Map a-i to 1..9 and consume the full original run as unpadded canonical decimal codes 32..126, each two or three digits. No separators, leading zeroes, deleted markers, offsets or byte shifts.',
 method:'Dynamic programming counts all complete tokenizations. Canonical printable decimal ASCII codes also have disjoint leading-digit ranges (three-digit codes start with 1; two-digit codes with 3..9), so no alternative boundary choice repairs a failed prefix.',
 controls:{perCharacterPrintablePositiveFixtures:3,truncatedAndLeadingZeroNegativeFixtures:2,knownPageWholeIntegerCluesReproduced:2},results,
 conclusion:'Neither raw run has a complete printable decimal-ASCII parse. This also excludes ASCII-only Base64/WIF text directly encoded by that exact scheme, without a dictionary/password search.',
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: direct encoding grammar test; all target envelopes unchanged'},
 limitations:'Does not exclude control-byte encodings, zero padding, offsets, non-ASCII Unicode, a prior cipher, prime-token transformations or the demonstrated whole-integer codec. No such repairs were searched. No randomness claim or confirmed solution.'
},null,2));
