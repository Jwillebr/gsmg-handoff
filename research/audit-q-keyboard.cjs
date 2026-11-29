// S18: ground the Q identification; preserve the distinction between a model and a solved gate.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private');
const upstream=fs.readFileSync(path.join(root,'upstream-S16','stage-2.bin'));
assert.equal(digest(upstream),'e2f9dd65604a3231f8b3301724e8d713a88fffc4b6c7c4aeeb20f58a582b593a');
assert.ok(upstream.toString('utf8').includes("Q -> extend the name of a hackers' swordless fish, the I and W are below."));
const interview=fs.readFileSync(path.join(root,'sources','qwerty-malek-interview.html'));
const text=interview.toString('utf8').replace(/<script\b[\s\S]*?<\/script>/gi,' ').replace(/<style\b[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&#x27;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ');
assert.ok(text.includes('Qwerty became a fish'));
assert.ok(text.includes('Qwerty was originally a cat'));
const svg=fs.readFileSync(path.join(root,'sources','keyboard-101-us.svg'));
const screenshot=fs.readFileSync(path.join(root,'sources','keyboard-101-us.png'));
assert.ok(svg.toString('utf8').includes('keyboard-101-us.svg'));
// Rows manually transcribed from the W3C US-layout diagram, independently viewed as a PNG.
// The SVG uses outlines instead of machine-readable labels; these are NOT parsed SVG coordinates.
const letters='qwertyuiop',digits='1234567890';
assert.equal(letters.slice(0,6),'qwerty');
const selected=[...'iw'].map(letter=>({letter,digit:digits[letters.indexOf(letter)]}));
assert.deepEqual(selected,[{letter:'i',digit:'8'},{letter:'w',digit:'2'}]);
console.log(JSON.stringify({id:'S18-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 authenticatedUpstreamPlaintextSha256:digest(upstream),
 identification:{name:'Qwerty',basis:'Firsthand cast interview',status:'Supported; this audit does not identify the species or independently resolve swordless'},
 layout:{url:'https://www.w3.org/TR/uievents-code/images/keyboard-101-us.svg',parent:'https://www.w3.org/TR/uievents-code/',svgSha256:digest(svg),viewedRasterSha256:digest(screenshot),method:'Manual inspection of primary W3C US-layout diagram; rows transcribed and indexed in source order I,W',rows:{letters,digits},selected},
 conditionalInterpretation:{model:'Extend QWERTY to its full letter row and select the number-row keys above I then W',result:'82',status:'Source-supported puzzle interpretation, not a creator-explicit number or cryptographic confirmation'},
 references:[{url:'https://www.yahoo.com/entertainment/mr-robot-premiere-rami-malek-dog-flipper-122363596070.html',sha256:digest(interview),retrieved:'2026-11-29',role:'Firsthand Rami Malek interview; native HTTP retrieval succeeded after web fetch returned 429'}],
 rejectedShortcut:'Search surfaced an earlier pilot draft identifying a cat. It was not used as proof of the aired fish; draft download returned 403. Interview accounts for the discrepancy.',
 unresolved:['Independent meaning of swordless','H riddle value','X and Y','Use/order of complete numerical sequence'],
 cryptography:{newCandidates:0,decryptions:0,KDF:'Not applicable: source/interpretation audit; no new password tested',targets:'Unchanged from S16/S17'},
 limitations:'No complete numerical tuple, solution plaintext, private key, or worker change. Row alignment is a stated model; keyboard geometry is staggered.'
},null,2));
