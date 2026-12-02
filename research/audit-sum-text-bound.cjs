// S62: count every complete contiguous sum partition without choosing a grid shape.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const artifact = fs.readFileSync('research/marker-alignment-S3.json');
const models = read('research/marker-alignment-S3.json').numericModels;
const printable = n => n >= 32 && n <= 126;
const letters = n => n >= 65 && n <= 90 || n >= 97 && n <= 122;
function partitions(values, allowed) {
  const prefix = [0]; for (const v of values) prefix.push(prefix.at(-1) + v);
  const dp = Array.from({ length: values.length + 1 }, () => new Map()); dp[0].set(0, 1n);
  for (let end = 1; end <= values.length; end++) for (let begin = 0; begin < end; begin++) {
    if (!allowed(prefix[end] - prefix[begin])) continue;
    for (const [length, count] of dp[begin]) dp[end].set(length + 1, (dp[end].get(length + 1) || 0n) + count);
  }
  return [...dp.at(-1)].sort((a, b) => a[0] - b[0]).map(([length, count]) => ({ characters: length, partitions: count.toString() }));
}
assert.deepEqual(partitions([32, 33, 34], printable), [
  { characters: 1, partitions: '1' }, { characters: 2, partitions: '2' }, { characters: 3, partitions: '1' }]);
assert.deepEqual(partitions([65, 66, 67, 68], letters), [{ characters: 4, partitions: '1' }]);
assert.deepEqual(partitions([65, -65, 66], letters), [{ characters: 1, partitions: '1' }]);
const results = models.map(model => {
  const total = model.values.reduce((a, b) => a + b, 0); assert.equal(total, model.total);
  const ascii = partitions(model.values, printable), alphabetic = partitions(model.values, letters);
  assert.ok(ascii.every(r => r.characters * 32 <= total && r.characters * 126 >= total));
  assert.ok(alphabetic.every(r => r.characters * 65 <= total && r.characters * 122 >= total));
  return { parsedCells: model.cells, total, signedValuesSha256: digest(JSON.stringify(model.values)),
    conservationMaximumPrintableCharacters: Math.floor(total / 32),
    conservationMaximumAlphabeticCharacters: Math.floor(total / 65),
    completePrintablePartitionsByLength: ascii, completeAlphabeticPartitionsByLength: alphabetic,
    maximumAchievedPrintableLength: Math.max(0, ...ascii.map(r => r.characters)),
    maximumAchievedAlphabeticLength: Math.max(0, ...alphabetic.map(r => r.characters)),
    alphabeticPartitionAtLeastFourCharactersExists: alphabetic.some(r => r.characters >= 4) };
});
assert.ok(results.every(r => !r.alphabeticPartitionAtLeastFourCharactersExists));
console.log(JSON.stringify({ id: 'S62-2026-12-02', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), inputs: { signedModelArtifactSha256: digest(artifact),
    dbbiSha256: read('research/prime-parser-S2.json').dbbiSha256,
    sourceUrl: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
    retrieved: '2026-11-27; existing verified S2/S3 artifacts reused' },
  model: 'Partition each full signed DBBI vector into nonempty contiguous groups; map each group sum directly to an ordinary ASCII character. No modulo, offset, omission, reordering, extra digits or guessed matrix shape.',
  conservation: 'Every full partition preserves total 101 or 262. Printable ASCII codes are at least 32; ASCII letters are at least 65. Counts cannot exceed floor(total/minimumCode), independent of signed intermediate entries.',
  positiveAndSignedFixtures: 3, results,
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; exhaustive dynamic-program count and conservation bounds',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'Exclusion covers the fixed signed-value model and complete contiguous partitions with direct ASCII sums. Interleaved matrix columns are not contiguous partitions, although the 101-total length bound covers any lossless grouping. This does not exclude short punctuation/digit strings, modular alphabets, numerical passwords or other operators. No decoded partitions or candidate passwords are emitted.'
}, null, 2));
