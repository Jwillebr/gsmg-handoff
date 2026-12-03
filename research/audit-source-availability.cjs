// S75: analyze one captured source-availability check; never refetch on replay.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const directory = '.gsmg-private/source-availability-S75';
const metadata = fs.readFileSync(`${directory}/responses.json`), captured = read(`${directory}/responses.json`);
const prior = { salphaseion: '.gsmg-private/sources/salphaseion-2026-11-27.html',
  poster: '.gsmg-private/sources/puzzle-live-2026-11-27.png', grid: '.gsmg-private/sources/grid-live-2026-11-27.png' };
assert.equal(captured.length, 3);
const sources = captured.map(r => {
  assert.ok(prior[r.name]);
  const body = fs.readFileSync(`${directory}/${r.name}.bin`), old = fs.readFileSync(prior[r.name]);
  assert.equal(body.length, r.bytes);
  return { ...r, bodySha256: digest(body), priorSnapshotSha256: digest(old), exactPriorSnapshotMatch: body.equals(old) };
});
const itchMeta = fs.readFileSync(`${directory}/itch-response.json`), itch = JSON.parse(itchMeta);
const itchBody = fs.readFileSync(itch.bodyFile);
assert.equal(digest(itchBody), itch.bodySha256); assert.equal(itchBody.length, itch.bodyBytes);
const errorMessagePresent = /couldn(?:&#0*39;|')t find your page/i.test(itchBody.toString('utf8'));
assert.equal(itch.observedHttpStatus, 404); assert.ok(errorMessagePresent);
console.log(JSON.stringify({ id: 'S75-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), captureMetadataSha256: digest(metadata),
  hypothesis: 'The handoff creator-listing link still supplies live comments; if it fails, determine whether the direct puzzle inputs are also unavailable or changed.',
  directPuzzleSources: sources,
  creatorListing: { ...itch, metadataSha256: digest(itchMeta), notFoundBodyMessagePresent: errorMessagePresent },
  finding: 'The historical itch.io listing returns HTTP 404 and a not-found page, so it cannot currently supply live comments. All three directly fetched puzzle resources return 200 and exactly match their prior source snapshots. The listing failure does not establish removal or alteration of the puzzle-specific inputs.',
  counts: { capturedResources: 4, directPowerShellGetAttempts: captured.length + itch.directGetAttempts,
    additionalWebFetch: 'One unsuccessful web-tool retrieval of the listing; search snippets were not treated as current response evidence',
    matchingOriginalPuzzleBodies: sources.filter(r => r.status === 200 && r.exactPriorSnapshotMatch).length },
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; source provenance/availability experiment',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'Statuses are point-in-time observations, not permanent deletion claims. This capture establishes no new hints, domain ownership or history of the listing. No page scripts, sign-in, forms or comments were executed/submitted. Analysis replay uses cached captures only, and older source files are not overwritten.'
}, null, 2));
