// S6: locate the unique off-white grid cell relative to DBBI's marker mismatch.
const fs=require('node:fs');
const path=require('node:path');
const {digest}=require('./tester.cjs');
const read=name=>JSON.parse(fs.readFileSync(path.join(__dirname,name),'utf8').replace(/^\uFEFF/,''));
const pixels=read('grid-palette-2026-11-28.json'),grid=read('original-grid-2026-11-27.json'),s3=read('marker-alignment-S3.json');
if(pixels.imageSha256!==grid.imageSha256 || s3.gridImageSha256!==grid.imageSha256)throw new Error('Source image mismatch');
const cells=Object.entries(pixels.offWhiteCells);
if(cells.length!==1 || cells[0][1]!==625)throw new Error('Expected one entirely off-white cell');
const [targetRow,targetCol]=cells[0][0].split(',').map(Number);
const dirs=[[1,0],[0,1],[-1,0],[0,-1]],seen=new Set();let r=0,c=0,d=0,bitIndex=-1;
for(let i=0;i<196;i++){
  if(r===targetRow&&c===targetCol)bitIndex=i;
  seen.add(`${r},${c}`);let nr=r+dirs[d][0],nc=c+dirs[d][1];
  if(nr<0||nr>=14||nc<0||nc>=14||seen.has(`${nr},${nc}`)){d=(d+1)%4;nr=r+dirs[d][0];nc=c+dirs[d][1];}
  r=nr;c=nc;
}
if(bitIndex<0)throw new Error('Cell missing from spiral');
const byteIndex=Math.floor(bitIndex/8),character=s3.recoveredUrl[byteIndex];
const comparisons=s3.numericModels.map(model=>({cells:model.cells,
  markerDifferences:model.differencesAgainstFirst23GridMarkers,
  includesOffWhiteByte:model.differencesAgainstFirst23GridMarkers.some(x=>x.markerIndex===byteIndex+1),
  onlyMismatchIsOffWhiteByte:model.differencesAgainstFirst23GridMarkers.length===1&&model.differencesAgainstFirst23GridMarkers[0].markerIndex===byteIndex+1}));
console.log(JSON.stringify({id:'S6-2026-11-28',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
  imageSha256:grid.imageSha256,dbbiSha256:s3.dbbiSha256,
  offWhite:{rowZeroBased:targetRow,columnZeroBased:targetCol,rowOneBased:targetRow+1,columnOneBased:targetCol+1,pixels:625,
    spiralIndexZeroBased:bitIndex,spiralIndexOneBased:bitIndex+1,byteIndexZeroBased:byteIndex,byteIndexOneBased:byteIndex+1,
    bitWithinByteOneBased:bitIndex%8+1,decodedCharacter:character,characterCode:character.charCodeAt(0)},
  comparisons,
  exactRelation:'The unique off-white cell and the sole mismatch of the 84-cell DBBI color-marker alignment select the same URL byte (21). They select different bits within that byte.',
  caveats:'Descriptive relation in previously selected models, not an independent statistical significance claim or proof of intended encoding. Zero-based spiral index 163 and one-based 164 must not be mixed. No instruction to flip/delete/zero the byte has been established; no AES candidate or plaintext is validated.'
},null,2));
