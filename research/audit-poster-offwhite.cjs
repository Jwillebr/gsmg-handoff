// S51: predict preservation of the small image's FE patch in the larger poster.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { digest, loadTargets } = require('./tester.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const imagePath = '.gsmg-private/sources/puzzle-live-2026-11-27.png';
const image = fs.readFileSync(imagePath);
assert.equal(digest(image), '38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830');
const small = read('research/grid-palette-2026-11-28.json');
assert.equal(small.palette.fefefe, 625);
assert.deepEqual(small.offWhiteCells, { '7,4': 625 });
const directory = '.gsmg-private/poster-offwhite-S51';
fs.mkdirSync(directory, { recursive: true });
const output = `${directory}/measurement.json`, helper = 'research/measure-poster-offwhite.ps1';
const run = spawnSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', helper,
  '-ImagePath', imagePath, '-OutputPath', output], { encoding: 'utf8' });
if (run.status !== 0) throw new Error(run.stderr || run.stdout);
const measured = read(output), bounds = measured.offWhiteBoundsInclusive;
assert.equal(Object.values(measured.palette).reduce((a, b) => a + b, 0), 1047 * 1047);
const centerCells = measured.cellsWithOffWhiteOrPredictedCell.filter(c => c.interiorOffWhitePixels > 0);
const predictedInterior = centerCells.length === 1 && centerCells[0].rowZeroBased === 7 && centerCells[0].columnZeroBased === 4
  && centerCells[0].interiorOffWhitePixels === centerCells[0].interiorPixels;
const old = small.offWhiteBoundsZeroBased;
const predictedBounds = [3 * old.minX, 3 * old.minY, 3 * (old.maxX + 1) - 1, 3 * (old.maxY + 1) - 1];
assert.deepEqual(bounds, predictedBounds);
assert.equal(measured.palette.fefefe, small.palette.fefefe * 9);
assert.equal(measured.palette.fefefe, (bounds[2] - bounds[0] + 1) * (bounds[3] - bounds[1] + 1));
assert.ok(predictedInterior);
console.log(JSON.stringify({ id: 'S51-2026-11-30', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), measurementHelperSha256: digest(fs.readFileSync(helper)),
  sources: { posterUrl: 'https://gsmg.io/puzzle', posterSha256: digest(image),
    smallUrl: small.source, smallSha256: small.imageSha256, retrieved: '2026-11-27; verified cached images reused',
    smallPaletteArtifactSha256: digest(fs.readFileSync('research/grid-palette-2026-11-28.json')) },
  hypothesis: 'If the single FEFEFE patch is preserved in the poster rather than confined to the small image, the same logical cell should contain FEFEFE across its interior.',
  measurement: measured,
  checks: { predictedCellInteriorEntirelyFe: predictedInterior, exactThreefoldPatchBounds: predictedBounds,
    matchesThreefoldBounds: true, pixelCountNineTimesSmall: true, filledBoundingRectangle: true },
  finding: 'The poster grid contains exactly one filled 75x75 FEFEFE rectangle, precisely the threefold bounds of the small 25x25 patch. The fixed cell interior is entirely FEFEFE; tiny counts in adjacent floor bins are boundary overlap, not extra gray cells. The anomaly is present in both files, not a small-file-only effect.',
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; cross-image pixel prediction',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  next: 'Preservation supports treating the FE patch as shared source content; it does not specify a DEL operation. Seek an independent operator/payload prediction and do not repeat S43 bit deletion or S9 route mutations.',
  limitations: 'The images may share an ancestor; they are not independent witnesses of author intent. Exact preservation is compatible with copying/resizing a preexisting color choice. No general absence-of-steganography or cipher solution claim follows. Only the top grid square is censused.'
}, null, 2));
