const test=require('node:test');
const assert=require('node:assert/strict');
const {decodeWif,addressForSecret,inspectPlaintext}=require('./key-material.cjs');
// Bitcoin Core src/test/key_tests.cpp, blob ba37ce0f687ba2b34e579326df41e6f25eaf562a.
// These are public software test vectors, not any puzzle-derived secret.
const vectors=[
 ['5HxWvvfubhXpYYpS3tJkw6fq9jE9j18THftkZjHHfmFiWtmAbrj','1QFqqMUD55ZV3PJEJZtaKCsQmjLT6JkjvJ',false],
 ['5KC4ejrDjv152FGwP386VD1i2NYc5KkfSMyv1nGy1VGDxGHqVY3','1F5y5E5FMc5YzdJtB9hLaUe43GDxEKXENJ',false],
 ['Kwr371tjA9u2rFSMZjTNun2PXXP3WPZu2afRHTcta6KxEUdm1vEw','1NoJrossxPBKfCHuJXT4HadJrXRE9Fxiqs',true],
 ['L3Hq7a8FEQwJkW1M2GNKDW28546Vp5miewcCzSqUD9kCAXrJdS3g','1CRj2HyM1CXWzHAXLQtiGLyggNT9WQqsDs',true]
];
test('Four independent Bitcoin Core WIF/address vectors match',()=>{
 for(const [wif,address,compressed] of vectors){const key=decodeWif(wif);assert.equal(key.compressed,compressed);assert.equal(addressForSecret(key.secret,key.compressed),address);}
});
test('Corrupted WIF checksums and zero/out-of-range scalars fail',()=>{
 const wif=vectors[0][0];assert.throws(()=>decodeWif(wif.slice(0,-1)+'k'));
 assert.throws(()=>addressForSecret(Buffer.alloc(32),true));
 assert.throws(()=>addressForSecret(Buffer.alloc(32,255),false));
 assert.throws(()=>decodeWif('0'.repeat(51)));
});
test('Recognizes WIF, exact hex and raw forms; distinguishes actual target match',()=>{
 const [wif,address]=vectors[0],{secret}=decodeWif(wif);
 assert.equal(inspectPlaintext(Buffer.from('key: '+wif),address).puzzleMatches,1);
 assert.equal(inspectPlaintext(Buffer.from(secret.toString('hex')),address).puzzleMatches,1);
 assert.equal(inspectPlaintext(secret,address).puzzleMatches,1);
 assert.equal(inspectPlaintext(Buffer.from(wif)).puzzleMatches,0);
 assert.equal(inspectPlaintext(Buffer.from('ordinary readable text')).structuredKeyCandidates,0);
});
