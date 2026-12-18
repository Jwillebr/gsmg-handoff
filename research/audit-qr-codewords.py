"""S159: inspect native QR framing, then regenerate all binary modules."""
import hashlib
import importlib.metadata
import inspect
import json
from datetime import datetime, timezone
from pathlib import Path
import numpy as np
from PIL import Image
import qrcode
from qrcode import base, util

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'research/qr-codewords-S159.json'
sha = lambda b: hashlib.sha256(b).hexdigest()
generator = sha(Path(__file__).read_bytes())
raw = (ROOT / '.gsmg-private/sources/puzzle-live-2026-11-27.png').read_bytes()
assert sha(raw) == '38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830'
if OUT.exists():
    assert json.loads(OUT.read_text(encoding='utf-8'))['generatorSha256'] == generator
    print('S159 complete; codeword audit skipped.')
    raise SystemExit()
im = np.array(Image.open(ROOT / '.gsmg-private/sources/puzzle-live-2026-11-27.png').convert('L'))
m = im[1292:1520:7, 4:232:7] < 128
assert m.shape == (33, 33)
assert sha(m.astype(np.uint8).tobytes()) == '6af27552dcf0d410afff9c67f76be9d19495dd678fd65f8ba3e37e5b484ea5dd'
n = 33
vertical = sum(int(m[i if i < 6 else i+1 if i < 8 else n-15+i, 8]) << i for i in range(15))
horizontal = sum(int(m[8, n-i-1 if i < 8 else 7 if i == 8 else 15-i-1]) << i for i in range(15))
formats = [d for d in range(32) if util.BCH_type_info(d) == vertical == horizontal]
assert len(formats) == 1
d = formats[0]
ecc, mask_id = d >> 3, d & 7
q = qrcode.QRCode(version=4, error_correction=ecc, border=0, mask_pattern=mask_id)
q.modules_count = n
q.modules = [[None] * n for _ in range(n)]
for r, c in ((0, 0), (26, 0), (0, 26)):
    q.setup_position_probe_pattern(r, c)
q.setup_position_adjust_pattern()
q.setup_timing_pattern()
q.setup_type_info(False, mask_id)
bits, row, direction = [], n-1, -1
mask = util.mask_func(mask_id)
for column in range(n-1, 0, -2):
    if column <= 6:
        column -= 1
    while True:
        for c in (column, column-1):
            if q.modules[row][c] is None:
                bits.append(int(m[row, c]) ^ int(mask(row, c)))
        row += direction
        if not 0 <= row < n:
            row -= direction
            direction *= -1
            break
assert len(bits) == 807
words = bytes(sum(bits[i+j] << (7-j) for j in range(8)) for i in range(0, 800, 8))
blocks = base.rs_blocks(4, ecc)
assert [(b.total_count, b.data_count) for b in blocks] == [(100, 80)]
position = 0
def take(count):
    global position
    value = 0
    for b in bits[position:position+count]:
        value = value * 2 + b
    position += count
    return value

# Parse observed framing before selecting a matching encoder recipe.
assert take(4) == 7
assignment = take(8)
assert assignment == 26
assert take(4) == 4
length = take(8)
payload = bytes(take(8) for _ in range(length))
assert sha(payload) == 'ac3ff50c0b294480714198a7827b64854c29508e53f8a278a5f334b9884647bd'
assert take(4) == 0
alignment = (-position) % 8
assert take(alignment) == 0
pad_start = position // 8
pad = words[pad_start:80]
assert pad == bytes(0xec if i % 2 == 0 else 0x11 for i in range(len(pad)))
assert bits[800:] == [0] * 7

# Rebuild data, padding, RS parity and raster from parsed public content.
buf = util.BitBuffer()
buf.put(7, 4)
buf.put(assignment, 8)
buf.put(4, 4)
buf.put(len(payload), 8)
for b in payload:
    buf.put(b, 8)
buf.put(0, 4)
while len(buf) % 8:
    buf.put_bit(False)
for i in range((640-len(buf)) // 8):
    buf.put(0xec if i % 2 == 0 else 0x11, 8)
generated = bytes(util.create_bytes(buf, blocks))
assert generated == words
q.data_cache = list(generated)
q.makeImpl(False, mask_id)
different = int(np.count_nonzero(np.array(q.modules) != m))
assert different == 0
result = dict(status='complete', completedUtc=datetime.now(timezone.utc).isoformat(),
    generatorSha256=generator, posterSha256=sha(raw), posterRetrieved='2026-11-27',
    library=dict(name='qrcode', version=importlib.metadata.version('qrcode'),
                 mainSourceSha256=sha(Path(inspect.getfile(qrcode.QRCode)).read_bytes()),
                 utilSourceSha256=sha(Path(inspect.getfile(util)).read_bytes())),
    results=dict(version=4, side=33, formatCopies=[vertical, horizontal],
        formatData=d, formatBitErrors=0, errorCorrection='L', mask=mask_id,
        eciAssignment=assignment, mode='byte', payloadBytes=length,
        payloadSha256=sha(payload), totalCodewords=100, dataCodewords=80,
        parityCodewords=20, paddingBytes=pad.hex(), remainderBits=bits[800:],
        codewordsSha256=sha(words), regeneratedCodewordsMatch=True,
        comparedModules=1089, differentModules=different),
    method='Extract both format copies; unmask zigzag codewords; parse ECI and byte segment, terminator and pad; regenerate RS parity and binary raster.',
    exploration='Initial single byte-only encoding differed at 344 modules; raw framing inspection revealed ECI 26. No mask/segment search.',
    sources=['https://gsmg.io/puzzle',
        'https://github.com/lincolnloop/python-qrcode/blob/main/qrcode/main.py',
        'https://github.com/zxing/zxing/blob/master/core/src/main/java/com/google/zxing/common/CharacterSetECI.java'],
    documentationRetrieved='2026-12-18',
    scope='Exact binary representation only; format/mask/ECI selection and gray sprite intent remain unconstrained.',
    passwords=0, decryptions=0, kdf=None)
OUT.write_text(json.dumps(result, indent=2)+'\n', encoding='utf-8')
print(json.dumps(result['results']))
