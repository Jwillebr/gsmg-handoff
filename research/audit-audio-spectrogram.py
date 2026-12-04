"""S79: reproduce the archived stereo-difference clue; no password search."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
from datetime import datetime, timezone

import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

root = Path('.gsmg-private/audio-S79')
sys.path.insert(0, str((root / 'tools').resolve()))
import imageio_ffmpeg

audio = root / 'puzzlepiece.mp3'
raw = audio.read_bytes()
blob = hashlib.sha1(b'blob ' + str(len(raw)).encode() + b'\0' + raw).hexdigest()
assert blob == '5103e8f1d4b378a646548156ba23ed523b23e5a9'
export_raw = Path('.gsmg-private/sources/telegram-puzzle-2026-09-13.json').read_bytes()
assert hashlib.sha256(export_raw).hexdigest() == '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505'
messages = json.loads(export_raw)['messages']
context = [next(m for m in messages if m['id'] == i) for i in [5335, 6706, 6707]]
assert context[2]['from_id'] == 'user750026879'
# Visual transcription of the rendered source, inspected separately after rendering.
# This is a known historical clue, not a generated password or automatic OCR result.
visual_hex = '48 41 53 48 54 48 45 54 45 58 54'
assert bytes.fromhex(visual_hex).decode('ascii') == 'HASHTHETEXT'
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
sample_rate = 44100
command = [ffmpeg, '-hide_banner', '-i', str(audio), '-f', 'f32le',
           '-acodec', 'pcm_f32le', '-ac', '2', '-ar', str(sample_rate), 'pipe:1']
process = subprocess.run(command, capture_output=True, check=True)
(root / 'decoder-log.txt').write_bytes(process.stderr)
pcm = np.frombuffer(process.stdout, dtype='<f4').reshape(-1, 2).astype(np.float64)
assert len(pcm) > 2048
assert np.isfinite(pcm).all()
summed = (pcm[:, 0] + pcm[:, 1]) / 2
difference = (pcm[:, 0] - pcm[:, 1]) / 2
# Algebraic fixture: equal channels cancel; opposite channels survive.
fixture = np.array([0.0, 0.5, -0.5, 1.0])
assert np.array_equal((fixture - fixture) / 2, np.zeros(4))
assert np.array_equal((fixture - (-fixture)) / 2, fixture)
window_length, hop = 2048, 128
def spectrum(signal):
    windows = np.lib.stride_tricks.sliding_window_view(signal, window_length)[::hop]
    power = np.abs(np.fft.rfft(windows * np.hanning(window_length), axis=1)) ** 2
    db = 10 * np.log10(np.maximum(power, 1e-20))
    return db.T

fig, axes = plt.subplots(2, 1, figsize=(18, 8), sharex=True, sharey=True)
for ax, signal, name in zip(axes, [summed, difference], ['Stereo sum (L+R)/2', 'Stereo difference (L-R)/2']):
    db = spectrum(signal)
    ax.imshow(db, origin='lower', aspect='auto', cmap='magma',
              extent=[window_length/(2*sample_rate),
                      ((db.shape[1]-1)*hop+window_length/2)/sample_rate,
                      0, sample_rate/2], vmin=float(db.max()-75), vmax=float(db.max()))
    ax.set_ylim(0, 12000)
    ax.set_ylabel('Frequency (Hz)')
    ax.set_title(name)
axes[-1].set_xlabel('Time (seconds)')
fig.tight_layout()
figure = root / 'sum-and-difference.png'
fig.savefig(figure, dpi=130)
plt.close(fig)
targets = json.loads(subprocess.run(['node', '-e',
    "console.log(JSON.stringify(require('./research/tester.cjs').loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))))"],
    capture_output=True, check=True, text=True).stdout)
result = {
    'id': 'S79-2026-12-03', 'auditedAt': datetime.now(timezone.utc).isoformat(),
    'generatorSha256': hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
    'source': 'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/evidence/decentraland/puzzlepiece.mp3',
    'retrieved': '2026-12-04 UTC', 'sourceBytes': len(raw), 'gitBlobSha1': blob,
    'sourceSha256': hashlib.sha256(raw).hexdigest(),
    'archiveConcordance': {'secondRepository': 'https://github.com/lelicopter/mp3hacker/blob/master/test.mp3',
                          'secondRepositoryReportedGitBlobSha1': '5103e8f1d4b378a646548156ba23ed523b23e5a9',
                          'checked': 'GitHub contents API metadata, 2026-12-04 UTC; identical Git blob id and length, not a second download',
                          'exportSha256': hashlib.sha256(export_raw).hexdigest(),
                          'context': [{'id': m['id'], 'fromId': m['from_id'],
                                       'createdUtc': datetime.fromtimestamp(int(m['date_unixtime']), timezone.utc).isoformat(),
                                       'editedUtc': datetime.fromtimestamp(int(m['edited_unixtime']), timezone.utc).isoformat() if m.get('edited_unixtime') else None}
                                      for m in context],
                          'limitation': 'The matching current archives and solver-linked context support continuity, not fresh creator provenance or independent historical timestamping; record 6707 was edited later.'},
    'decoder': {'imageioFfmpegVersion': imageio_ffmpeg.__version__,
                'ffmpegVersion': subprocess.run([ffmpeg, '-version'], capture_output=True, check=True).stdout.decode().splitlines()[0],
                'ffmpegBinarySha256': hashlib.sha256(Path(ffmpeg).read_bytes()).hexdigest(),
                'output': 'float32 little-endian stereo, 44100 Hz',
                'samplesPerChannel': len(pcm), 'durationSeconds': len(pcm)/sample_rate,
                'stderrSha256': hashlib.sha256(process.stderr).hexdigest()},
    'transform': {'signals': ['(L+R)/2 control', '(L-R)/2 claimed extraction'],
                  'fftLength': window_length, 'hopSamples': hop, 'window': 'numpy.hanning symmetric',
                  'displayFrequencyRangeHz': [0, 12000], 'displayDynamicRangeDb': 75},
    'checks': {'gitBlobIdentity': True, 'finitePcm': True, 'channelAlgebraFixtures': True},
    'privateFigureSha256': hashlib.sha256(figure.read_bytes()).hexdigest(),
    'visualInspection': {'manualTranscriptionHex': visual_hex, 'hexToAscii': 'HASHTHETEXT',
                         'sumControl': 'Noise obscures the glyph sequence; stereo difference exposes it.',
                         'caveat': 'Visual reading with the inherited expected clue known; not blind OCR. Three vertical disturbances remain and are not interpreted as additional instructions.'},
    'cryptography': {'passwords': 0, 'aesDecryptions': 0, 'KDF': 'none; audio source-clue audit', 'targets': targets},
    'limits': 'Community-hosted audio archive, not a fresh creator/Decentraland retrieval. Decoder may conceal damaged MP3 frames; inspect saved log. Spectrogram needs visual reading; a known clue does not validate an unknown AES decryption. No embedded bytes, keys or password variants extracted.'
}
print(json.dumps(result, indent=2))
