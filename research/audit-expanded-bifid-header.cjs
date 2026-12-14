// S132: extend, rather than repeat, S5's 8! header family to the published 9! family.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {extract}=require('./audit-live-page.cjs'),{digest}=require('./tester.cjs');
const out='research/expanded-bifid-header-S132.json',generator=digest(fs.readFileSync(__filename));
const source=JSON.parse(fs.readFileSync('.gsmg-private/sources/discoveries-S114.json'));
assert.equal(digest(source.content),'4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500');
assert.ok(source.content.includes('Only eight of the 362,880'));
const baselineRaw=fs.readFileSync('research/bifid-prefix-S5.json'),baseline=JSON.parse(baselineRaw.toString().replace(/^\uFEFF/,''));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html'),{faed}=extract(page.toString());
assert.equal(digest(page),baseline.sourceUtf8Sha256);assert.equal(digest(faed),baseline.faedSha256);
assert.equal(baseline.exhaustiveFamily.keys,40320);assert.equal(baseline.exhaustiveFamily.startsBtcseed,4);
if(fs.existsSync(out)){const old=JSON.parse(fs.readFileSync(out));assert.equal(old.generatorSha256,generator);assert.equal(old.inputs.baselineArtifactSha256,digest(baselineRaw));console.log('S132 complete; skipped repeat.');process.exit(0);}
const cipher=faed.toUpperCase(),tail='KLMNOPQRSTUVWXYZ',header='BTCSEED',endpoint='SHAKMODEST';
function decoder(key){const positions=[...cipher].map(c=>key.indexOf(c)),coord=i=>i%2?positions[i>>1]%5:Math.floor(positions[i>>1]/5);return i=>key[5*coord(i)+coord(570+i)];}
let newKeys=0,skipped=0;const matches=[];
function visit(prefix,remaining){
 if(!remaining.length){
  if(prefix[8]==='A'){skipped++;return;} // Exact old S5 family: never decode it again.
  newKeys++;const letter=decoder(prefix+tail);
  for(let i=0;i<7;i++)if(letter(i)!==header[i])return;
  const full=Array.from({length:570},(_,i)=>letter(i)).join(''),carrier=[...full].filter((_,i)=>i%2===1).join('');
  matches.push({square:prefix+tail,endpointMatches:carrier.slice(0,10).split('').reverse().join('')===endpoint,ioRetained:carrier.replace(/[IO]/g,'').length});return;
 }
 for(let i=0;i<remaining.length;i++)visit(prefix+remaining[i],remaining.slice(0,i)+remaining.slice(i+1));
}visit('','ABCDEFGHI');
assert.equal(newKeys,322560);assert.equal(skipped,40320);assert.equal(matches.length,4);
const py=String.raw`import itertools,json,sys
c=sys.argv[1]; matches=[]; count=0
for p in itertools.permutations('ABCDEFGHI'):
    if p[8]=='A':continue
    count+=1; k=''.join(p)+'KLMNOPQRSTUVWXYZ'; inv={x:divmod(i,5) for i,x in enumerate(k)}
    # Only source letters needed by the seven-letter header are inspected.
    def ch(i):
        a=inv[c[i//2]][i%2]; j=len(c)+i; b=inv[c[j//2]][j%2]
        return k[5*a+b]
    if any(ch(i)!=x for i,x in enumerate('BTCSEED')):continue
    rail=''.join(ch(i) for i in range(1,len(c),2))
    matches.append({'square':k,'endpointMatches':rail[:10][::-1]=='SHAKMODEST','ioRetained':len(rail.replace('I','').replace('O',''))})
print(json.dumps({'count':count,'matches':matches}))`;
const p=spawnSync('py',['-c',py,cipher],{encoding:'utf8'});assert.equal(p.status,0,p.stderr);assert.deepEqual(JSON.parse(p.stdout),{count:newKeys,matches});
const canonical=fs.readFileSync('.gsmg-private/bifid-S5/decoded.txt','utf8');assert.equal(digest(canonical),baseline.decodedSha256);
const canonicalEndpoint=[...canonical].filter((_,i)=>i%2===1).slice(0,10).reverse().join('')===endpoint;
assert.equal(canonicalEndpoint,true);assert.equal(matches.filter(x=>x.endpointMatches).length,0);
assert.deepEqual(matches.filter(x=>x.ioRetained===256).map(x=>x.square),['ECGAHBDIF'+tail]);
const report={id:'S132-2026-12-14',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{url:source.url,retrievedDate:source.retrievedDate,contentSha256:digest(source.content),claims:'Discoveries #70/#73: expanded nine-letter header family and endpoint/filter diagnostics'},
 inputs:{originalPageSha256:digest(page),faedSha256:digest(faed),baselineArtifactSha256:digest(baselineRaw),canonicalDecodedSha256:digest(canonical)},
 model:'Permute A..I in the first nine square positions, append K..Z with J omitted; fixed whole-message Bifid period and direction. Skip every square ending its first-nine prefix in A, the entire already completed S5 family. Decode only the seven-letter header except for passing keys.',
 results:{newSquareOrders:newKeys,cachedSquareOrdersSkipped:skipped,newHeaderMatches:matches.length,cachedS5HeaderMatches:4,totalHeaderMatchesByDisjointUnion:8,newPassingKeys:matches,canonicalEndpointMatches:canonicalEndpoint,newEndpointMatches:0,independentPythonMatches:true},
 counts:{newHeaderModels:newKeys,newFullDecodes:matches.length,cachedOutputsRead:1,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'The eight-header count is reproduced by a disjoint union with S5, not by rerunning its family. Canonical endpoint and all four newly passing keys are checked; the three other old passing keys are not enumerated here, so global endpoint uniqueness among all eight is not established by this run. Header/endpoint/filter were noticed before this test; no global significance or creator instruction is inferred. Derived output strings remain unpublished and are never hashed or used as passwords.',
 next:'Do not repeat either square family or use the endpoint as an instruction without independent evidence. If auditing the remaining old keys becomes necessary, derive them from explicit header constraints instead of repeating 8! enumeration.'};
fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
