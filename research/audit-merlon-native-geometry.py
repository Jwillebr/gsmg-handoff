"""S156: distinguish native QR geometry from the community 14x14 resampling."""
import collections
import hashlib
import json
import pathlib
import subprocess
from datetime import datetime, timezone
import numpy as np
from PIL import Image

ROOT=pathlib.Path(__file__).resolve().parent.parent
sha=lambda b:hashlib.sha256(b).hexdigest()
OUT=ROOT/'research/merlon-native-geometry-S156.json'
generator=sha(pathlib.Path(__file__).read_bytes())
source_path=ROOT/'.gsmg-private/sources/puzzle-live-2026-11-27.png'
assert sha(source_path.read_bytes())=='38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830'
attachment_paths=[ROOT/f'.gsmg-private/sources/merlon-{i}-S156.png' for i in [1,2]]
attachment_hashes=[sha(p.read_bytes()) for p in attachment_paths]
assert attachment_hashes==['74f02405066ef2f901d57d3ce467b69d8b4f0ad4b81a806ef03de3a83904fdb6','e7c1aa344dec3985207d37aaf5662476a7b5539e1e1efe5e0c2fc31c750f1594']
issue_raw=(ROOT/'.gsmg-private/sources/merlon-issue-S156.json').read_bytes()
issue=json.loads(issue_raw)['issue']
if OUT.exists():
    old=json.loads(OUT.read_text(encoding='utf-8'))
    assert old['generatorSha256']==generator
    print('S156 complete; repeated pixel audit skipped.')
    raise SystemExit()
source=np.array(Image.open(source_path).convert('RGB'))
attachment=np.array(Image.open(attachment_paths[1]).convert('RGB'))
template=np.array([[r in [0,6] or c in [0,6] or (2<=r<=4 and 2<=c<=4)
                    for c in range(7)] for r in range(7)],dtype=np.uint8)
native=np.repeat(np.repeat(template,7,axis=0),7,axis=1)
blocks=[]
for x,y in [(1,1289),(183,1289),(1,1471)]:
    p=source[y:y+49,x:x+49]
    assert p.shape==(49,49,3)
    assert np.array_equal(p[:,:,0],p[:,:,1]) and np.array_equal(p[:,:,0],p[:,:,2])
    mask=(p[:,:,0]<128).astype(np.uint8)
    assert np.array_equal(mask,native)
    blocks.append(p)
assert all(np.array_equal(blocks[0],b) for b in blocks[1:])
native_mask_sha=sha(native.tobytes())
body=attachment[6:790,5:789]
assert body.shape==(784,784,3)
blue=np.all(body==[30,30,60],axis=2).astype(np.uint8)
enlarged=np.repeat(np.repeat(template,112,axis=0),112,axis=1)
assert np.array_equal(blue,enlarged)
enlarged_mask_sha=sha(blue.tobytes())
# Independent construction of both complete masks without NumPy/image code.
node=r"""
const c=require('node:crypto');function mask(n,scale){const b=Buffer.alloc(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=Math.floor(y/scale),k=Math.floor(x/scale);b[y*n+x]=+(r===0||r===6||k===0||k===6||(r>=2&&r<=4&&k>=2&&k<=4));}return c.createHash('sha256').update(b).digest('hex');}process.stdout.write(JSON.stringify([mask(49,7),mask(784,112)]));
"""
independent=json.loads(subprocess.run(['node','-e',node],check=True,capture_output=True,text=True).stdout)
assert independent==[native_mask_sha,enlarged_mask_sha]
palette={(255,50,50):'R',(255,255,240):'W',(30,30,60):'K'}
counts=collections.Counter()
red_priority_counts=collections.Counter()
ties=[]
for r in range(14):
    for c in range(14):
        p=attachment[118+40*r:118+40*(r+1),118+40*c:118+40*(c+1)]
        colors=collections.Counter(map(tuple,p.reshape(-1,3)))
        top=max(colors.values())
        winners=sorted(palette[color] for color,n in colors.items() if n==top)
        counts[palette[colors.most_common(1)[0][0]]]+=1
        if len(winners)>1:
            ties.append(dict(row=r,column=c,labels=winners,pixelsEach=top,blackPixels=colors.get((30,30,60),0)))
        red_priority_counts['R' if 'R' in winners else winners[0]]+=1
