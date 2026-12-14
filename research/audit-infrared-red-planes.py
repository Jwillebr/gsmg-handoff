"""S122: fixed original-grid red bit planes, motivated by the #6250 color context."""
import collections, hashlib, json, pathlib, subprocess, time
import PIL
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent
sha = lambda b: hashlib.sha256(b).hexdigest()
corpus = (root / '.gsmg-private/sources/telegram-puzzle-2026-09-13.json').read_bytes()
assert sha(corpus) == '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505'
messages = {x['id']: x for x in json.loads(corpus)['messages']}
flat = lambda t: t if isinstance(t, str) else ''.join(x if isinstance(x, str) else x.get('text', '') for x in t)
assert messages[6250]['from_id'] == messages[6252]['from_id'] == 'user9815232'
assert flat(messages[6250]['text']) == 'Infrared'
assert 'No hints' in flat(messages[6252]['text'])
image_path = root / '.gsmg-private/sources/grid-live-2026-11-27.png'
raw = image_path.read_bytes()
assert sha(raw) == '5e8d84b88f8f829428df5d2a8bf36c7268346f169b799ac7570b6223990d204f'
source_image = Image.open(image_path)
source_mode, source_bands = source_image.mode, source_image.getbands()
im = source_image.convert('RGB')
assert im.size == (350, 350)
cells = []
labels = {(0,0,0): '1', (255,255,255): '0', (254,254,254): '0', (63,72,204): 'B', (255,242,0): 'Y'}
for row in range(14):
    for col in range(14):
        census = collections.Counter(im.crop((25*col,25*row,25*(col+1),25*(row+1))).getdata())
        rgb, count = census.most_common(1)[0]
        assert count > 625//2 and rgb in labels
        cells.append(rgb)
grid = json.loads((root / 'research/original-grid-2026-11-27.json').read_text(encoding='utf-8-sig'))
assert [''.join(labels[cells[r*14+c]] for c in range(14)) for r in range(14)] == grid['rows']

# Independently use boundary loops, not the existing direction/seen implementation.
path = []
top, bottom, left, right = 0, 13, 0, 13
while left <= right and top <= bottom:
    path.extend((r,left) for r in range(top,bottom+1)); left += 1
    path.extend((bottom,c) for c in range(left,right+1)); bottom -= 1
    if left <= right:
        path.extend((r,right) for r in range(bottom,top-1,-1)); right -= 1
    if top <= bottom:
        path.extend((top,c) for c in range(right,left-1,-1)); top += 1
assert len(path) == len(set(path)) == 196
expected_url = b'gsmg.io/theseedisplanted'
results, private = [], []
for plane in range(8):
    bits = ''.join(str(1-((cells[r*14+c][0] >> plane) & 1)) for r,c in path)
    decoded = bytes(int(bits[i:i+8],2) for i in range(0,192,8))
    result = {'planeZeroBasedFromLsb':plane, 'bitsSha256':sha(bits.encode()),
              'decodedSha256':sha(decoded), 'knownUrlExact':decoded==expected_url,
              'gsmgRouteShape':decoded.startswith(b'gsmg.io/'), 'residualBits':bits[192:]}
    results.append(result)
    private.append({'plane':plane,'bits':bits,'decodedHex':decoded.hex()})
assert len({r['bitsSha256'] for r in results}) == 3
assert [r['planeZeroBasedFromLsb'] for r in results if r['knownUrlExact']] == [6,7]
assert [r['planeZeroBasedFromLsb'] for r in results if r['gsmgRouteShape']] == [6,7]
node_code = r'''const c=JSON.parse(process.argv[1]),crypto=require('crypto');const H=s=>crypto.createHash('sha256').update(s).digest('hex');const dirs=[[1,0],[0,1],[-1,0],[0,-1]],seen=new Set(),reds=[];let r=0,k=0,d=0;for(let i=0;i<196;i++){reds.push(c[r*14+k][0]);seen.add(r+','+k);let nr=r+dirs[d][0],nk=k+dirs[d][1];if(nr<0||nr>=14||nk<0||nk>=14||seen.has(nr+','+nk)){d=(d+1)%4;nr=r+dirs[d][0];nk=k+dirs[d][1];}r=nr;k=nk;}console.log(JSON.stringify(Array.from({length:8},(_,p)=>{const b=reds.map(x=>1-((x>>p)&1)).join('');const out=Buffer.from(b.slice(0,192).match(/.{8}/g).map(x=>parseInt(x,2)));return {bitsSha256:H(b),decodedSha256:H(out)};})));'''
node = subprocess.run(['node','-e',node_code,json.dumps(cells)],capture_output=True,text=True,check=True)
assert json.loads(node.stdout) == [{k:r[k] for k in ['bitsSha256','decodedSha256']} for r in results]
private_dir = root / '.gsmg-private/infrared-S122'
private_dir.mkdir(exist_ok=True)
(private_dir / 'planes.json').write_text(json.dumps(private,indent=2),encoding='utf-8')
meta = lambda m: {'id':m['id'],'createdUtc':time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime(int(m['date_unixtime']))),
                  'replyTo':m.get('reply_to_message_id'),'textSha256':sha(flat(m['text']).encode()),
                  'creatorAttributed':m.get('from_id')=='user9815232'}
report = {'id':'S122-2026-12-14','complete':True,'auditedAt':time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),
          'generatorSha256':sha(pathlib.Path(__file__).read_bytes()),'pillowVersion':PIL.__version__,
          'sources':{'imageUrl':'https://gsmg.io/img/follow_the_white_rabbit.png','imageRetrievedDate':'2026-11-27','imageSha256':sha(raw),
                     'exportUrl':'https://raw.githubusercontent.com/AppleLamps/GSMG-CLEAN/main/telegram/ChatExport_2026-09-13_result.json',
                     'exportRetrievedDate':'2026-11-28','exportSha256':sha(corpus),'records':[meta(messages[i]) for i in [6245,6247,6248,6250,6251,6252]]},
          'model':'One conditional red-channel test. Original 25px majority cells, original down-first spiral, all eight red bit planes; fixed black=1/white=0 polarity means complemented red bits. No routes, offsets, thresholds or channels searched.',
          'imageMetadata':{'sourceMode':source_mode,'sourceBands':source_bands,'sampledRedLevels':sorted({c[0] for c in cells})},
          'results':results,'uniqueBitPlanes':3,'knownUrlPlanes':[6,7],'newGsmgRouteCandidates':0,'independentNodeSpiralAndBitPlaneHashesMatch':True,
          'counts':{'coarseCells':196,'channelChoices':1,'bitPlanes':8,'newPasswords':0,'aesDecryptions':0,'networkRouteProbes':0},
          'limitations':'Infrared is an isolated creator-attributed message adjacent to solver red/color arithmetic, with no reply parent, and followed by a no-hints remark. Context motivates this conditional test but does not prescribe a channel or bit plane. Only the established coarse grid is tested; fine overlay pixels, alternate images or encoded infrared references are not excluded. No literal infrared measurement is asserted.',
          'next':'Do not repeat these coarse red planes or probe transformed URLs. A new infrared interpretation needs an independently linked object/operator; this tested family yields only the known route.'}
(root / 'research/infrared-red-planes-S122.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
print(json.dumps({'complete':True,'knownUrlPlanes':[6,7],'uniqueBitPlanes':3,'counts':report['counts']},indent=2))
