// S130: distinguish a published source-preserving cut from Bifid's parity identity.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs'),{extract}=require('./audit-live-page.cjs');
const output='research/bifid-cut-invariance-S130.json';
const generator=digest(fs.readFileSync(__filename));
const sourceRaw=fs.readFileSync('.gsmg-private/sources/discoveries-S114.json'),source=JSON.parse(sourceRaw);
assert.equal(digest(source.content),'4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500');
assert.ok(source.content.includes('TAIL[49:285] + TAIL[334:570]'));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
const baseline=JSON.parse(fs.readFileSync('research/bifid-prefix-S5.json','utf8').replace(/^\uFEFF/,''));
const {faed}=extract(page.toString()),cipher=faed.toUpperCase(),square=baseline.keySquare;
const decoded=fs.readFileSync('.gsmg-private/bifid-S5/decoded.txt','utf8');
assert.equal(digest(page),baseline.sourceUtf8Sha256);assert.equal(digest(faed),baseline.faedSha256);
assert.equal(digest(decoded),baseline.decodedSha256);assert.equal(decoded.length,570);
assert.equal(square,'DBIFHCEGAKLMNOPQRSTUVWXYZ');
if(fs.existsSync(output)){const old=JSON.parse(fs.readFileSync(output));assert.equal(old.generatorSha256,generator);console.log('S130 complete; unchanged inputs/generator, skipped repeat.');process.exit(0);}
function encode(text){const positions=[...text].map(c=>square.indexOf(c));assert.ok(positions.every(p=>p>=0));const coords=positions.map(p=>Math.floor(p/5)).concat(positions.map(p=>p%5));let result='';for(let i=0;i<coords.length;i+=2)result+=square[coords[i]*5+coords[i+1]];return result;}
assert.equal(encode(decoded),cipher);
const cuts=[];
for(let cut=0;cut<570;cut+=2){
 const encoded=encode(decoded.slice(cut)),expected=cipher.slice(cut/2,285)+cipher.slice(285+cut/2);
 assert.equal(encoded,expected);assert.match(encoded,/^[A-I]+$/);cuts.push(cut);
}
assert.equal(decoded.indexOf('Z'),97);assert.equal(decoded.lastIndexOf('Z'),97);
const joined=decoded.slice(0,7)+decoded.slice(98),outside=[...encode(joined)].filter(c=>!/[A-I]/.test(c)).length;
assert.equal(joined.length,479);assert.equal(outside,148);
const python=String.raw`import json,sys
from pathlib import Path
d=Path(sys.argv[1]).read_text(); s=sys.argv[2]; c=sys.argv[3]
coordinates={ch:divmod(i,5) for i,ch in enumerate(s)}
def enc(t):
    pairs=[coordinates[ch] for ch in t]
    rail=[p[0] for p in pairs]+[p[1] for p in pairs]
    return ''.join(s[5*a+b] for a,b in zip(rail[::2],rail[1::2]))
cuts=[k for k in range(0,len(d),2) if enc(d[k:])==c[k//2:285]+c[285+k//2:]]
j=enc(d[:7]+d[98:])
print(json.dumps({'cuts':cuts,'joinedOutside':sum(ch not in 'ABCDEFGHI' for ch in j)}))`;
const py=spawnSync('py',['-c',python,'.gsmg-private/bifid-S5/decoded.txt',square,cipher],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{cuts,joinedOutside:outside});
const report={id:'S130-2026-12-14',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 source:{url:source.url,retrievedDate:source.retrievedDate,contentSha256:digest(source.content),claim:'Discovery #76: suffix after sole Z re-encodes to two source spans; header-plus-suffix does not'},
 inputs:{originalPageSha256:digest(page),faedSha256:digest(faed),decodedSha256:digest(decoded),square},
 theorem:'For even n and even cut 2k, whole-period Bifid encryption of plaintext[2k:] equals ciphertext[k:n/2] concatenated with ciphertext[n/2+k:n]. Deleting 2k plaintext letters removes 2k entries from each coordinate rail; original adjacent coordinate pairs are preserved. Therefore any original source alphabet is automatically preserved.',
 results:{verifiedEvenNonemptySuffixCuts:cuts.length,properNonemptySuffixCuts:cuts.length-1,soleZOffset:97,publishedCut:98,publishedSuffixLength:472,publishedSourceSpans:[[49,285],[334,570]],publishedSpansMatch:true,joinedHeaderSuffixLength:joined.length,joinedSymbolsOutsideOriginalAlphabet:outside,independentPythonMatches:true},
 counts:{newCutIdentityChecks:cuts.length,joinedControlChecks:1,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'The exact published inverse is true but is not independent evidence selecting this boundary: all 284 proper even suffix cuts have it. Does not negate Z uniqueness, independently verified cross-stage offsets, or possible intended use. Odd joins need not retain coordinate-pair alignment. No alternative cut is scored for language or used as key material; all derived strings remain unpublished.',
 next:'Do not count source alphabet preservation as additional support for choosing cut 98, and do not test these cuts as passwords. A semantic consumer still needs independent evidence.'};
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
