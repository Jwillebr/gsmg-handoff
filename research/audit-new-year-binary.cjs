// S89: exact representation audit of the later creator-attributed tiny-hint message.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const raw=fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');
assert.equal(digest(raw),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages=JSON.parse(raw).messages;
const flatten=t=>typeof t==='string'?t:(t||[]).map(x=>typeof x==='string'?x:x.text||'').join('');
const get=id=>{const m=messages.find(m=>m.id===id);assert.ok(m);return m;};
const m=get(53342),source=flatten(m.text);
assert.equal(m.from_id,'user9815232');
assert.match(source,/^[01]{8}( [01]{8})*$/);
const groups=source.split(' '),decoded=Buffer.from(groups.map(g=>Number.parseInt(g,2)));
assert.ok([...decoded].every(b=>b>=32&&b<=126));
const reencoded=[...decoded].map(b=>b.toString(2).padStart(8,'0')).join(' ');
assert.equal(reencoded,source);
assert.equal(m.text_entities.length,1);assert.equal(m.text_entities[0].type,'plain');
assert.equal(m.text_entities[0].text,source);
const decodedText=decoded.toString('ascii');
const reversedBits=[...groups.join('')].reverse().join('');
const reversed=Buffer.from(reversedBits.match(/.{8}/g).map(g=>Number.parseInt(g,2)));
assert.ok([...reversed].some(b=>b>127));
assert.ok(decodedText.includes('"tiny hint"'));
assert.ok(decodedText.endsWith('<3.'));
const transcript=get(53345);
assert.equal(transcript.reply_to_message_id,m.id);assert.notEqual(transcript.from_id,m.from_id);
const normalized=t=>t.toLowerCase().replace(/[^a-z0-9<>]/g,'');
assert.equal(normalized(decodedText),normalized(flatten(transcript.text)));
const linkReply=get(62319);assert.equal(linkReply.reply_to_message_id,m.id);
const link=flatten(linkReply.text),input=link.match(/(?:[&#])input=([^&]+)/);
assert.ok(input);
assert.equal(Buffer.from(decodeURIComponent(input[1]),'base64').toString('utf8'),source);
const directory='.gsmg-private/new-year-S89';fs.mkdirSync(directory,{recursive:true});
fs.writeFileSync(`${directory}/decoded.txt`,decoded);
const replies=messages.filter(r=>r.reply_to_message_id===m.id);
console.log(JSON.stringify({id:'S89-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),exportSha256:digest(raw),
  source:{url:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',
    retrieved:'2026-11-28; verified cache reused',record:m.id,creatorAttributedAccount:m.from_id,
    createdUtc:new Date(Number(m.date_unixtime)*1000).toISOString(),
    editedUtc:new Date(Number(m.edited_unixtime)*1000).toISOString(),textSha256:digest(source)},
  hypothesis:'The later tiny-hint binary record might carry an additional unencoded formatting/Unicode channel or require the same whole-bitstream reversal as #8446.',
  representation:{groups:groups.length,bits:groups.length*8,decodedBytes:decoded.length,
    decodedSha256:digest(decoded),exactCanonicalEightBitAsciiReencoding:true,
    sourceWhitespace:'one U+0020 between each 8-bit group; none at either end',
    unencodedUnicodeOrZeroWidthCharactersPresent:false,plainEntityExactlyDuplicatesSource:true,
    directSourceOrderGivesPrintableAscii:true,decodedTextContainsSpaces:true,
    wholeBitstreamReversalContainsNonAscii:true,
    quotedLabel:'tiny hint',terminalEncodedCharacters:'<3.',terminalByteHex:decoded.subarray(-3).toString('hex')},
  corroboration:{directSolverTranscriptRecord:transcript.id,normalizedFullTranscriptMatches:true,
    cyberchefLinkRecord:linkReply.id,linkedInputExactlyEqualsSource:true,
    externalLinkExecuted:false,creatorReplies:replies.filter(r=>r.from_id===m.from_id).map(r=>r.id),
    directReplyIds:replies.map(r=>r.id)},
  result:'This is canonical source-order ASCII with encoded word spaces and a literal less-than/three emoticon. No extra unencoded formatting or Unicode payload exists in the exported text. It differs from #8446 and supplies no explicit target/indexing/cryptographic operation merely by saying tiny hint.',
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; exact source-message representation audit',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'The semantic meaning of the quoted label/emoticon remains unresolved. Canonical exported text does not prove original Telegram transport bytes or exclude a clue in ordinary wording. Reactions are other users metadata and are not treated as creator instructions. The normalized transcript does not authenticate authorship or original edit history.',
  next:'Keep any new interpretation tied to this exact decoded form; do not infer an instruction to use numbers below three, declare a first-hint referent by date, or turn the greeting into password variants.'
},null,2));
