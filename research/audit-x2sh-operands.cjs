// S17: validate only the externally grounded S/B riddle components; no tuple guessing.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private');
const plaintext=fs.readFileSync(path.join(root,'upstream-S16','stage-2.bin'));
if(digest(plaintext)!=='e2f9dd65604a3231f8b3301724e8d713a88fffc4b6c7c4aeeb20f58a582b593a')throw new Error('S16 plaintext changed');
const source=plaintext.toString('utf8');
if(!source.includes("S -> cha' + (vagh * jav)"))throw new Error('S riddle changed');
if(!source.includes('B -> ((BV80605001911AP)- (sqrt(-1)))^2'))throw new Error('B riddle changed');
const numberBytes=fs.readFileSync(path.join(root,'sources','klingon-numbers-reference.html'));
const kliBytes=fs.readFileSync(path.join(root,'sources','kli-use-numbers.html'));
const intelBytes=fs.readFileSync(path.join(root,'sources','intel-PCN110417-00.pdf'));
const normalized=numberBytes.toString('utf8').replace(/<[^>]*>/g,' ').replace(/&rsquo;|&#8217;|’/g,"'").replace(/&nbsp;|&#160;/g,' ').replace(/\s+/g,' ');
const lexicon=[{word:"cha'",english:'two',value:2},{word:'vagh',english:'five',value:5},{word:'jav',english:'six',value:6}];
for(const item of lexicon){if(!normalized.includes(item.word+' '+item.english))throw new Error('Dictionary row not found: '+item.word);}
if(!kliBytes.toString('utf8').includes('vagh')||!kliBytes.toString('utf8').includes('jav'))throw new Error('KLI corroborating page changed');
const s=lexicon[0].value+lexicon[1].value*lexicon[2].value;assert.equal(s,32);
// Conditional wordplay model only: read marketing label i5 as the product 5*i.
const modelImaginary=5-1,bReal=0**2-modelImaginary**2,bImaginary=2*0*modelImaginary;
assert.equal(bReal,-16);assert.equal(bImaginary,0);
console.log(JSON.stringify({id:'S17-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 authenticatedUpstreamPlaintextSha256:digest(plaintext),
 S:{lexicon,value:s,expression:'2 + (5 * 6)',status:'Direct arithmetic once the source vocabulary is identified as Klingon'},
 B:{partCode:'BV80605001911AP',verifiedProductIdentity:'Intel Core i5-750',vendorDocument:'PCN 110417-00, February 7 2011, product table page 3',
  identityMethod:'Manually read original Intel table via PDF text; script fingerprints the downloaded PDF, not an automated table extraction',
  conditionalModel:'If i5 is read as 5*i, then (5*i - i)^2 = -16',conditionalResult:{real:bReal,imaginary:bImaginary},
  status:'Product identity is externally verified; interpreting the label as a complex number is a puzzle hypothesis, not a vendor fact'},
 unresolved:{H:'No numeric answer established here; source only specifies negation of its riddle answer',Q:'Fish/keyboard identification not independently verified here',X:'No explicit riddle line in authenticated source',Y:'No explicit riddle line in authenticated source'},
 references:[
  {url:'https://klingonska.org/ref/num.html',sha256:digest(numberBytes),check:'Explicit two/five/six dictionary rows'},
  {url:'https://www.kli.org/duolingo/use-numbers/',sha256:digest(kliBytes),check:'Institutional number-system corroboration'},
  {url:'https://cdrdv2-public.intel.com/800468/PCN110417-00.pdf',sha256:digest(intelBytes),check:'Original manufacturer ordering-code table, page 3'}
 ],
 limitations:'No full numerical X2SH tuple, gate recipe or new AES password is inferred. Product identification does not independently prove the complex-number substitution. No workers, inputs or funds were changed.'
},null,2));
