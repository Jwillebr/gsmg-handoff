// S141: bind the verified upstream password fixture to the canonical Genesis literal.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/upstream-genesis-binding-S141.json',generator=digest(fs.readFileSync(__filename));
const archiveRaw=fs.readFileSync('.gsmg-private/sources/historical-recipe-S141.json'),archive=JSON.parse(archiveRaw);
const gateRaw=fs.readFileSync('research/upstream-x2sh-S16.json'),gate=JSON.parse(gateRaw);
const provenanceRaw=fs.readFileSync('research/genesis-revision-provenance-S139.json'),provenance=JSON.parse(provenanceRaw);
const communityRaw=fs.readFileSync('research/community-genesis-fixture-S140.json'),community=JSON.parse(communityRaw);
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.source.contentSha256LF,digest(archive.content));assert.equal(old.inputs.gateArtifactSha256,digest(gateRaw));assert.equal(old.inputs.provenanceArtifactSha256,digest(provenanceRaw));assert.equal(old.inputs.communityArtifactSha256,digest(communityRaw));console.log('S141 complete; repeat skipped.');process.exit(0);}
const lf=archive.content.replace(/\r\n/g,'\n'),crlf=lf.replace(/\n/g,'\r\n');
assert.equal(digest(crlf),gate.sources.historicalArchiveSha256);
const fixture=lf.match(/SHA256\((causalitySafenetLunaHSM[^\r\n]+)\) = ([a-f0-9]{64})/);assert.ok(fixture);
assert.equal(digest(fixture[1]),fixture[2]);assert.equal(digest(fixture[2]),gate.gates[1].passwordHexSha256);
const literal=fixture[1].match(/0x([0-9A-Fa-f]{138})(?=B5KR\/)/);assert.ok(literal);
assert.equal(digest(literal[0]),provenance.results.literalAsciiSha256);
assert.notEqual(digest(literal[1]),community.results.communityHexAsciiSha256);
const py=spawnSync('py',['-c',String.raw`import sys,json,re,hashlib
a=json.load(open(sys.argv[1],encoding='utf-8')); c=a['content'].replace('\r\n','\n'); m=re.search(r'SHA256\((causalitySafenetLunaHSM[^\r\n]+)\) = ([a-f0-9]{64})',c)
s=lambda t:hashlib.sha256(t.encode()).hexdigest()
assert s(m[1])==m[2]
h=re.search(r'0x[0-9a-fA-F]{138}(?=B5KR/)',m[1]).group()
print(json.dumps({'archiveCrlfSha256':s(c.replace('\n','\r\n')),'gatePasswordFingerprint':s(m[2]),'literalAsciiSha256':s(h)}))`,'.gsmg-private/sources/historical-recipe-S141.json'],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{archiveCrlfSha256:digest(crlf),gatePasswordFingerprint:gate.gates[1].passwordHexSha256,literalAsciiSha256:digest(literal[0])});
const report={id:'S141-2026-12-15',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{url:archive.url,retrievedDateUtc:archive.retrievedDateUtc,contentSha256LF:digest(lf),contentSha256CRLF:digest(crlf),lfBytes:Buffer.byteLength(lf),crlfBytes:Buffer.byteLength(crlf),lineEndingsExplainPriorArchiveHash:true},
 inputs:{gateArtifactSha256:digest(gateRaw),provenanceArtifactSha256:digest(provenanceRaw),communityArtifactSha256:digest(communityRaw),upstreamEnvelopeSha256:gate.gates[1].envelopeSha256,cachedPlaintextSha256:gate.gates[1].plaintextSha256},
 results:{publishedRecipeDigestMatches:true,recipeHashAsciiFingerprintMatchesS16AcceptedPassword:true,genesisLiteralMatchesOfficialRevisionIncludingHexCase:true,genesisLiteralAsciiSha256:digest(literal[0]),communityTypoIsDifferentOperand:true,independentPythonMatches:true,cachedS16OpenSslPlaintextAgreement:gate.gates[1].opensslByteMatch},
 method:'Retrieve the same immutable README revision used in S16. Resolve LF/CRLF representation against its archived file hash, verify its published recipe SHA-256, bind the ASCII digest to S16 accepted-password fingerprint, and isolate its exact 69-byte hex operand for comparison with S139. Read cached S16/OpenSSL evidence; do not repeat AES or reconstruct community synthesis candidates.',
 counts:{knownRecipeFixtures:1,genesisOperandComparisons:1,newCandidatePasswords:0,aesDecryptions:0},
 kdf:'No new KDF/decryption. Cached S16 control used SHA256(recipe) ASCII as password to EVP_BytesToKey-SHA256/AES256CBC and matched OpenSSL.',
 limitations:'This validates the canonical source operand in the already solved upstream gate and distinguishes S140 typo from that known-answer fixture. It does not imply that the seven-part recipe, Genesis bytes, or its casing convention transfers to unsolved ciphertexts. Cached decryption evidence is reused, not newly reproduced; no corrected community password batch is run.',
 next:'Treat canonical Genesis casing as verified upstream data, with the fixture chain complete. Seek a separately supported final-stage consumer rather than repeating source verification or transferring the known recipe as a new password family.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
