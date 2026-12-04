// S94: replay a bounded historical-archive lookup; do not confuse an empty index with history.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const {digest,loadTargets}=require('./tester.cjs');
const root='.gsmg-private/first-hint-archive-S94';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const captures=['cdx','prefix','availability'].map(name=>{
  const metaRaw=fs.readFileSync(`${root}/${name}-metadata.json`),metadata=read(`${root}/${name}-metadata.json`);
  const body=fs.readFileSync(`${root}/${name}-response.txt`);
  const result={name,url:metadata.url,requestedAt:metadata.requestedAt,status:metadata.status,
    metadataSha256:digest(metaRaw),bodySha256:digest(body),bodyBytes:body.length};
  if(metadata.status===200){
    const rows=JSON.parse(body.toString('utf8'));assert.ok(Array.isArray(rows));assert.equal(rows.length,0);
    result.captureRowsReturned=0;
  }else{assert.equal(metadata.status,502);result.usableAvailabilityResponse=false;}
  return result;
});
assert.equal(captures.filter(c=>c.status===200).length,2);
const archivedReadme=fs.readFileSync(path.join(os.tmpdir(),'gsmg-public-puzzlehunt','README.md'));
assert.equal(digest(archivedReadme),'ce43cd6d13c3dbb828d7c5a677ada23a925b851e33184ca9c5580863a124f875');
assert.ok(!/itch\.io/i.test(archivedReadme.toString('utf8')));
console.log(JSON.stringify({id:'S94-2026-12-04',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),archiveReadmeSha256:digest(archivedReadme),
  hypothesis:'An early archived copy of the inherited itch.io listing might independently recover first-hint context predating the later-edited Telegram records.',
  scope:[{name:'cdx',description:'Exact inherited URL, 2019-2020, HTTP200 HTML only, digest-collapsed CDX.'},
    {name:'prefix',description:'Same listing path prefix, 2019-2021, all status/mime rows, first 50 CDX rows; result empty, not truncated.'},
    {name:'availability',description:'Wayback availability endpoint nearest to 2019-05-18; HTTP502, unusable, not an empty snapshot finding.'}],
  captures,pinnedReference:{url:'https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/fb92dd15487c6e2d275adb8c923698b7166c328e/README.md',
    containsItchLink:false,limitation:'Only this pinned README was checked; absence does not establish that the URL never appeared elsewhere.'},
  result:'No historical page content or first-hint referent recovered. Two successful CDX requests returned empty arrays in their defined windows; the separate availability request failed. The listing URL remains inherited and its creator provenance is unverified.',
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; historical-source retrieval',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  limitations:'Empty archive-index results do not prove no historical page existed, no capture exists outside the queried scope, or that no other archive has it. HTTP502 is not evidence of absence. No exact-link search snippet or current 404 is substituted for historical source content.',
  next:'Do not retry unchanged archive queries or select a first-hint referent by chronology. A different source link/capture needs affirmative provenance; label the inherited listing accordingly.'
},null,2));
