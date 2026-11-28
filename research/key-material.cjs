// Offline Bitcoin key validation. Never outputs candidate secrets or sends transactions.
const crypto=require('node:crypto');
const BASE58='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const ORDER=BigInt('0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141');
const PUZZLE_ADDRESS='1GSMG1JC9wtdSwfwApgj2xcmJPAwx7prBe';
const sha=b=>crypto.createHash('sha256').update(b).digest();
const checksum=b=>sha(sha(b)).subarray(0,4);
function encode58(bytes){
  let n=BigInt('0x'+bytes.toString('hex')),result='';
  while(n){result=BASE58[Number(n%58n)]+result;n/=58n;}
  let zeros=0;while(zeros<bytes.length&&bytes[zeros]===0)zeros++;
  return '1'.repeat(zeros)+result;
}
function decode58(text){
  let n=0n;
  for(const c of text){const value=BASE58.indexOf(c);if(value<0)throw new Error('Invalid Base58');n=n*58n+BigInt(value);}
  let hex=n.toString(16);if(hex.length%2)hex='0'+hex;
  const body=n===0n?Buffer.alloc(0):Buffer.from(hex,'hex');
  const zeros=text.match(/^1*/)[0].length;
  return Buffer.concat([Buffer.alloc(zeros),body]);
}
function validSecret(secret){
  if(secret.length!==32)return false;
  const n=BigInt('0x'+secret.toString('hex'));return n>0n&&n<ORDER;
}
function decodeWif(text){
  if(text.length!==51&&text.length!==52)throw new Error('Invalid WIF length');
  const bytes=decode58(text);
  if(bytes.length!==37&&bytes.length!==38)throw new Error('Invalid WIF size');
  const payload=bytes.subarray(0,-4);
  if(!crypto.timingSafeEqual(bytes.subarray(-4),checksum(payload)))throw new Error('Invalid WIF checksum');
  if(payload[0]!==0x80)throw new Error('Expected mainnet WIF');
  const compressed=payload.length===34;
  if(compressed&&payload[33]!==1)throw new Error('Invalid compression marker');
  const secret=payload.subarray(1,33);
  if(!validSecret(secret))throw new Error('Invalid scalar');
  return {secret,compressed};
}
function addressForSecret(secret,compressed){
  if(!validSecret(secret))throw new Error('Invalid scalar');
  const ec=crypto.createECDH('secp256k1');ec.setPrivateKey(secret);
  const pub=ec.getPublicKey(null,compressed?'compressed':'uncompressed');
  const hash=crypto.createHash('ripemd160').update(sha(pub)).digest();
  const payload=Buffer.concat([Buffer.from([0]),hash]);
  return encode58(Buffer.concat([payload,checksum(payload)]));
}
function inspectPlaintext(plain,target=PUZZLE_ADDRESS){
  const text=plain.toString('utf8'),seen=new Set();
  const result={syntacticWifTokens:0,validWifTokens:0,hexKeyTokens:0,rawKeyTokens:0,structuredKeyCandidates:0,puzzleMatches:0};
  function check(secret,options){
    if(!validSecret(secret))return;
    for(const compressed of options){
      const id=secret.toString('hex')+':'+compressed;
      if(seen.has(id))continue;seen.add(id);
      result.structuredKeyCandidates++;
      if(addressForSecret(secret,compressed)===target)result.puzzleMatches++;
    }
  }
  for(const match of text.matchAll(/\b[5KL][1-9A-HJ-NP-Za-km-z]{50,51}\b/g)){
    result.syntacticWifTokens++;
    try{const {secret,compressed}=decodeWif(match[0]);result.validWifTokens++;check(secret,[compressed]);}catch{}
  }
  for(const match of text.matchAll(/(?<![0-9A-Fa-f])[0-9A-Fa-f]{64}(?![0-9A-Fa-f])/g)){
    const secret=Buffer.from(match[0],'hex');
    if(validSecret(secret)){result.hexKeyTokens++;check(secret,[false,true]);}
  }
  if(plain.length===32&&validSecret(plain)){result.rawKeyTokens++;check(plain,[false,true]);}
  return result;
}
module.exports={decodeWif,addressForSecret,inspectPlaintext,PUZZLE_ADDRESS};
