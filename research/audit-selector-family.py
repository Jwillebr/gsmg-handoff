"""S162: reconstruct a published generator, without rerunning its crypto search."""
import hashlib
import itertools
import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sha = lambda b: hashlib.sha256(b).hexdigest()
OUT = ROOT / 'research/selector-family-S162.json'
generator = sha(Path(__file__).read_bytes())
refraw = (ROOT / '.gsmg-private/sources/selector-reference-S162.json').read_bytes()
assert sha(refraw) == '3e7f0a560e6d6224bb801fd4b15e8072712baea79e2129921089fa8217e73791'
ref = json.loads(refraw)
decoded = (ROOT / '.gsmg-private/bifid-S5/decoded.txt').read_bytes()
assert sha(decoded) == '0c5d984f90e9baefc09f1d3888e62acbd101f9b0194887e2ae88fc6c9967745e'
if OUT.exists():
    assert json.loads(OUT.read_text(encoding='utf-8'))['generatorSha256'] == generator
    print('S162 complete; generator reconstruction skipped.')
    raise SystemExit()
d = decoded.decode('ascii')
keep = [i for i, c in enumerate(d[1::2]) if c not in 'IO']
payload = ''.join(d[2*i+1] for i in keep)
selector = ''.join(d[2*i] for i in keep)
assert len(payload) == len(selector) == 256
assert sha(payload.encode()) == ref['payloadSha256']
assert sha(selector.encode()) == ref['selectorSha256']
square = 'DBIFHCEGAKLMNOPQRSTUVWXYZ'
alpha = ''.join(sorted(set(payload)))
maps = {
    'ascii-upper': list(map(ord, payload)),
    'ascii-lower': list(map(ord, payload.lower())),
    'A0Z25': [ord(c)-65 for c in payload],
    'A1Z26': [ord(c)-64 for c in payload],
    'rank0': [alpha.index(c) for c in payload],
    'rank1': [alpha.index(c)+1 for c in payload],
    'square0': [square.index(c) for c in payload],
    'square1': [square.index(c)+1 for c in payload],
}
materials, packed = set(), set()
paths = 0
for perm in itertools.permutations((2, 3, 5, 7)):
    assignment = dict(zip('BCDE', perm))
    for values in maps.values():
        for frame in ('msb7', 'msb8', 'lsb'):
            bits = []
            for value, state in zip(values, selector):
                p = assignment[state]
                shift = 7-p if frame == 'msb7' else 8-p if frame == 'msb8' else p-1
                bit = (value >> shift) & 1
                # Separate string-index expression verifies bit convention.
                text = format(value, '07b' if frame == 'msb7' else '08b')
                assert bit == int(text[-p] if frame == 'lsb' else text[p-1])
                bits.append(bit)
            for reverse in (False, True):
                ordered = bits[::-1] if reverse else bits
                for complement in (False, True):
                    text = ''.join(str(b ^ complement) for b in ordered)
                    raw = int(text, 2).to_bytes(32, 'big')
                    packed.add(raw)
                    materials.update((raw, raw.hex().encode(), text.encode()))
                    paths += 3
hashes = sorted(sha(b) for b in materials)
assert hashes == sorted(ref['recordHashes'])
assert (paths, len(materials), len(packed)) == (6912, 5328, 1776)

def static_possible(bits, letters):
    mapping = {}
    for c, b in zip(letters, bits):
        if c in mapping and mapping[c] != b:
            return False
        mapping[c] = b
    return True

assert static_possible([0, 1, 0], 'ABA')
assert not static_possible([0, 1], 'AA')
forward = reverse = 0
for raw in packed:
    bits = [int(b) for b in format(int.from_bytes(raw, 'big'), '0256b')]
    forward += static_possible(bits, payload)
    reverse += static_possible(bits, payload[::-1])
assert forward == reverse == 0
result = dict(id='S162-2026-12-18', complete=True,
    auditedAt=datetime.now(timezone.utc).isoformat(), generatorSha256=generator,
    sources=dict(retrieved='2026-12-18',
        codeUrl='https://github.com/turjaun985123/gsmgiopuzzle/blob/main/experiments/072-prime-bit-selector-2026-10-14/selector_probe.py',
        reportUrl=ref['url'], extractedReferenceSha256=sha(refraw),
        cachedCodeSha256=sha((ROOT/'.gsmg-private/sources/selector-code-S162.py').read_bytes())),
    inputs=dict(decodedSha256=sha(decoded), payloadSha256=sha(payload.encode()),
                selectorSha256=sha(selector.encode()), sourcePageRetrieved='2026-11-27'),
    results=dict(labeledMaterials=paths, distinctMaterials=len(materials),
        distinctPackedStreams=len(packed), exactPublishedMaterialHashSetMatch=True,
        sortedMaterialHashListSha256=sha(('\n'.join(hashes)+'\n').encode()),
        staticForwardRepresentable=forward, staticReverseRepresentable=reverse,
        bitConventionsVerifiedByStringIndexing=True, staticMembershipFixtures=2),
    scope='Generator and nonmembership audit only. Does not reproduce published AES/address negatives, 391 padding events or structured-plaintext classifications.',
    passwordsEvaluated=0, aesDecryptions=0, addressDerivations=0, kdf=None,
    next='Avoid repeating this published generator. Its structural coverage is reproduced; cryptographic negatives remain external claims.')
OUT.write_text(json.dumps(result, indent=2)+'\n', encoding='utf-8')
print(json.dumps(result['results']))