assert dict(counts)==dict(R=64,W=68,K=64)
assert dict(red_priority_counts)==dict(R=72,W=60,K=64)
assert len(ties)==8 and all(t['labels']==['R','W'] and t['pixelsEach']==640 and t['blackPixels']==320 for t in ties)
ring=blocks[0][:,:,0][native==0]
assert len(ring)==784
report=dict(id='S156-2026-12-18',complete=True,auditedAt=datetime.now(timezone.utc).isoformat(),generatorSha256=generator,
    sources=dict(issueUrl=issue['url'],issueCreated=issue['created_at'],issueRetrievedDateUtc='2026-12-18',issueCacheSha256=sha(issue_raw),
        attachmentUrls=['https://github.com/user-attachments/assets/b5941e00-ed2d-404c-9b45-730aed240f9c','https://github.com/user-attachments/assets/c09af128-befb-447b-892a-eea93f0be00b'],
        attachmentSha256=attachment_hashes,originalPosterUrl='https://gsmg.io/puzzle',originalPosterRetrieved='2026-11-27',originalPosterSha256=sha(source_path.read_bytes()),
        finderReference='https://www.denso.com/global/en/technology/qrcode/',referenceInspected='2026-12-18'),
    method='At three fixed native QR finder coordinates, compare every thresholded pixel to an explicit 7x7 concentric-square template at seven pixels per module; compare all RGB bytes across the three native finders. Fit only the issue rendering dark mask to the same template at 112 pixels per module. Independently construct both masks in Node. Reproduce only the specified 14x14 majority count, no route/key generation.',
    results=dict(nativeFinderOrigins=[[1,1289],[183,1289],[1,1471]],nativeFinderSize=49,qrModulesPerFinder=7,nativePixelsPerModule=7,
        nativeTemplateMismatches=[0,0,0],allThreeNativeRgbFindersIdentical=True,nativeFinderRgbSha256=sha(blocks[0].tobytes()),nativeMaskSha256=native_mask_sha,
        attachmentBodyOrigin=[5,6],attachmentBodySize=784,attachmentDarkMaskTemplateMismatches=0,attachmentPixelsPerModule=112,attachmentToNativeGeometryScale=16,
        attachmentMaskSha256=enlarged_mask_sha,independentNodeMasksMatch=True,
        nativeLightSquareSizePixels=35,nativeDarkCenterSizePixels=21,attachmentLightSquareSizePixels=560,attachmentDarkCenterSizePixels=336,
        communityCropOrigin=[118,118],communityGridSize=14,communityGridCellPixels=40,
        countsWithRowMajorFirstSeenTieRule=dict(counts),countsWithRedPriorityTies=dict(red_priority_counts),
        exactlyTiedCells=ties,independentPerCellArgmaxLabelings=2**len(ties),nativePixelWidthPerCommunityCell=2.5,
        nativeLightRingPixels=len(ring),nativeLightRingNonWhitePixels=int(np.count_nonzero(ring!=255))),
    conclusion='The native geometry is the ordinary QR finder: 7 modules, with 5-module light square and 3-module center. The community 14x14 object is a 40px resampling of its enlarged light-square region, not fourteen native QR modules; its 8x8 sampled center corresponds to a 21-native-pixel (3-module) center. All three source finders, including their gray detail, are byte-identical. Eight sampled cells contain 640 red, 640 white and 320 black pixels; the published 72/60/64 counts require red on these equal dominant-color ties, so no unique argmax grid follows.',
    counts=dict(nativeFinderPixelsCompared=3*49*49,attachmentDarkMaskPixelsCompared=784*784,communityMajorityCells=196,newPasswords=0,aesDecryptions=0),kdf=None,
    limitations='This explains geometry, not the origin or intent of the gray merlon texture. Dark-mask agreement does not prove an exact full-color reconstruction of the recolored attachment. Identical source copies cannot supply independent payloads, but a repeated deliberate mark is not excluded. QR decoding/padding/error correction and the community 300-candidate family were not rerun; no claim of absent steganography.',
    next='Do not treat the arbitrary 14x14 resampling or 8x8 majority center as native source dimensions. Preserve the gray detail as unexplained, and require an independently specified consumer before generating routes or keys.')
OUT.write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report['results']))
