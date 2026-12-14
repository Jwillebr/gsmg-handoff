"""S129: inventory the stored alpha channel omitted by prior RGB-only probes."""
import collections
import hashlib
import json
import pathlib
import subprocess
from datetime import datetime, timezone

from PIL import Image
import PIL

ROOT = pathlib.Path(__file__).resolve().parent.parent
sha = lambda b: hashlib.sha256(b).hexdigest()
OUTPUT = ROOT / 'research/image-alpha-S129.json'
SOURCES = [
    ('grid-live-2026-11-27.png', 'https://gsmg.io/img/follow_the_white_rabbit.png',
     '5e8d84b88f8f829428df5d2a8bf36c7268346f169b799ac7570b6223990d204f'),
    ('puzzle-live-2026-11-27.png', 'https://gsmg.io/puzzle',
     '38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830'),
]

# Independently decode PNG bytes in Node: no Pillow, RGBA conversion, compositing,
# RGB palette normalization, cell averaging, or assumptions about alpha values.
NODE = r"""
const fs=require('node:fs'),z=require('node:zlib'),a=require('node:assert/strict'),c=require('node:crypto');
const sha=b=>c.createHash('sha256').update(b).digest('hex');
function pred(f,x,y,xy){if(f===0)return 0;if(f===1)return x;if(f===2)return y;if(f===3)return Math.floor((x+y)/2);a.equal(f,4);const p=x+y-xy,A=Math.abs(p-x),B=Math.abs(p-y),C=Math.abs(p-xy);return A<=B&&A<=C?x:B<=C?y:xy;}
function row(b,prev,f,bpp){const out=Buffer.alloc(b.length);for(let i=0;i<b.length;i++)out[i]=(b[i]+pred(f,i>=bpp?out[i-bpp]:0,prev?.[i]??0,i>=bpp?(prev?.[i-bpp]??0):0))&255;return out;}
for(const [f,b] of [[0,[12,24,36]],[1,[12,12,12]],[2,[2,4,6]],[3,[7,8,9]],[4,[2,4,6]]])a.deepEqual([...row(Buffer.from(b),Buffer.from([10,20,30]),f,1)],[12,24,36]);
const outputs=process.argv.slice(1).map(file=>{
 const b=fs.readFileSync(file);a.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');let off=8,w,h;const ids=[];
 while(off<b.length){const n=b.readUInt32BE(off),end=off+n+12,t=b.subarray(off+4,off+8).toString(),d=b.subarray(off+8,end-4);a.ok(end<=b.length);a.equal(z.crc32(b.subarray(off+4,end-4)),b.readUInt32BE(end-4));
  if(t==='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);a.deepEqual([...d.subarray(8)],[8,6,0,0,0]);}if(t==='IDAT')ids.push(d);off=end;if(t==='IEND')break;
 }a.equal(off,b.length);const raw=z.inflateSync(Buffer.concat(ids)),stride=w*4;a.equal(raw.length,h*(stride+1));const alpha=Buffer.alloc(w*h),hist={};let prev;
 for(let y=0;y<h;y++){const start=y*(stride+1),out=row(raw.subarray(start+1,start+1+stride),prev,raw[start],4);for(let x=0;x<w;x++){const v=out[4*x+3];alpha[y*w+x]=v;hist[v]=(hist[v]??0)+1;}prev=out;}
 return {width:w,height:h,alphaSha256:sha(alpha),histogram:hist};
});process.stdout.write(JSON.stringify(outputs));
"""

generator = sha(pathlib.Path(__file__).read_bytes())
if OUTPUT.exists():
    old = json.loads(OUTPUT.read_text())
    assert old['generatorSha256'] == generator
    for name, _, expected in SOURCES:
        assert sha((ROOT / '.gsmg-private/sources' / name).read_bytes()) == expected
    print('S129 complete; unchanged inputs and generator, skipped repeat.')
    raise SystemExit()

records = []
paths = []
for name, url, expected in SOURCES:
    p = ROOT / '.gsmg-private/sources' / name
    assert sha(p.read_bytes()) == expected
    paths.append(str(p))
    with Image.open(p) as im:
        assert im.mode == 'RGBA'
        alpha = im.getchannel('A').tobytes()
        records.append(dict(url=url, retrieved='2026-11-27', sourceSha256=expected,
                            width=im.width, height=im.height, storedMode=im.mode,
                            alphaSha256=sha(alpha), histogram=dict(collections.Counter(alpha))))
independent = json.loads(subprocess.run(['node', '-e', NODE, *paths], check=True,
                                      capture_output=True, text=True).stdout)
for r, n in zip(records, independent, strict=True):
    assert n == {k: ({str(v): count for v, count in r[k].items()} if k == 'histogram' else r[k])
                 for k in ['width', 'height', 'alphaSha256', 'histogram']}
    assert r['histogram'] == {255: r['width'] * r['height']}

artifact = dict(id='S129-2026-12-14', auditedAt=datetime.now(timezone.utc).isoformat(),
                generatorSha256=generator, pillowVersion=PIL.__version__, sources=records,
                method='Every stored alpha sample in original row-major order; Pillow channel extraction and independent Node PNG CRC/inflate/unfilter agree. No RGB conversion or compositing.',
                independentVerification=dict(decoders=2, pngRowFilterFixtures=5, agreement=True),
                result='Both complete images have constant alpha 255; no varying transparency operand exists in these exact files.',
                limits='Does not exclude RGB, PNG ancillary metadata, encoding choices, other files, or physical infrared data; prior RGB experiments are not repeated.',
                kdf=None, passwords=0, aesDecryptions=0, workerInputsChanged=False,
                nextAction='Do not search alpha bit planes or use constant alpha as a key; require a separately evidenced operand.')
OUTPUT.write_text(json.dumps(artifact, indent=2) + '\n')
print(json.dumps(dict(sources=records, independentAgreement=True)))
