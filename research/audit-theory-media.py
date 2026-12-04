"""S85: inspect a metadata-compatible reply animation, not a physics-keyword sweep."""
import hashlib
import json
import pathlib
import subprocess
import sys
from datetime import datetime, timezone
from PIL import Image

root = pathlib.Path('.gsmg-private/theory-media-S85')
sys.path.insert(0, str(pathlib.Path('.gsmg-private/audio-S79/tools').resolve()))
import imageio_ffmpeg
sha = lambda b: hashlib.sha256(b).hexdigest()
export_raw = pathlib.Path('.gsmg-private/sources/telegram-puzzle-2026-09-13.json').read_bytes()
assert sha(export_raw) == '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505'
messages = {m['id']: m for m in json.loads(export_raw)['messages']}
question, remark, response = (messages[i] for i in (8308, 8354, 8358))
assert 'physics Theory of Everything' in question['text']
assert remark['from_id'] == response['from_id'] == 'user9815232'
assert response['reply_to_message_id'] == question['id']
assert not response.get('edited_unixtime')
assert remark.get('edited_unixtime')
assert not remark.get('reply_to_message_id')
assert response['file_size'] == 21797
assert (response['width'], response['height']) == (220, 302)
inventory_raw = (root / 'inventory.json').read_bytes()
inventory = json.loads(inventory_raw)
assert not inventory['truncated'] and len(inventory['matches']) == 1
entry = inventory['matches'][0]
media = root / 'animation-4.gif.mp4'
raw = media.read_bytes()
blob = hashlib.sha1(b'blob ' + str(len(raw)).encode() + b'\0' + raw).hexdigest()
assert blob == entry['sha'] == 'bc563ef2684bf5841aa7dc1ee4674db51ba7f131'
assert len(raw) == response['file_size']
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
decoded = subprocess.run([ffmpeg, '-hide_banner', '-i', str(media), '-f', 'rawvideo',
                          '-pix_fmt', 'rgb24', 'pipe:1'], capture_output=True, check=True)
(root / 'decoder-log.txt').write_bytes(decoded.stderr)
assert b'220x302' in decoded.stderr and b'10 fps' in decoded.stderr
assert b'Duration: 00:00:00.70' in decoded.stderr
w, h = response['width'], response['height']
size = w * h * 3
assert len(decoded.stdout) % size == 0
frames = len(decoded.stdout) // size
assert frames == 7
sheet = Image.new('RGB', (w * 4, h * 2), 'white')
for i in range(frames):
    frame = Image.frombytes('RGB', (w, h), decoded.stdout[i*size:(i+1)*size])
    sheet.paste(frame, ((i % 4)*w, (i // 4)*h))
sheet_path = root / 'all-frames.png'
sheet.save(sheet_path)
targets = json.loads(subprocess.run(['node', '-e',
    "console.log(JSON.stringify(require('./research/tester.cjs').loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))))"],
    capture_output=True, check=True, text=True).stdout)
records = []
for m in (question, messages[8309], remark, messages[8357], response):
    records.append({'id': m['id'], 'fromId': m['from_id'], 'replyTo': m.get('reply_to_message_id'),
                    'createdUtc': datetime.fromtimestamp(int(m['date_unixtime']), timezone.utc).isoformat(),
                    'editedUtc': datetime.fromtimestamp(int(m['edited_unixtime']), timezone.utc).isoformat() if m.get('edited_unixtime') else None})
print(json.dumps({
    'id': 'S85-2026-12-04', 'auditedAt': datetime.now(timezone.utc).isoformat(),
    'generatorSha256': sha(pathlib.Path(__file__).read_bytes()), 'exportSha256': sha(export_raw),
    'source': 'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/' + entry['path'].replace(' ', '%20'),
    'retrieved': '2026-12-04 UTC', 'sourceBytes': len(raw), 'gitBlobSha1': blob, 'sourceSha256': sha(raw),
    'inventorySha256': sha(inventory_raw), 'inventoryTreeSha': inventory['treeSha'],
    'hypothesis': 'A recoverable reply animation might disambiguate the creator-attributed theory-of-everything remark into a concrete physics/cipher instruction.',
    'context': records,
    'attachmentMatch': {'exportFileName': response['file_name'], 'archivedPath': entry['path'],
                        'byteCountMatches': True, 'dimensionsMatch': True,
                        'exportDurationSeconds': response['duration_seconds'],
                        'decodedFrames': frames, 'decodedDurationSeconds': 0.7,
                        'durationCaveat': 'Export reports integer 1 second; decoder reports 0.70 seconds at 10 fps.',
                        'uniqueSameSizeArchiveEntry': True,
                        'identityCaveat': 'Metadata-compatible candidate; export has no media-content hash or explicit mapping to this renamed archive path.'},
    'decoder': {'version': subprocess.run([ffmpeg, '-version'], capture_output=True, check=True).stdout.decode().splitlines()[0],
                'binarySha256': sha(pathlib.Path(ffmpeg).read_bytes()), 'pixelFormat': 'rgb24',
                'dimensions': [w, h], 'privateContactSheetSha256': sha(sheet_path.read_bytes())},
    'visualInspection': {'framesInspected': frames, 'caption': "YOU DON'T SAY...",
                         'observation': 'A reaction animation with the same caption across all seven frames; no displayed equation or cipher recipe identified.',
                         'method': 'Direct inspection of a contact sheet; no OCR or media enhancement.'},
    'result': 'The recovered compatible media supplies reaction context, not a concrete scientific theory, parameter or transformation. The edited theory remark remains authentic only as an attributed current export record, with no specific physics algorithm established.',
    'cryptography': {'passwords': 0, 'aesDecryptions': 0, 'KDF': 'none; source-context/media audit', 'targets': targets},
    'limitations': 'The metadata match is strong but not cryptographic proof that this is exactly message 8358. Sarcasm and social context do not rule out a secondary hint. No particular physicist, book, equation or password can be selected from this evidence.',
    'next': 'Do not launch theory-of-everything keyword or physics-cipher sweeps; require an explicit operator or independently reproducible gate. Do not repeat this attachment inspection unchanged.'
}, indent=2))
