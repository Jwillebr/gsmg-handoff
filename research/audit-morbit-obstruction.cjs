// S31: a key-independent grammar obstruction for standard Morbit on the complete FAED stream.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private','sources');
const html=fs.readFileSync(path.join(root,'salphaseion-2026-11-27.html'));
assert.equal(digest(html),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {faed}=extract(html.toString('utf8'));
assert.equal(digest(faed),'066191b4aafc114fbca7f0d168382f40129c4ff18490375b689741081d5ef3c2');
const reference=fs.readFileSync(path.join(root,'ACA-Morbit.pdf'));
// Independently transcribed ACA WISECRACK worked example, not a puzzle-derived key.
const pairs=['..','.-','.x','-.','--','-x','x.','x-','xx'],ranks='958427136';
const table=new Map([...ranks].map((digit,i)=>[digit,pairs[i]]));
const example='27435881512827465679378';
const morse=[...example].map(c=>table.get(c)).join('');
const alphabet={'.-':'A','-...':'B','-.-.':'C','-..':'D','.':'E','..-.':'F','--.':'G','....':'H','..':'I','.---':'J','-.-':'K','.-..':'L','--':'M','-.':'N','---':'O','.--.':'P','--.-':'Q','.-.':'R','...':'S','-':'T','..-':'U','...-':'V','.--':'W','-..-':'X','-.--':'Y','--..':'Z'};
assert.ok(!morse.includes('xxx'));
const plaintext=morse.replace(/x$/,'').split('xx').map(word=>word.split('x').map(c=>{assert.ok(alphabet[c]);return alphabet[c];}).join('')).join(' ');
assert.equal(plaintext,'ONCE UPON A TIME');
const letters=[...new Set(faed)].sort();assert.equal(letters.join(''),'abcdefghi');
const witnesses=letters.map(letter=>{
 const positions=[];for(let i=1;i<faed.length-2;i++)if(faed.slice(i,i+2)===letter+letter)positions.push(i);
 assert.ok(positions.length>0,'Need an interior doubled-symbol witness for every possible xx label');
 return {symbol:letter,interiorDoubleOccurrences:positions.length,firstInteriorDoubleIndexZeroBased:positions[0]};
});
console.log(JSON.stringify({id:'S31-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{pageUrl:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27',pageSha256:digest(html),faedSha256:digest(faed),referenceUrl:'https://www.cryptogram.org/downloads/aca.info/ciphers/Morbit.pdf',referenceRetrieved:'2026-11-29',referenceSha256:digest(reference)},
 motivation:'FAED uses exactly nine symbols. Standard Morbit maps the nine pairs over dot/dash/x bijectively to nine ciphertext labels; this is a specific alternative to S20 fixed-width ternary byte packing.',
 positiveControl:{keyword:'WISECRACK',ranks,exampleCiphertext:example,decoded:'ONCE UPON A TIME',matchesAcaWorkedExampleIgnoringPrintedPunctuation:true},
 model:'One complete standard Morbit message with a fixed bijection onto the nine pairs; x separates letters, xx separates nonempty words, so interior xxx is forbidden. Boundary filling cannot remove an interior obstruction.',
 witnesses,
 proof:['Every possible ciphertext label has an interior doubled occurrence.','A bijection onto all nine pairs assigns exactly one of those labels to xx.','That label doubled expands to xxxx inside the message.','Therefore every such bijection violates the standard separator grammar, regardless of its key or Morse-letter dictionary.'],
 result:{fixedBijectionsCoveredLogically:362880,bijectionsEnumerated:0,possibleBijectionsUnderStatedGrammar:0,byteOrPlaintextCandidateProduced:false},
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: exact combinatorial obstruction; AES targets unchanged'},
 limitations:'Rules out only this complete fixed-bijection standard Morbit model. Does not exclude Pollux many-to-one substitutions, transpositions, segmented/rekeyed messages, corruption or nonstandard empty-word separators. Those require independent justification; no randomness conclusion or confirmed solution follows.'
},null,2));
