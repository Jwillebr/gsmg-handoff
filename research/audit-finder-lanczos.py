"""S158: test one fixed ordinary-resampling explanation for the finder texture."""
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path
import numpy as np
import PIL
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'research/finder-lanczos-S158.json'
sha = lambda b: hashlib.sha256(b).hexdigest()
generator = sha(Path(__file__).read_bytes())
raw = (ROOT / '.gsmg-private/sources/puzzle-live-2026-11-27.png').read_bytes()
assert sha(raw) == '38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830'
if OUT.exists():
    previous = json.loads(OUT.read_text(encoding='utf-8'))
    assert previous['generatorSha256'] == generator
    print('S158 complete; fixed model not repeated.')
    raise SystemExit()

# Standard 7/5/3 finder; no input texture, offset fitting, or filter search.
template = np.array([
    [0 if r in (0, 6) or c in (0, 6) or (2 <= r <= 4 and 2 <= c <= 4)
     else 255 for c in range(7)] for r in range(7)], dtype=np.uint8)
model = np.array(Image.fromarray(template).resize((49, 49), Image.Resampling.LANCZOS))
original = np.array(Image.open(ROOT / '.gsmg-private/sources/puzzle-live-2026-11-27.png')
                    .convert('RGB').crop((1, 1289, 50, 1338)))
assert sha(original.tobytes()) == '64d157f0f51b4c822a3336fc6e65a7a9f4aa2d7e51fecd48db392d2a2cf39bdb'
assert np.array_equal(original[:, :, 0], original[:, :, 1])
assert np.array_equal(original[:, :, 0], original[:, :, 2])
plane = original[:, :, 0]
error = np.abs(model.astype(np.int16) - plane.astype(np.int16))
result = dict(
    status='complete', completedUtc=datetime.now(timezone.utc).isoformat(),
    generatorSha256=generator,
    inputs=dict(posterSha256=sha(raw), retrievalDate='2026-11-27',
                sourceUrl='https://gsmg.io/puzzle', finderRgbSha256=sha(original.tobytes())),
    model=dict(template='7x7 standard finder: dark outer border and central 3x3',
               templateSha256=sha(template.tobytes()), inputMode='L', outputSize=[49, 49],
               filter='Pillow Image.Resampling.LANCZOS', pillowVersion=PIL.__version__,
               modelPlaneSha256=sha(model.tobytes()), testedModels=1),
    results=dict(comparedPixels=2401, differentPixels=int(np.count_nonzero(error)),
                 maximumAbsoluteError=int(error.max()),
                 modelGrayPixels=int(np.count_nonzero((model > 0) & (model < 255))),
                 originalGrayPixels=int(np.count_nonzero((plane > 0) & (plane < 255))),
                 exactMatch=bool(np.array_equal(model, plane))),
    scope='Excludes only this fixed Pillow Lanczos 7-to-49 enlargement; no inference about other renderers or intent.',
    passwords=0, decryptions=0, kdf=None)
OUT.write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
print(json.dumps(result['results']))
