// S133: obtain S5's four old passing keys algebraically, without repeating 8!.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs'),{extract}=require('./audit-live-page.cjs');
const output='research/cached-bifid-header-constraints-S133.json',generator=digest(fs.readFileSync(__filename));
const baseRaw=fs.readFileSync('research/bifid-prefix-S5.json'),base=JSON.parse(baseRaw.toString().replace(/^\uFEFF/,''));
const expandedRaw=fs.readFileSync('research/expanded-bifid-header-S132.json'),expanded=JSON.parse(expandedRaw);
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html'),{faed}=extract(page.toString());
assert.equal(digest(page),base.sourceUtf8Sha256);assert.equal(digest(faed),base.faedSha256);
assert.equal(digest(baseRaw),expanded.inputs.baselineArtifactSha256);
const source=JSON.parse(fs.readFileSync('.gsmg-private/sources/discoveries-S114.json'));
assert.equal(digest(source.content),expanded.source.contentSha256);
const canonical=fs.readFileSync('.gsmg-private/bifid-S5/decoded.txt','utf8');assert.equal(digest(canonical),base.decodedSha256);
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);assert.equal(old.inputs.expandedArtifactSha256,digest(expandedRaw));console.log('S133 complete; skipped repeat.');process.exit(0);}
const cipher=faed.toUpperCase(),header='BTCSEED',tail='KLMNOPQRSTUVWXYZ';
const constraints=Array.from({length:7},(_,i)=>({a:cipher[i>>1],b:cipher[285+(i>>1)],part:i%2,out:header[i]}));
assert.deepEqual(constraints,[{a:'F',b:'A',part:0,out:'B'},{a:'F',b:'A',part:1,out:'T'},{a:'A',b:'I',part:0,out:'C'},{a:'A',b:'I',part:1,out:'S'},{a:'E',b:'E',part:0,out:'E'},{a:'E',b:'E',part:1,out:'E'},{a:'D',b:'D',part:0,out:'D'}]);
// A=8, hence col(A)=3. T=18 forces col(F)=3, so F=3 since A occupies 8.
// Then B=1. E's row and column self constraints give E in {0,6}; D's
// row self constraint gives D in {0,6}. All-different consumes both slots.
// S=17 forces I in {2,7}; C=5+row(I), so I=7 would put C in occupied 6.
// Therefore I=2,C=5; G/H fill 4/7. Only two independent swaps remain.
const keys=[];
for(const [E,D] of [[0,6],[6,0]])for(const [G,H] of [[4,7],[7,4]]){
 const assignments={A:8,F:3,B:1,I:2,C:5,E,D,G,H},prefix=Array(9);
 for(const [letter,index] of Object.entries(assignments))prefix[index]=letter;
 keys.push(prefix.join('')+tail);
}keys.sort();
// Python independently builds each header constraint as an allowed relation,
// joins those relations with all-different, then fills only unconstrained slots.
const python=String.raw`import json,sys,itertools
cs=json.loads(sys.argv[1]); tail='KLMNOPQRSTUVWXYZ'; letters='ABCDEFGHI'; states=[{'A':8}]
coord=lambda x,p: x%5 if p else x//5
sizes=[]
for c in cs:
    names=list(dict.fromkeys([c['a'],c['b']]+([c['out']] if c['out'] in letters else [])))
    relation=[]
    for values in itertools.product(range(9),repeat=len(names)):
        if len(set(values))!=len(values):continue
        a=dict(zip(names,values)); rhs=a[c['out']] if c['out'] in letters else 9+tail.index(c['out'])
        if 5*coord(a[c['a']],c['part'])+coord(a[c['b']],c['part'])==rhs:relation.append(a)
    new=[]
    for a in states:
        for b in relation:
            if any(k in a and a[k]!=v for k,v in b.items()):continue
            merged=a|b
            if len(set(merged.values()))==len(merged):new.append(merged)
    states=new; sizes.append(len(states))
keys=[]
for a in states:
    missing=[x for x in letters if x not in a]; slots=[i for i in range(9) if i not in a.values()]
    for p in itertools.permutations(slots):
        positions=a|dict(zip(missing,p)); k=['']*9
        for ch,i in positions.items():k[i]=ch
        keys.append(''.join(k)+tail)
print(json.dumps({'keys':sorted(keys),'relationJoinStateCounts':sizes}))`;
const py=spawnSync('py',['-c',python,JSON.stringify(constraints)],{encoding:'utf8'});assert.equal(py.status,0,py.stderr);
const independent=JSON.parse(py.stdout);assert.deepEqual(independent.keys,keys);assert.equal(keys.length,4);
let fullDecodes=0;
const results=keys.map(square=>{
 let decoded;
 if(square===base.keySquare)decoded=canonical;
 else{const positions=[...cipher].flatMap(c=>{const i=square.indexOf(c);return [Math.floor(i/5),i%5];});decoded=Array.from({length:570},(_,i)=>square[5*positions[i]+positions[570+i]]).join('');fullDecodes++;}
 assert.ok(decoded.startsWith(header));const carrier=[...decoded].filter((_,i)=>i%2===1).join('');
 return {square,endpointMatches:carrier.slice(0,10).split('').reverse().join('')==='SHAKMODEST',ioRetained:carrier.replace(/[IO]/g,'').length};
});
const all=results.concat(expanded.results.newPassingKeys);assert.equal(all.length,8);
assert.equal(all.filter(x=>x.endpointMatches).length,1);assert.equal(all.filter(x=>x.ioRetained===256).length,2);assert.equal(fullDecodes,3);
const report={id:'S133-2026-12-14',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:expanded.source,inputs:{originalPageSha256:digest(page),faedSha256:digest(faed),baselineArtifactSha256:digest(baseRaw),expandedArtifactSha256:digest(expandedRaw),canonicalDecodedSha256:digest(canonical)},
 method:'Solve seven exact header coordinate equations with A fixed at position 8, all positions distinct. Node uses their explicit algebraic consequences; Python independently joins allowed coordinate relations. Neither enumerates 8! permutations. Only three noncanonical old passing keys are newly decoded.',
 equations:constraints,results:{oldPassingKeys:results,pythonRelationJoinStateCounts:independent.relationJoinStateCounts,independentKeysMatch:true,totalHeaderKeysUsingS132:all.length,endpointMatchingKeys:all.filter(x=>x.endpointMatches).map(x=>x.square),io256Keys:all.filter(x=>x.ioRetained===256).map(x=>x.square)},
 counts:{headerCoordinateEquations:7,algebraicCompletions:4,newFullDecodes:fullDecodes,cachedCanonicalOutputs:1,cachedS132Diagnostics:4,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Completes the conditional published endpoint uniqueness and I/O-length counts among eight header keys; does not establish creator intent, a global discovery probability, independent corroboration by overlapping decoded letters, or a consumer. Endpoint and deletion criteria were selected before this audit. Derived plaintext strings remain unpublished; no hashes/passwords/key candidates are generated.',
 next:'This eight-key diagnostic is complete. Do not repeat square/header/endpoint searches or hash the noticed endpoint without independent evidence for the instruction and its consumer.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
