// S40: verify the proposed PNG-filter numerology and compare ordinary encoding policies.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private'),input=path.join(root,'sources','puzzle-live-2026-11-27.png');
const bytes=fs.readFileSync(input);assert.equal(digest(bytes),'38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830');
const paeth=(a,b,c)=>{const p=a+b-c,A=Math.abs(p-a),B=Math.abs(p-b),C=Math.abs(p-c);return A<=B&&A<=C?a:B<=C?b:c;};
function predictor(f,a,b,c){return f===0?0:f===1?a:f===2?b:f===3?Math.floor((a+b)/2):paeth(a,b,c);}
function decodeRow(filtered,prior,bpp,filter){
 const row=Buffer.alloc(filtered.length);for(let x=0;x<row.length;x++){const a=x>=bpp?row[x-bpp]:0,b=prior?prior[x]:0,c=prior&&x>=bpp?prior[x-bpp]:0;row[x]=(filtered[x]+predictor(filter,a,b,c))&255;}return row;
}
const prior=Buffer.from([10,20,30]),expected=Buffer.from([12,24,36]);
for(const [filter,data] of [[0,[12,24,36]],[1,[12,12,12]],[2,[2,4,6]],[3,[7,8,9]],[4,[2,4,6]]])assert.ok(decodeRow(Buffer.from(data),prior,1,filter).equals(expected));
assert.equal(paeth(10,20,0),20);assert.equal(paeth(10,10,10),10);
function parsePng(data){
 assert.equal(data.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 let offset=8,header;const chunks=[],idat=[];
 while(offset<data.length){
  assert.ok(offset+12<=data.length);const n=data.readUInt32BE(offset),type=data.subarray(offset+4,offset+8).toString('ascii'),end=offset+n+12;assert.ok(end<=data.length);
  const payload=data.subarray(offset+8,offset+8+n);assert.equal(zlib.crc32(data.subarray(offset+4,offset+8+n)),data.readUInt32BE(offset+8+n));
  chunks.push({type,bytes:n,crcValid:true});
  if(type==='IHDR')header={width:payload.readUInt32BE(0),height:payload.readUInt32BE(4),depth:payload[8],colorType:payload[9],interlace:payload[12]};
  if(type==='IDAT')idat.push(payload);offset=end;if(type==='IEND')break;
 }
 assert.deepEqual(header,{width:1048,height:1556,depth:8,colorType:6,interlace:0});assert.equal(offset,data.length);
 const raw=zlib.inflateSync(Buffer.concat(idat)),rowBytes=header.width*4;assert.equal(raw.length,(rowBytes+1)*header.height);
 const pixels=Buffer.alloc(rowBytes*header.height),filters=[];
 for(let y=0;y<header.height;y++){
  const filter=raw[y*(rowBytes+1)];assert.ok(filter<=4);filters.push(filter);
  const previous=y?pixels.subarray((y-1)*rowBytes,y*rowBytes):null;
  decodeRow(raw.subarray(y*(rowBytes+1)+1,(y+1)*(rowBytes+1)),previous,4,filter).copy(pixels,y*rowBytes);
 }
 return {header,chunks,raw,pixels,filters,rowBytes};
}
const original=parsePng(bytes),counts=list=>list.reduce((a,n)=>(a[n]=(a[n]||0)+1,a),{});
assert.deepEqual(counts(original.filters),{'0':1,'1':91,'2':1464});
const noneRows=original.filters.flatMap((f,i)=>f===0?[i]:[]);assert.deepEqual(noneRows,[1416]);
const dir=path.join(root,'png-filters-S40');fs.mkdirSync(dir,{recursive:true});
const ps=path.join(__dirname,'roundtrip-poster-png.ps1'),output=path.join(dir,'gdi-roundtrip.png');
const native=spawnSync('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',ps,'-InputPath',input,'-OutputPath',output],{encoding:'utf8'});if(native.status!==0)throw new Error(native.stderr);
const roundtrip=parsePng(fs.readFileSync(output));assert.ok(roundtrip.pixels.equals(original.pixels));
let matchAllFive=0,matchObservedSubset=0;const allFiveFilters=[],subsetFilters=[];let selectedRow;
for(let y=0;y<original.header.height;y++){
 const scores=[0,0,0,0,0],base=y*original.rowBytes;
 for(let x=0;x<original.rowBytes;x++){
  const value=original.pixels[base+x],a=x>=4?original.pixels[base+x-4]:0,b=y?original.pixels[base-original.rowBytes+x]:0,c=y&&x>=4?original.pixels[base-original.rowBytes+x-4]:0;
  for(let f=0;f<5;f++){const r=(value-predictor(f,a,b,c)+256)&255;scores[f]+=Math.min(r,256-r);}
 }
 const all=scores.indexOf(Math.min(...scores)),subset=scores.slice(0,3).indexOf(Math.min(...scores.slice(0,3)));
 allFiveFilters.push(all);subsetFilters.push(subset);if(all===original.filters[y])matchAllFive++;if(subset===original.filters[y])matchObservedSubset++;
 if(y===1416)selectedRow={rowZeroBased:y,actualFilter:original.filters[y],signedAbsoluteResidualScores:scores,minimumScoreFilter:all,minimumIsUnique:scores.filter(s=>s===scores[all]).length===1};
}
const exportBytes=fs.readFileSync(path.join(root,'sources','telegram-puzzle-2026-09-13.json'));assert.equal(digest(exportBytes),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const m=JSON.parse(exportBytes).messages.find(m=>m.id===49536);assert.ok(m);
const claimText=typeof m.text==='string'?m.text:m.text.map(x=>typeof x==='string'?x:x.text||'').join('');
console.log(JSON.stringify({id:'S40-2026-11-30',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),nativeRoundtripScriptSha256:digest(fs.readFileSync(ps)),
 sources:{imageUrl:'https://gsmg.io/puzzle',imageRetrieved:'2026-11-27',imageSha256:digest(bytes),claimRecord:49536,claimAttributedToCreator:m.from_id==='user9815232',claimHasReplyLink:!!m.reply_to_message_id,claimTextSha256:digest(claimText),claimUtc:new Date(Number(m.date_unixtime)*1000).toISOString(),exportSha256:digest(exportBytes),references:['https://www.w3.org/TR/png-3/','https://www.w3.org/TR/REC-png-961001'],referencesInspected:'2026-11-30'},
 png:{header:original.header,chunks:original.chunks,inflatedBytes:original.raw.length,filterCounts:counts(original.filters),noneRowsZeroBased:noneRows,filterSequenceSha256:digest(Buffer.from(original.filters))},
 arithmetic:{selectedRowZeroBased:1416,selectedRowOneBased:1417,rowsStrictlyAfter:original.header.height-1417,rowsIncludingSelectedThroughEnd:original.header.height-1416,assessment:'140 includes the selected row; there are 139 rows strictly after it. DBBI length 91 matches a filter count, but no extraction rule follows from this count alone.'},
 heuristic:{method:'Smallest sum of absolute signed residual bytes; ties choose lowest filter number',allFiveTypes:{matchingRows:matchAllFive,totalRows:1556,chosenCounts:counts(allFiveFilters)},observedTypesOnly012:{matchingRows:matchObservedSubset,totalRows:1556,chosenCounts:counts(subsetFilters),selectionCaveat:'This restricted filter set was selected after observing the file; it is not an independently identified encoder.'},selectedRow},
 nativeDefaultBaseline:{encoder:'Windows System.Drawing Bitmap.Save PNG, no explicit filter options',decodedPixelsIdentical:true,filterCounts:counts(roundtrip.filters),sameOriginalFilterSequence:roundtrip.filters.every((f,i)=>f===original.filters[i]),interpretation:'Identical pixels need not retain filter counts. This baseline does not identify the original encoder.'},
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: image encoding/generation audit; target fingerprints unchanged'},
 limitations:'The None-row is also the unique ordinary heuristic minimum at that row. Counts and coordinates are reproducible but do not prove intentional steganography, encoded primes, a byte-140 operation or a decoded key. Heuristic comparisons cannot prove absence of hidden data. No source pixels modified; roundtrip is a separate ignored analysis artifact. No solution confirmed.'
},null,2));
