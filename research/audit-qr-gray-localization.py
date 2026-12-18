"""S157: localize every gray QR pixel and reconstruct from modules plus one sprite."""
import base64
import hashlib
import json
import pathlib
import subprocess
from datetime import datetime, timezone
import numpy as np
from PIL import Image

ROOT=pathlib.Path(__file__).resolve().parent.parent
sha=lambda b:hashlib.sha256(b).hexdigest()
OUT=ROOT/'research/qr-gray-localization-S157.json'
generator=sha(pathlib.Path(__file__).read_bytes())
raw=(ROOT/'.gsmg-private/sources/puzzle-live-2026-11-27.png').read_bytes()
assert sha(raw)=='38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830'
prior_raw=(ROOT/'research/merlon-native-geometry-S156.json').read_bytes()
prior=json.loads(prior_raw)
assert prior['results']['nativeFinderOrigins']==[[1,1289],[183,1289],[1,1471]]
if OUT.exists():
    old=json.loads(OUT.read_text(encoding='utf-8'))
    assert old['generatorSha256']==generator and old['inputs']['geometryArtifactSha256']==sha(prior_raw)
    print('S157 complete; repeated pixel inventory skipped.')
    raise SystemExit()
im=np.array(Image.open(ROOT/'.gsmg-private/sources/puzzle-live-2026-11-27.png').convert('RGB'))
qr=im[1289:1520,1:232]
assert qr.shape==(231,231,3)
assert np.array_equal(qr[:,:,0],qr[:,:,1]) and np.array_equal(qr[:,:,0],qr[:,:,2])
modules=np.zeros((33,33),dtype=np.uint8)
tile_types={0:set(),1:set()}
for r in range(33):
    for c in range(33):
        tile=qr[7*r:7*(r+1),7*c:7*(c+1)]
        dark=tile[:,:,0]<128
        assert dark.all() or not dark.any()
        value=int(dark.all())
        modules[r,c]=value
        tile_types[value].add(tile.tobytes())
plane=np.repeat(np.repeat((1-modules)*255,7,axis=0),7,axis=1)
ideal=np.repeat(plane[:,:,None],3,axis=2)
finder_mask=np.zeros((231,231),dtype=bool)
origins=[(0,0),(182,0),(0,182)]
sprite=qr[:49,:49].copy()
assert sha(sprite.tobytes())==prior['results']['nativeFinderRgbSha256']
rebuilt=ideal.copy()
per_finder=[]
for x,y in origins:
    finder_mask[y:y+49,x:x+49]=True
    current=qr[y:y+49,x:x+49]
    assert np.array_equal(current,sprite)
    rebuilt[y:y+49,x:x+49]=sprite
    per_finder.append(int(np.count_nonzero((current[:,:,0]>0)&(current[:,:,0]<255))))
gray=(qr[:,:,0]>0)&(qr[:,:,0]<255)
binary_residual=np.any(qr!=ideal,axis=2)
assert np.array_equal(gray,binary_residual)
assert not np.any(gray&~finder_mask)
assert np.array_equal(rebuilt,qr)
node=r"""
const fs=require('node:fs'),c=require('node:crypto'),a=JSON.parse(fs.readFileSync(0,'utf8'));
const n=231,out=Buffer.alloc(n*n*3),sprite=Buffer.from(a.sprite,'base64');
for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=a.rows[Math.floor(y/7)][Math.floor(x/7)]==='1'?0:255;out.fill(v,(y*n+x)*3,(y*n+x+1)*3);}
for(const [x0,y0] of [[0,0],[182,0],[0,182]])for(let y=0;y<49;y++)sprite.copy(out,((y0+y)*n+x0)*3,y*49*3,(y+1)*49*3);
process.stdout.write(JSON.stringify({bytes:out.length,sha256:c.createHash('sha256').update(out).digest('hex')}));
"""
node_input=json.dumps(dict(rows=[''.join(map(str,row)) for row in modules.tolist()],sprite=base64.b64encode(sprite.tobytes()).decode()))
independent=json.loads(subprocess.run(['node','-e',node],input=node_input,capture_output=True,text=True,check=True).stdout)
assert independent==dict(bytes=qr.nbytes,sha256=sha(qr.tobytes()))
report=dict(id='S157-2026-12-18',complete=True,auditedAt=datetime.now(timezone.utc).isoformat(),generatorSha256=generator,
    sources=dict(imageUrl='https://gsmg.io/puzzle',imageRetrieved='2026-11-27',imageSha256=sha(raw),
                 priorIssueUrl='https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/67'),
    inputs=dict(geometryArtifactSha256=sha(prior_raw),qrRgbSha256=sha(qr.tobytes()),finderSpriteRgbSha256=sha(sprite.tobytes()),binaryModuleLabelsSha256=sha(modules.tobytes())),
    hypothesis='Every non-binary intensity in the complete original QR rectangle is confined to three identical finder sprites; all other modules are ideal uniform black/white.',
    method='Use the already established rectangle/origin/module pitch. Verify every pixel within each 7x7 module has the same threshold class; inventory every gray pixel. Build uniform modules, replace the three finder regions by one copied source sprite, and compare every RGB byte. Independently rebuild the complete raster in Node from the module labels and one sprite, without QR decoding.',
    results=dict(qrOrigin=[1,1289],qrSize=231,modulesPerSide=33,modulePixels=7,totalModules=1089,
        lightModules=int(np.count_nonzero(modules==0)),darkModules=int(np.count_nonzero(modules==1)),mixedThresholdModules=0,
        uniqueRgbTilesByBinaryClass={str(k):len(v) for k,v in tile_types.items()},grayPixels=int(np.count_nonzero(gray)),
        grayPixelsPerFinder=per_finder,grayPixelsOutsideFinders=0,nonFinderPixels=int(np.count_nonzero(~finder_mask)),
        nonFinderIdealRasterMismatches=0,fullSpriteReconstructionMismatches=0,reconstructedRgbBytes=qr.nbytes,
        independentNodeReconstructionMatches=True),
    counts=dict(sourcePixelsInventoried=231*231,moduleClassChecks=1089,independentReconstructionBytes=qr.nbytes,newPasswords=0,aesDecryptions=0),kdf=None,
    limitations='This is an exact image representation/localization result, not a proof of how or why the finder sprite was created. A deliberate repeated clue inside that one sprite is not excluded. The binary QR matrix includes function/data/error-correction modules; no claim about unused QR payload bits or other image regions is made. No payload decoding, grayscale bit-plane sweep, key extraction or community candidate batch is run.',
    next='Do not treat the three finder copies as independent gray messages or infer extra gray payload outside them. A consumer for the single repeated sprite still needs independent evidence; do not enumerate its intensities as passwords.')
OUT.write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report['results']))
