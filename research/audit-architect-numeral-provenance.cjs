// S93: compare the authenticated rewrite with visually inspected screenplay wording.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const directory='.gsmg-private/architect-provenance-S93';
const pdf=fs.readFileSync(`${directory}/matrixreloaded.pdf`);
const rendered=fs.readFileSync(`${directory}/page-128.png`);
const cover=fs.readFileSync(`${directory}/title.png`);
assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
assert.equal(digest(pdf),'713d1a593b8025b8a746059b8effe24e5b05f2ea785424b71c328e0468238d07');
assert.equal(digest(rendered),'bb1157ce15bc4ffc851db41b01b7a6dbdd277c19eb9dbbd6b1509870d653ac70');
assert.equal(digest(cover),'e2bb3d4d17ff8434ea0d94cf17095fae605530321c338b0baf65b17e65c8a3f2');
const stage=read('research/architect-layer-S21.json');
const rewritten=fs.readFileSync('.gsmg-private/phase32-S21/beaufort-plaintext.txt','utf8');
assert.equal(digest(rewritten),stage.beaufort.plaintextSha256);
const phrase='REINSERTINGTHEPRIMEBASICSAFTERWHICHYOUWILLBEREQUIREDTOSELECTFROMOVERTWENTYTHREECIPHERSSIXTEENENCRYPTIONSANDORSEVENINTERTWINEDPASSWORDS';
assert.equal(rewritten.split(phrase).length-1,1);
const originalNumerals=[23,16,7],rewriteNumerals=[23,16,7];
assert.deepEqual(originalNumerals,rewriteNumerals);
const s81=read('research/architect-marker-counts-S81.json');
assert.deepEqual(s81.phrase.numeralsInOrder,rewriteNumerals);
console.log(JSON.stringify({id:'S93-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),screenplayPdfSha256:digest(pdf),
  screenplayPageRenderSha256:digest(rendered),screenplayCoverRenderSha256:digest(cover),
  authenticatedRewriteSha256:digest(rewritten),rewriteArtifactSha256:digest(fs.readFileSync('research/architect-layer-S21.json')),
  earlierNumeralArtifactSha256:digest(fs.readFileSync('research/architect-marker-counts-S81.json')),
  sources:{screenplay:'https://www.horrorlair.com/movies/scripts/matrixreloaded.pdf',screenplayRetrieved:'2026-12-04 UTC',
    screenplayCoverTitle:'The Matrix Reloaded',coverDeclaredDraftDate:'2001-10-27',
    inspectedPdfPageOneBased:128,printedPage:121,coverPdfPageOneBased:1,
    rewriteSource:stage.sources.liveUpstream,rewriteRetrieved:stage.sources.retrieved},
  inspection:{method:'PDF has no extractable page text in pypdf. Rendered cover and PDF page 128 using Poppler pdftoppm; manually read the selection paragraph. No OCR result is represented as an exact extraction.',
    skill:'pdf',pageRenderMaxDimension:1800,coverRenderMaxDimension:1200},
  comparison:{original:{numerals:originalNumerals,categories:['individuals','female','male'],primeNoun:'program'},
    rewritten:{numerals:rewriteNumerals,categories:['ciphers','encryptions','intertwined passwords'],primeNoun:'basics',
      addsOverQualifier:true,addsAndOrQualifier:true},
    allThreeNumeralsRetainedInSameOrder:true,primeWordAlreadyPresentInScreenplay:true,
    sourceDoesNotSpecifyDbbiCategoryMapping:true},
  result:'The 23/16/7 tuple predates the puzzle in the screenplay; the rewrite replaces its category nouns and adds qualifiers while retaining those numerals. S81 numeric concordance remains real, but these are not three newly introduced puzzle counts or an exact inventory by themselves.',
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; targeted source-paragraph comparison',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'This does not prove that the puzzle author used this specific draft/PDF, that matching marker counts are accidental, or that adapted wording is irrelevant. The scan is hosted by a third-party screenplay archive; its cover date is documentary metadata, not an independently authenticated timestamp. Only the relevant paragraph was compared.',
  next:'Distinguish inherited film numerals from changed category/qualifier wording. Require a separate source bridge before choosing a matrix layout or claiming seven mandatory passwords.'
},null,2));
