// S25: audit what the 14x14 majority model discards before proposing further image-derived keys.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const {inspectPlaintext}=require('./key-material.cjs');
const root=path.resolve(__dirname,'..'),priv=path.join(root,'.gsmg-private'),dir=path.join(priv,'grid-residual-S25');fs.mkdirSync(dir,{recursive:true});
const imagePath=path.join(priv,'sources','grid-live-2026-11-27.png'),gridPath=path.join(__dirname,'original-grid-2026-11-27.json');
const image=fs.readFileSync(imagePath);assert.equal(digest(image),'5e8d84b88f8f829428df5d2a8bf36c7268346f169b799ac7570b6223990d204f');
const extractor=path.join(__dirname,'extract-grid-residual.ps1'),maskPath=path.join(dir,'mask.json');
const result=spawnSync('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',extractor,'-ImagePath',imagePath,'-GridPath',gridPath,'-OutputPath',maskPath],{encoding:'utf8'});
if(result.status!==0)throw new Error(result.stderr);
const maskBytes=fs.readFileSync(maskPath),mask=JSON.parse(maskBytes.toString('utf8').replace(/^\uFEFF/,''));
assert.equal(mask.imageSha256,digest(image));assert.ok(mask.allFivePixelBlocksUniform);
const bits=mask.crop.join('');assert.match(bits,/^[01]+$/);assert.equal(bits.length,mask.width*mask.height);
assert.equal([...bits].filter(x=>x==='1').length,mask.changedBlocks);
const byteLength=Math.floor(bits.length/8),payload=Buffer.from(bits.slice(0,byteLength*8).match(/.{8}/g).map(s=>parseInt(s,2))),residual=bits.slice(byteLength*8);
fs.writeFileSync(path.join(dir,'row-major.bin'),payload);
let strictUtf8=true;try{new TextDecoder('utf-8',{fatal:true}).decode(payload);}catch{strictUtf8=false;}
const b=mask.boundsInFivePixelBlocks;
console.log(JSON.stringify({id:'S25-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),extractorSha256:digest(fs.readFileSync(extractor)),
 source:{url:'https://gsmg.io/img/follow_the_white_rabbit.png',retrieved:'2026-11-27',inspected:'2026-11-29',imageSha256:digest(image),coarseGridArtifactSha256:digest(fs.readFileSync(gridPath))},
 question:'Does the original 25px-cell majority grid discard a separate, directly byte-readable residual? Test one fixed model before further image-key guessing.',
 method:'Classify black/white/blue/yellow, normalizing known fefefe to white. Verify EVERY 5x5 pixel block is uniform. Compare each block against its 25px majority cell; changed=1, unchanged=0. Crop tightly to the residual, retain top-to-bottom left-to-right orientation.',
 geometry:{fivePixelBlockSize:5,all4900BlocksUniform:true,changedBlocks:mask.changedBlocks,changedPixels:mask.changedPixels,cropWidth:mask.width,cropHeight:mask.height,cropBits:bits.length,boundsPixelsZeroBased:{minX:b.minColumn*5,maxX:(b.maxColumn+1)*5-1,minY:b.minRow*5,maxY:(b.maxRow+1)*5-1},residualBitStringSha256:digest(bits)},
 directByteProbe:{model:'Unchanged source orientation, row-major changed/unchanged mask, MSB-first bytes, fixed tight bounding box; no offsets/inversions/rotations/other crop choices',wholeBytes:payload.length,residualBits:residual,byteAligned:residual.length===0,strictUtf8,asciiPrintableFraction:[...payload].filter(x=>x===9||x===10||x===13||x>=32&&x<=126).length/payload.length,payloadSha256:digest(payload),keys:inspectPlaintext(payload)},
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: image residual/format experiment; all AES targets unchanged'},
 limitations:'Majority-cell underlay is a reconstruction assumption, not an independently available pre-overlay original. Residual differences are not the entire rabbit drawing where its colour agrees with the background. Geometry alone is not a hidden instruction or significance test. No solution/private key confirmed; mask and bytes remain ignored locally.'
},null,2));
