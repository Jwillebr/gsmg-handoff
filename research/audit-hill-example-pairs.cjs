// S91: test the two four-character remainder fields as a 2x2 Hill worked example.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const prior=read('research/dbbi-last-cell-ownership-S90.json');
const details=read('.gsmg-private/dbbi-ownership-S90/details.json');
assert.equal(digest(details.text),prior.rendered.fullTextSha256);
assert.equal(details.text.length,12);assert.ok(details.text.startsWith('HILL'));
const page=fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page),prior.pageSha256);
const {faed}=extract(page.toString('utf8'));
const reference=fs.readFileSync('.gsmg-private/sources/Daigle-HillCipher.pdf');
assert.equal(digest(reference),'058e885d30d296f174f2b4b2f638f3ca197c50d7eb16aa3856fa99547f7d182e');
const mod=(n,m)=>(n%m+m)%m;
const pairs=text=>Array.from({length:text.length/2},(_,i)=>[...text.slice(2*i,2*i+2)].map(c=>c.charCodeAt(0)-65));
const multiply=(k,p)=>k.map(row=>mod(row[0]*p[0]+row[1]*p[1],26));
const determinant=k=>k[0][0]*k[1][1]-k[0][1]*k[1][0];
const gcd=(a,b)=>{a=Math.abs(a);while(b)[a,b]=[b,a%b];return a;};
function solveRows(p,c){
  return [0,1].map(r=>{
    const out=[];for(let x=0;x<26;x++)for(let y=0;y<26;y++)
      if(p.every((v,i)=>mod(x*v[0]+y*v[1],26)===c[i][r]))out.push([x,y]);
    return out;
  });
}
function solveRowsCrt(p,c){
  const det=mod(p[0][0]*p[1][1]-p[0][1]*p[1][0],13);
  const inverse=Array.from({length:13},(_,i)=>i).find(i=>mod(i*det,13)===1);
  assert.notEqual(inverse,undefined);
  return [0,1].map(r=>{
    const a=mod(inverse*(c[0][r]*p[1][1]-p[0][1]*c[1][r]),13);
    const b=mod(inverse*(p[0][0]*c[1][r]-c[0][r]*p[1][0]),13);
    const out=[];
    for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(p.every((v,i)=>mod(x*v[0]+y*v[1],2)===mod(c[i][r],2)))
      out.push([mod(a,2)===x?a:a+13,mod(b,2)===y?b:b+13]);
    return out;
  });
}
const fixtureKey=[[3,3],[2,5]],fixturePlain=[[1,0],[0,1]],fixtureCipher=fixturePlain.map(p=>multiply(fixtureKey,p));
assert.deepEqual(solveRows(fixturePlain,fixtureCipher),[[fixtureKey[0]],[fixtureKey[1]]]);
assert.deepEqual(multiply(fixtureKey,[2,4]),[18,24]);
assert.notDeepEqual(multiply(fixtureKey,[2,4]),[18,25]);
const a=details.text.slice(4,8),b=details.text.slice(8,12),cipherBlocks=pairs(faed.toUpperCase());
const result=[],privateModels=[];
for(const [direction,plain,cipher] of [['written-order',a,b],['reverse-example',b,a]]){
  const p=pairs(plain),c=pairs(cipher),rows=solveRows(p,c),crt=solveRowsCrt(p,c);
  const canonical=r=>r.map(v=>v.join(',')).sort();
  rows.forEach((r,i)=>assert.deepEqual(canonical(r),canonical(crt[i])));
  const models=[];
  for(const r0 of rows[0])for(const r1 of rows[1]){
    const k=[r0,r1];assert.ok(p.every((v,i)=>multiply(k,v).join(',')===c[i].join(',')));
    const image=new Set(),parity=new Set();
    for(let x=0;x<26;x++)for(let y=0;y<26;y++)image.add(multiply(k,[x,y]).join(','));
    for(let x=0;x<2;x++)for(let y=0;y<2;y++)parity.add(k.map(r=>mod(r[0]*x+r[1]*y,2)).join(','));
    const invalid=cipherBlocks.flatMap((v,i)=>image.has(v.join(','))?[]:[i]);
    const parityInvalid=cipherBlocks.flatMap((v,i)=>parity.has(v.map(x=>x%2).join(','))?[]:[i]);
    assert.deepEqual(invalid,parityInvalid);
    const det=determinant(k),entry={matrixSha256:digest(JSON.stringify(k)),determinantMod26:mod(det,26),
      determinantGcd26:gcd(det,26),invertibleModulo26:gcd(det,26)===1,
      representableCipherPairs:image.size,sourceCipherPairs:cipherBlocks.length,
      impossibleSourcePairs:invalid.length,firstImpossiblePairIndex:invalid[0]??null,
      fullImageAndIndependentParityObstructionsAgree:true};
    models.push(entry);privateModels.push({direction,matrix:k,invalid});
  }
  result.push({direction,plaintextFieldSha256:digest(plain),ciphertextFieldSha256:digest(cipher),
    rowSolutionCounts:rows.map(r=>r.length),compatibleMatrices:models.length,
    invertibleMatrices:models.filter(m=>m.invertibleModulo26).length,
    matricesRepresentingAllFaedPairs:models.filter(m=>m.impossibleSourcePairs===0).length,models});
}
const directory='.gsmg-private/hill-example-S91';fs.mkdirSync(directory,{recursive:true});
fs.writeFileSync(`${directory}/models.json`,JSON.stringify(privateModels,null,2));
console.log(JSON.stringify({id:'S91-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),pageSha256:digest(page),faedSha256:digest(faed),
  sourceDerivationArtifactSha256:digest(fs.readFileSync('research/dbbi-last-cell-ownership-S90.json')),
  lectureSha256:digest(reference),
  sources:{page:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27; verified cache reused',
    proposedInterpretation:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/runs/2026-09-13_dbbi_accounting/REPORT.md',proposalRetrieved:'2026-12-04 UTC',
    lecture:'https://jaydaigle.net/assets/courses/2021-spring/4981/2020-01-28_6-hill-cipher.pdf',lectureRetrieved:'2026-12-02; verified cache reused'},
  hypothesis:'Treat the eight letters after the conditional HILL prefix as two four-letter known-plaintext/ciphertext fields for a 2x2 Hill key; the key should be reversible and able to encrypt all complete FAED digraphs.',
  scope:'A=0 modulo 26, consecutive digraph column vectors. Both natural example directions only; no field permutations, affine shifts, alternate moduli or source edits.',
  checks:{plantedInvertibleKeyRecovered:true,heldOutFixturePairAndMutationChecked:true,
    completeRowEnumerationMatchesIndependentMod2Mod13Crt:true},results:result,
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; exact linear constraints and representable images',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'The HILL-name margin and worked-example interpretation remain conditional. A forced example match is not authentication. This rejects only the stated two-field 2x2/mod26 model; no full FAED plaintext is generated or selected by readability.',
  next:'Do not repair fields, append the already-used e or change conventions to make the worked example invertible. A different key interpretation needs an independent source rule.'
},null,2));
