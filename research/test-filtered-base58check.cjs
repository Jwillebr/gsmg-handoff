// S155: one complete-object Base58Check/WIF consumer, no splitting or key search.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/filtered-base58check-S155.json',generator=digest(fs.readFileSync(__filename));
const input='.gsmg-private/bifid-io-S116/filtered.txt',bytes=fs.readFileSync(input),text=bytes.toString('ascii');
assert.equal(digest(bytes),'1740b55ba5d224e86f61054bacd7caf90a8cf2c4418535c67d092903c4509f35');assert.equal(text.length,256);
const priorRaw=fs.readFileSync('research/bifid-io-filter-S116.json'),prior=JSON.parse(priorRaw),consumerRaw=fs.readFileSync('research/literal-endpoint-seed-S150.json'),consumer=JSON.parse(consumerRaw);
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.inputs.filterArtifactSha256,digest(priorRaw));assert.equal(old.inputs.consumerArtifactSha256,digest(consumerRaw));console.log('S155 complete; repeat skipped.');process.exit(0);}
const alphabet='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz',sha=b=>crypto.createHash('sha256').update(b).digest();
function decode(s){let n=0n;for(const c of s){const v=alphabet.indexOf(c);assert.ok(v>=0);n=n*58n+BigInt(v);}let hex=n.toString(16);if(hex.length%2)hex='0'+hex;return Buffer.concat([Buffer.alloc((s.match(/^1*/)||[''])[0].length),n===0n?Buffer.alloc(0):Buffer.from(hex,'hex')]);}
function encode(b){let n=b.length?BigInt('0x'+b.toString('hex')):0n,s='';while(n){s=alphabet[Number(n%58n)]+s;n/=58n;}let zeros=0;while(zeros<b.length&&b[zeros]===0)zeros++;return '1'.repeat(zeros)+s;}
const validChecksum=b=>b.length>=4&&b.subarray(-4).equals(sha(sha(b.subarray(0,-4))).subarray(0,4));
assert.ok(decode('111').equals(Buffer.alloc(3)));assert.equal(encode(Buffer.from([0,0,1])),'112');
// One already published Bitcoin Core WIF fixture checks a real framing/checksum.
const fixture='5HxWvvfubhXpYYpS3tJkw6fq9jE9j18THftkZjHHfmFiWtmAbrj',control=decode(fixture);
assert.equal(control.length,37);assert.equal(control[0],0x80);assert.ok(validChecksum(control));assert.equal(encode(control),fixture);
const badControl=Buffer.from(control);badControl[badControl.length-1]^=1;assert.equal(validChecksum(badControl),false);
const decoded=decode(text);assert.equal(encode(decoded),text);
const bitLength=BigInt('0x'+decoded.toString('hex')).toString(2).length;
const checksumValid=validChecksum(decoded),wifByteLength=[37,38].includes(decoded.length);
const python=String.raw`import sys,hashlib,json
s=open(sys.argv[1],encoding='ascii').read();a='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
# Positional-power summation, rather than the Node rolling accumulator.
n=sum(a.index(c)*58**i for i,c in enumerate(s[::-1]));b=b'\0'*(len(s)-len(s.lstrip('1')))+n.to_bytes((n.bit_length()+7)//8,'big')
sha=lambda x:hashlib.sha256(x).digest()
print(json.dumps({'symbols':len(s),'decodedBytes':len(b),'integerBits':n.bit_length(),'checksumValid':b[-4:]==sha(sha(b[:-4]))[:4],'wifByteLength':len(b) in [37,38]}))`;
const py=spawnSync('py',['-c',python,input],{encoding:'utf8'});assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{symbols:256,decodedBytes:decoded.length,integerBits:bitLength,checksumValid,wifByteLength});
const report={id:'S155-2026-12-18',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 inputs:{filteredObjectSha256:digest(bytes),filterArtifactSha256:digest(priorRaw),consumerArtifactSha256:digest(consumerRaw)},
 sources:{filterClaimUrl:prior.source.url,filterClaimRetrieved:prior.source.retrievedDate,originalPageRetrieved:'2026-11-27',ordinaryKeyReply:consumer.sources.keyFormatRecord,publicFixture:'Bitcoin Core WIF/address fixture already pinned in research/key-material.test.cjs'},
 hypothesis:'The entire source-defined I/O-filtered 256-character carrier is a Base58Check-serialized ordinary Bitcoin private key (mainnet WIF).',
 method:'Decode the unchanged complete string in Bitcoin Base58, preserve leading-zero semantics, round-trip exactly, then test the double-SHA256 four-byte checksum and whole-object WIF size. Independent Python positional-power conversion verifies numeric width and checksum. No split, character deletion, endianness change or scalar-window scan.',
 results:{symbols:256,decodedBytes:decoded.length,integerBits:bitLength,exactBase58Roundtrip:true,base58CheckChecksumValid:checksumValid,wholeWifByteLength:wifByteLength,wholeObjectCanBeMainnetWif:checksumValid&&wifByteLength&&decoded[0]===0x80,independentPythonMatches:true},
 controls:{leadingZeroExamples:2,knownWifChecksumAndFramingPass:true,oneBitChecksumCorruptionRejected:true},
 rationale:'The exact deletion leaves Base58-compatible uppercase characters; the BTCSEED waypoint and explicit ordinary-key reply supply a concrete serialization consumer to test. Alphabet membership alone is forced by I/O deletion and is not independent evidence. This consumer is distinct from S154 raw coordinate bits and does not repair those rejected lanes.',
 counts:{completeObjectModels:1,newScalarCandidates:0,addressDerivations:0,aesDecryptions:0},kdf:null,
 limitations:'A negative result excludes this complete-object Base58Check/WIF model only. It does not invalidate the filtered object or rule out another independently justified encoding/consumer, binary contents, concatenation or steganography. No decoded byte stream, digest, key candidate, address or subfield is published or inspected as secret material.',
 next:checksumValid?'Keep decoded content private; checksum structure merits review but is not a solved key.':'Do not repeat this complete-object decoding or rescue it by slicing/checksum removal/other alphabets. Require independent evidence for a different serialization consumer.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
