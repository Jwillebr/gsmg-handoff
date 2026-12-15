// S138: verify a newly inspected source operand before any rectangle/key hypothesis.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const output='research/genesis-source-literal-S138.json',generator=digest(fs.readFileSync(__filename));
const raw=fs.readFileSync('.gsmg-private/sources/phase2-notebook-S138.json'),source=JSON.parse(raw),nb=JSON.parse(source.content);
const page=fs.readFileSync('.gsmg-private/sources/phase2-live-2026-11-28.html');assert.equal(digest(page),'06fbd4461ab20d45c54a7053c7c0cfa256ba82a5ad4c73a47fac67f3f1cdf7d9');
assert.ok(page.toString().includes("Its' raw data after 4 on row 1616"));
const community=JSON.parse(fs.readFileSync('.gsmg-private/sources/discoveries-S114.json'));assert.equal(digest(community.content),'4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500');
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.source.notebookContentSha256,digest(source.content));console.log('S138 complete; repeat skipped.');process.exit(0);}
const cells=nb.cells.map(c=>c.source.join(''));
const literals=cells.flatMap((s,i)=>[...s.matchAll(/0x([0-9a-fA-F]{100,})/g)].map(m=>({cell:i,literal:m[0]})));
const unique=[...new Set(literals.map(x=>x.literal))];assert.equal(unique.length,1);
const literal=unique[0],encoded=Buffer.from(literal.slice(2),'hex'),decoded=Buffer.from(encoded).reverse();
assert.equal(encoded.length,69);assert.equal(decoded.toString('ascii'),'The Times 03/Jan/2009 Chancellor on brink of second bailout for banks');
assert.ok(!decoded.toString().includes('CHancellor'));assert.equal(decoded.toString().indexOf('Chancellor'),22);
const rows=Array.from({length:3},(_,i)=>decoded.subarray(23*i,23*(i+1)).toString('ascii'));assert.equal(rows.join(''),decoded.toString());
const py=spawnSync('py',['-c',String.raw`import sys,json,hashlib
h=sys.argv[1][2:]; n=int(h,16); b=n.to_bytes(len(h)//2,'little')
assert int.from_bytes(b,'little')==n
print(json.dumps({'length':len(b),'sha256':hashlib.sha256(b).hexdigest(),'rows':[b[i:i+23].decode('ascii') for i in range(0,len(b),23)]}))`,literal],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{length:69,sha256:digest(decoded),rows});
const report={id:'S138-2026-12-14',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{url:source.url,retrievedDateUtc:source.retrievedDateUtc,notebookContentSha256:digest(source.content),cacheSha256:digest(raw),literalCells:literals.map(x=>x.cell),literalCopies:literals.length,primaryClueUrl:'https://gsmg.io/choiceisanillusioncreatedbetweenthosewithpowerandthosewithoutaveryspecialdessertiwroteitmyself',primaryClueRetrieved:'2026-11-28',primaryCluePageSha256:digest(page),communityUrl:community.url,communityRetrievedDate:community.retrievedDate,communityContentSha256:digest(community.content)},
 model:'Read only notebook cell source strings, collect exact long 0x literals, decode hex and reverse byte order. Independent Python interprets the same integer as fixed-width little-endian bytes. No notebook code or community search script is executed.',
 results:{distinctLiterals:unique.length,literalAsciiSha256:digest(literal),encodedBytes:encoded.length,encodedSha256:digest(encoded),reversedBytes:decoded.length,reversedSha256:digest(decoded),spelling:'Chancellor',capitalizationAtHeadlineWord:'43 68 (C h)',conditionalRectangleRows:rows,rectangleRoundtrip:true,independentPythonMatches:true},
 counts:{distinctSourceObjects:1,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'The primary page confirms the raw-data-after-4/row-1616 clue, but does not contain this literal. The inspected notebook supplies a secondary source-code transcription; the referenced historical SourceForge page was inaccessible through browsing, so exact original source-line provenance remains unresolved. Discovery #46 rectangle bytes agree. Discovery #65 CHancellor spelling is not present in this notebook literal; this does not audit that experiment data. 69 bytes permits a 3x23 reshape but does not specify orientation or a prime/matrixsum consumer. No source spelling is silently repaired.',
 next:'Preserve this byte-exact conditional operand and spelling. Verify the historical code-line provenance before claiming a primary-source match; do not repeat rectangle/hash/prime sweeps inherited from community reports.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
