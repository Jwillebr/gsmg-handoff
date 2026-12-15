"""S137: independently transcribe the archived binary-hint image from pixels."""
import collections
import hashlib
import json
import pathlib
import re
from datetime import datetime, timezone
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
sha = lambda b: hashlib.sha256(b).hexdigest()
out = ROOT / 'research/binary-hint-image-S137.json'
path = ROOT / '.gsmg-private/sources/hint-image-S137.png'
raw = path.read_bytes()
assert sha(raw) == '5dddf73995c45497facb034e3d38d2bbbe3642603b15fce22e118d34209c0197'
blob = hashlib.sha1(b'blob ' + str(len(raw)).encode() + b'\0' + raw).hexdigest()
assert blob == '1c7da1221bbe5fce0e4e35143caa7c0ecc2f0280'
corpus = (ROOT / '.gsmg-private/sources/telegram-puzzle-2026-09-13.json').read_bytes()
assert sha(corpus) == '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505'
generator = sha(pathlib.Path(__file__).read_bytes())
if out.exists():
    old = json.loads(out.read_text())
    assert old['generatorSha256'] == generator
    print('S137 complete; repeat skipped.')
    raise SystemExit()

def runs(values):
    groups = []
    for v in values:
        if not groups or v > groups[-1][-1] + 1:
            groups.append([v])
        else:
            groups[-1].append(v)
    return groups

def enclosed_white(mask, xs, ys):
    # Flood-fill the background around a digit: 0 has an enclosed hole; 1 does not.
    x0, x1, y0, y1 = min(xs)-1, max(xs)+1, min(ys)-1, max(ys)+1
    white = {(x,y) for y in range(y0,y1+1) for x in range(x0,x1+1) if (x,y) not in mask}
    seen = {(x0,y0)}
    todo = [(x0,y0)]
    while todo:
        x,y = todo.pop()
        for p in [(x-1,y),(x+1,y),(x,y-1),(x,y+1)]:
            if p in white and p not in seen:
                seen.add(p)
                todo.append(p)
    return len(white-seen)

with Image.open(path) as source:
    assert source.size == (551,760)
    im = source.convert('RGB')
    passes = []
    payloads = []
    for threshold in [420,450,480]:
        # Fixed observed message rectangle excludes sender, date and timestamp.
        mask = {(x,y) for y in range(59,749) for x in range(63,443)
                if sum(im.getpixel((x,y))) < threshold}
        row_groups = runs(sorted({y for x,y in mask}))
        assert len(row_groups) == 33
        lines = []
        widths = collections.Counter()
        for ys in row_groups:
            glyphs = runs(sorted({x for x,y in mask if y in ys}))
            assert len(glyphs) == (8 if len(lines)==32 else 40)
            bits = ''
            for xs in glyphs:
                widths[len(xs)] += 1
                by_width = '1' if len(xs)<=5 else '0'
                by_hole = '0' if enclosed_white(mask,xs,ys)>0 else '1'
                assert by_width == by_hole
                bits += by_hole
            lines.append(bits)
        bits = ''.join(lines)
        assert len(bits) == 1288
        payload = bytes(int(bits[i:i+8],2) for i in range(0,len(bits),8))
        payloads.append(payload)
        passes.append(dict(thresholdRgbSum=threshold,rows=len(lines),digits=len(bits),
                           glyphWidths=dict(widths),widthAndHoleClassifiersAgree=True,
                           byteSha256=sha(payload)))
assert payloads[0] == payloads[1] == payloads[2]
payload = payloads[0]
assert sha(payload) == 'ca3d8ab58d893c9a3b955adbdb4f6bf812dd86941401f2d583729e1c1e16c5f5'
messages = json.loads(corpus)['messages']
msg = next(m for m in messages if m['id']==8446)
text = msg['text']
if isinstance(text,list):
    text = ''.join(t if isinstance(t,str) else t.get('text','') for t in text)
tokens = re.findall(r'(?<![01])[01]{8}(?![01])',text)
assert len(tokens) == 161
assert payload == bytes(int(t,2) for t in tokens)
decoded = bytes(int(f'{v:08b}'[::-1],2) for v in payload[::-1])
cached = (ROOT / '.gsmg-private/source-hints/message-8446-decoded.txt').read_bytes()
assert decoded == cached
assert sha(decoded) == 'd13afe77dd6969a438e2020cc3df22e0e7d589ae88196caa9162c9168e25a018'
report = dict(id='S137-2026-12-14',complete=True,auditedAt=datetime.now(timezone.utc).isoformat(),
              generatorSha256=generator,
              source=dict(url='https://github.com/Naddiseo/gsmgio-5btc-puzzle/blob/master/hints/2023-02-23.png',
                          retrievedDateUtc='2026-12-15',bytes=len(raw),sha256=sha(raw),gitBlobSha1=blob,
                          exportRetrieved='2026-11-28',exportSha256=sha(corpus),record=8446),
              model='Pixel transcription at three fixed intensity thresholds. Segment rows and digit columns; classify each glyph independently by width and enclosed background hole. No Telegram text or decoded language guides classification.',
              passes=passes,
              results=dict(tokens=161,digits=1288,rawByteSha256=sha(payload),allBytesEndIn110=all(v%8==6 for v in payload),
                           imageBytesEqualExportRecord=True,reversedBitstreamEqualsCachedHint=True,decodedSha256=sha(decoded)),
              kdf=None,passwords=0,aesDecryptions=0,
              limitations='Archive image and export agree byte-for-byte, but both are secondary copies; filename/date and visible sender label do not independently authenticate creator identity or original posting time. No new decoding rule, wording, field boundaries or solution is supplied.',
              next='Use the pinned image/export equality as provenance support. Do not repeat binary transcription or create another password family from this already decoded hint.')
out.write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report['results']))
