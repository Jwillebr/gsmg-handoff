// S22: distinguish literal source directives, numeric prefix normalization and inferred answer values.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'.gsmg-private','sources','salphaseion-2026-11-27.html'));
assert.equal(digest(html),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const {areas,dbbi,faed}=extract(html.toString('utf8'));
const soup=areas[0];
const first=soup.match(/z(shabefourfirsthintisyourlastcommand)(?=U2FsdGVk)/)?.[1];
const second=soup.match(/(shabefanstoo)$/)?.[1];
assert.ok(first&&second);
const normalizePrefix=s=>{assert.ok(s.startsWith('shabef'));return 'sha'+[...s.slice(3,6)].map(c=>c.charCodeAt(0)-96).join('')+s.slice(6);};
assert.equal(normalizePrefix(first),'sha256ourfirsthintisyourlastcommand');
assert.equal(normalizePrefix(second),'sha256anstoo');
const result={id:'S22-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 source:{url:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',retrieved:'2026-11-27; inspected locally 2026-11-29',htmlSha256:digest(html),compactFirstTextareaSha256:digest(soup),dbbiSha256:digest(dbbi),faedSha256:digest(faed)},
 directives:[first,second].map(s=>({literal:s,offsetZeroBasedInCompactFirstTextarea:soup.indexOf(s),normalized:normalizePrefix(s),normalization:'Only the shared prefix bef uses a-i=1..9 -> 256; leave the English suffix unchanged'})),
 exactPresence:{secondanswer:soup.includes('secondanswer'),firstanswer:soup.includes('firstanswer'),yourlastcommand:soup.includes('yourlastcommand'),ourfirsthint:soup.includes('ourfirsthint')},
 findings:{sharedHashPrefix:'Both literal strings support the same SHA256 operator reading under the demonstrated letter-number convention',
  first:'The normalized source says our first hint is your last command. It does not by itself say to use the literal suffix yourlastcommand as a password.',
  second:'anstoo admits ans two / answer too readings; treating it as the value secondanswer, a discovered first/second answer pair, or an XOR recipe requires further evidence.',
  dependency:'The first directive may point back to an earlier hint. This audit does not identify the referent or resolve an answer value.'},
 cryptography:{newPasswords:0,decryptions:0,KDF:'Not applicable: exact source parsing and inference audit; unknown target envelopes unchanged'},
 limitations:'The 256 prefix normalization is a model consistent with the page convention, not a verified final password. No fresh search of operator/hash combinations, no confirmed solution, no worker change.'};
console.log(JSON.stringify(result,null,2));
