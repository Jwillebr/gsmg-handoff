// S140: determine whether the documented CH/Ch discrepancy reached saved test inputs.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/community-genesis-fixture-S140.json',generator=digest(fs.readFileSync(__filename));
const scriptRaw=fs.readFileSync('.gsmg-private/sources/full-synthesis-script-S140.json'),script=JSON.parse(scriptRaw);
const reportRaw=fs.readFileSync('.gsmg-private/sources/full-synthesis-report-S140.json'),reportSource=JSON.parse(reportRaw),report=JSON.parse(reportSource.content);
const primaryRaw=fs.readFileSync('.gsmg-private/sources/bitcoin-svn133-S139.json'),primary=JSON.parse(primaryRaw);
const previousRaw=fs.readFileSync('research/genesis-revision-provenance-S139.json'),previous=JSON.parse(previousRaw);
assert.equal(digest(primaryRaw),previous.inputs.sourceCacheSha256);
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.sources.scriptContentSha256,digest(script.content));assert.equal(old.sources.reportContentSha256,digest(reportSource.content));console.log('S140 complete; repeat skipped.');process.exit(0);}
const assignment=script.content.match(/GENESIS_HEX\s*=\s*\(([\s\S]*?)\)/);assert.ok(assignment);
const hex=[...assignment[1].matchAll(/"([0-9A-F]+)"/g)].map(x=>x[1]).join('');assert.ok(hex.length>100);
const original=primary.content.split(/\r?\n/)[1615].match(/4 0x([0-9A-Fa-f]+)/)[1];
const bad=Buffer.from(hex,'hex'),good=Buffer.from(original,'hex');assert.equal(bad.length,69);assert.equal(good.length,69);
const byteDiffs=[...bad].flatMap((v,i)=>v===good[i]?[]:[{reversedSourceOffset:i,canonical:good[i],community:v}]);assert.equal(byteDiffs.length,1);assert.equal(byteDiffs[0].canonical,0x68);assert.equal(byteDiffs[0].community,0x48);
const nibbleDiffs=[...hex].flatMap((v,i)=>v===original[i]?[]:[{hexOffset:i,canonical:original[i],community:v}]);assert.equal(nibbleDiffs.length,1);
const badText=Buffer.from(bad).reverse().toString('ascii'),goodText=Buffer.from(good).reverse().toString('ascii');
assert.ok(badText.includes('CHancellor'));assert.ok(goodText.includes('Chancellor'));
const rows=Object.fromEntries(['full16-hex/concat','full16-source/concat','full16-display/concat'].map(label=>[label,report.records.find(r=>r.label===label)]));assert.ok(Object.values(rows).every(Boolean));
const hexRecord=rows['full16-hex/concat'],start=hexRecord.candidate.indexOf('0x');assert.ok(start>=0);
const visibleHex=hexRecord.candidate.slice(start+2);assert.equal(visibleHex,hex.slice(0,visibleHex.length));assert.ok(visibleHex.length>nibbleDiffs[0].hexOffset);
assert.ok(rows['full16-source/concat'].candidate.includes(badText));assert.ok(rows['full16-display/concat'].candidate.includes(goodText));
assert.equal(report.candidate_count,115);assert.equal(report.records.length,115);
const py=spawnSync('py',['-c',String.raw`import ast,json,hashlib,sys
s=json.load(open(sys.argv[1]))['content']; tree=ast.parse(s); constants={}
for node in tree.body:
    if isinstance(node,ast.Assign):
        for t in node.targets:
            if isinstance(t,ast.Name) and t.id in ['GENESIS_HEX','GENESIS_DISPLAY']:constants[t.id]=ast.literal_eval(node.value)
h=constants['GENESIS_HEX']; b=bytes.fromhex(h)
print(json.dumps({'hexAsciiSha256':hashlib.sha256(h.encode()).hexdigest(),'reversedBytesSha256':hashlib.sha256(b[::-1]).hexdigest(),'displaySha256':hashlib.sha256(constants['GENESIS_DISPLAY'].encode()).hexdigest()}))`,'.gsmg-private/sources/full-synthesis-script-S140.json'],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{hexAsciiSha256:digest(hex),reversedBytesSha256:digest(badText),displaySha256:digest(goodText)});
const artifact={id:'S140-2026-12-15',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 sources:{scriptUrl:script.url,reportUrl:reportSource.url,retrievedDateUtc:script.retrievedDateUtc,scriptContentSha256:digest(script.content),reportContentSha256:digest(reportSource.content)},
 inputs:{primarySourceCacheSha256:digest(primaryRaw),primaryProvenanceArtifactSha256:digest(previousRaw),primaryCommit:previous.source.commit},
 method:'Parse public script constant text and Python AST literals without importing or executing the script. Compare it byte-for-byte with the official historical code literal. Inspect three saved report candidate prefixes to establish which operands were actually recorded; do not regenerate the 115 candidates, hashes or decryptions.',
 results:{byteDiffs,nibbleDiffs,canonicalDecodedSha256:digest(goodText),communityDecodedSha256:digest(badText),communityHexAsciiSha256:digest(hex),wrongHexVisibleInSavedRecord:true,wrongDecodedSpellingVisibleInSavedRecord:true,correctDecodedSpellingAlsoVisibleInDisplayRecord:true,independentPythonLiteralParsingMatches:true,communityReportedLabels:report.candidate_count,inspectedSavedRecordLabels:Object.keys(rows)},
 counts:{sourceConstantsCompared:1,savedRecordPrefixesInspected:3,newCandidateStrings:0,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Confirms a one-byte source-transcription error in the community hex/source fixtures, rather than merely a prose typo. The correct decoded headline was also explicitly included as a separate display variant, so the finding does not invalidate every reported branch. Saved false lock/door flags are reports, not independently reproduced cryptographic negatives; whole-family coverage is not inherited. No corrected candidate batch or password hash is generated.',
 next:'Preserve the canonical source fixture separately from the community typo and its correct display variant. Do not claim the reported negatives cover the exact canonical hex/source family or rerun the broad synthesis without an independently justified consumer.'};
fs.writeFileSync(output,JSON.stringify(artifact,null,2)+'\n');console.log(JSON.stringify(artifact.results));
