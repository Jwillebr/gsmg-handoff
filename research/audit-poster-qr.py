"""S146: read the original poster QR as data, without following its URL."""
import hashlib
import importlib.metadata
import json
import pathlib
import sys
from datetime import datetime, timezone
from urllib.parse import urlsplit
from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0,str(ROOT / '.gsmg-private/qr-tools-S146'))
import zxingcpp

sha = lambda b:hashlib.sha256(b).hexdigest()
OUT = ROOT / 'research/poster-qr-S146.json'
raw = (ROOT / '.gsmg-private/sources/puzzle-live-2026-11-27.png').read_bytes()
assert sha(raw)=='38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830'
generator=sha(pathlib.Path(__file__).read_bytes())
binary=pathlib.Path(zxingcpp.__file__)
version=importlib.metadata.version('zxing-cpp')
assert version=='3.2.2'
if OUT.exists():
    old=json.loads(OUT.read_text(encoding='utf-8'))
    assert old['generatorSha256']==generator and old['decoder']['binarySha256']==sha(binary.read_bytes())
    print('S146 complete; repeated QR decoding skipped.')
    raise SystemExit()
source=json.loads((ROOT / '.gsmg-private/sources/discoveries-S114.json').read_text(encoding='utf-8'))
assert sha(source['content'].encode())=='4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500'
address='1GSMG1JC9wtdSwfwApgj2xcmJPAwx7prBe'
expected='https://www.blockchain.com/btc/address/'+address
results=[]
with Image.open(ROOT / '.gsmg-private/sources/puzzle-live-2026-11-27.png') as original:
    assert original.size==(1048,1556)
    full=original.convert('RGB')
    crop=full.crop((0,1289,231,1527))
    variants=[('original-full-poster',full),('specified-tight-crop',crop),
              ('same-crop-30px-white-border',ImageOps.expand(crop,border=30,fill='white'))]
    for label,image in variants:
        codes=zxingcpp.read_barcodes(image,formats=zxingcpp.BarcodeFormat.QRCode)
        assert len(codes)==1
        code=codes[0]
        assert code.valid and code.text==expected and code.bytes==expected.encode('ascii')
        results.append(dict(input=label,size=list(image.size),valid=True,qrCount=1,
                            payloadBytes=len(code.bytes),payloadSha256=sha(code.bytes),position=str(code.position)))
blank=Image.new('RGB',(300,300),'white')
assert zxingcpp.read_barcodes(blank,formats=zxingcpp.BarcodeFormat.QRCode)==[]
url=urlsplit(expected)
assert url.scheme=='https' and url.hostname=='www.blockchain.com'
assert url.path=='/btc/address/'+address and not url.query and not url.fragment
# Independent of barcode framing, verify the public target address checksum.
alphabet='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
n=0
for c in address:n=n*58+alphabet.index(c)
body=n.to_bytes((n.bit_length()+7)//8,'big')
body=b'\0'*(len(address)-len(address.lstrip('1')))+body
assert len(body)==25 and body[0]==0
assert body[-4:]==hashlib.sha256(hashlib.sha256(body[:-4]).digest()).digest()[:4]
report=dict(id='S146-2026-12-15',complete=True,auditedAt=datetime.now(timezone.utc).isoformat(),
    generatorSha256=generator,
    sources=dict(imageUrl='https://gsmg.io/puzzle',imageRetrieved='2026-11-27',imageSha256=sha(raw),
                 claimUrl=source['url'],claimRetrieved=source['retrievedDate'],claimContentSha256=sha(source['content'].encode()),
                 decoderDocs='https://github.com/zxing-cpp/zxing-cpp/blob/master/wrappers/python/README.md',docsInspected='2026-12-15'),
    decoder=dict(package='zxing-cpp',version=version,binarySha256=sha(binary.read_bytes()),installation='private project tools directory; global environment unchanged'),
    method='Read original full poster and the pre-specified community crop with/without a white border, using an independent QR library from the community OpenCV experiment. Compare complete raw payload bytes and validate the address Base58Check. No URL navigation or QR re-encoding.',
    results=dict(variants=results,payload=expected,payloadType='public prize-address explorer link',
                 addressChecksumValid=True,blankNegativeControlQrCount=0,tightCropDecodesWithThisLibrary=True),
    counts=dict(qrReads=4,positiveViews=3,negativeControlImages=1,newPasswords=0,aesDecryptions=0,urlRequests=0),kdf=None,
    limitations='Confirms the visible QR payload, not creator identity, present prize status or absence of other image steganography. Does not inspect unused QR padding, error-correction/mask choices or non-QR barcodes. Tight-crop failure is decoder/version-dependent; no universal border requirement is inferred. One library reads three views; these are robustness checks, not three independent decoders.',
    next='Do not treat this QR as a new secret or repeat its decoding. Keep the image source bound to the public target; other image mechanisms require independent evidence.')
OUT.write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report['results']))
