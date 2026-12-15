// S139: resolve S138's historical row-1616 provenance against the official Git history.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/genesis-revision-provenance-S139.json',generator=digest(fs.readFileSync(__filename));
const cachePath='.gsmg-private/sources/bitcoin-svn133-S139.json',cacheRaw=fs.readFileSync(cachePath),cache=JSON.parse(cacheRaw);
const previousRaw=fs.readFileSync('research/genesis-source-literal-S138.json'),previous=JSON.parse(previousRaw);
const commit=JSON.parse(cache.commitResponse),tree=JSON.parse(cache.treeResponse);
assert.equal(commit.sha,'85de7d7c0cbb1e9aa311606644b697674c84f6f9');
assert.match(commit.commit.message,/git-svn-id: https:\/\/bitcoin\.svn\.sourceforge\.net\/svnroot\/bitcoin\/trunk@133 /);
assert.equal(commit.commit.tree.sha,tree.sha);assert.equal(tree.truncated,false);
const blob=tree.tree.find(x=>x.path==='main.cpp');assert.equal(blob.type,'blob');assert.equal(blob.sha,'6fe0c0e9ed874c4b87610b9608e0071c96fe24f7');
const bytes=Buffer.from(cache.content),gitBlobSha1=crypto.createHash('sha1').update(Buffer.from(`blob ${bytes.length}\0`)).update(bytes).digest('hex');
assert.equal(bytes.length,blob.size);assert.equal(gitBlobSha1,blob.sha);
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.inputs.sourceCacheSha256,digest(cacheRaw));assert.equal(old.inputs.priorArtifactSha256,digest(previousRaw));console.log('S139 complete; repeat skipped.');process.exit(0);}
const lines=cache.content.split(/\r?\n/),line=lines[1615];
const match=line.match(/^\s*\/\/ txNew\.vin\[0\]\.scriptSig\s*= 486604799 4 (0x[0-9A-Fa-f]+)\s*$/);assert.ok(match);
const literal=match[1];assert.equal(digest(literal),previous.results.literalAsciiSha256);
const timestamp=lines[1629].match(/pszTimestamp = "([^"]+)"/);assert.ok(timestamp);
assert.equal(digest(timestamp[1]),previous.results.reversedSha256);
assert.ok(timestamp[1].includes('Chancellor'));assert.ok(!timestamp[1].includes('CHancellor'));
const py=spawnSync('py',['-c',String.raw`import sys,json,hashlib,re
c=json.load(open(sys.argv[1])); b=c['content'].encode(); h=hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()
matches=[(i+1,re.search(r'486604799 4 (0x[0-9A-Fa-f]+)',s).group(1)) for i,s in enumerate(c['content'].splitlines()) if re.search(r'486604799 4 (0x[0-9A-Fa-f]+)',s)]
assert len(matches)==1
i,t=matches[0]
print(json.dumps({'gitBlobSha1':h,'literalLine':i,'literalAsciiSha256':hashlib.sha256(t.encode()).hexdigest()}))`,cachePath],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{gitBlobSha1,literalLine:1616,literalAsciiSha256:digest(literal)});
const report={id:'S139-2026-12-15',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{repository:'bitcoin/bitcoin',commit:commit.sha,commitUrl:`https://github.com/bitcoin/bitcoin/commit/${commit.sha}`,sourceUrl:`https://github.com/bitcoin/bitcoin/blob/${commit.sha}/main.cpp#L1616`,retrievedDateUtc:cache.retrievedDateUtc,gitSvnRevision:133,commitDate:commit.commit.author.date,gitTreeSha:tree.sha,gitBlobSha1,fileBytes:bytes.length,fileSha256:digest(bytes)},
 inputs:{sourceCacheSha256:digest(cacheRaw),priorArtifactSha256:digest(previousRaw),primaryCluePageSha256:previous.source.primaryCluePageSha256},
 results:{literalLineOneBased:1616,timestampLineOneBased:1630,exactNotebookLiteralMatches:true,literalAsciiSha256:digest(literal),timestampMatchesPreviouslyDecodedBytes:true,timestampSha256:digest(timestamp[1]),spelling:'Chancellor',treeBlobBindingVerified:true,independentPythonBlobAndLineMatch:true},
 method:'Read official repository commit metadata linking SVN trunk@133 to its Git commit; follow its complete root tree to main.cpp; recompute Git blob SHA-1 from exact file bytes. Compare the literal after 4 at one-based line 1616 with S138 hash, and source timestamp at line 1630 with the cached decoded-byte hash. Do not rerun conversions or AES.',
 retrievalNotes:'Direct historical SourceForge raw request returned HTTP 403. Official Git history supplies the explicit SVN revision mapping and exact line, rather than substituting an arbitrary modern version. Earlier v0.1.5 also contained the literal at a different line and was not used to satisfy the row clue.',
 counts:{primaryRevisionModels:1,exactLiteralComparisons:1,independentBlobChecks:2,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Closes historical source-line provenance of this upstream operand, not the unsolved final-stage consumer or interpretation of 3x23 geometry. Repository/API metadata is not a signed creator attestation; no new clue is inferred from commit date/message or surrounding unrelated code. Community search negatives remain unverified.',
 next:'The row-1616 literal provenance is resolved. Preserve exact literal casing and byte orientation; require a justified final-stage consumer before any Genesis rectangle/prime/hash batch.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
