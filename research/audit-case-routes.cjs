// S45: test explicitly discussed source-route variants and preserve the FE remark's actual context.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private'),dir=path.join(root,'case-routes-S45');
const poster=fs.readFileSync(path.join(dir,'lowercase.bin')),upper=fs.readFileSync(path.join(dir,'uppercase.bin')),asset=fs.readFileSync(path.join(dir,'linked-grid.png'));
assert.equal(digest(poster),'38125bbdf1ea58b9b30b075bc6bf71e4089d04bba37098317e47097e2f2a1830');
assert.equal(digest(asset),'5e8d84b88f8f829428df5d2a8bf36c7268346f169b799ac7570b6223990d204f');
const html=upper.toString('utf8'),images=[...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)].map(m=>m[1]);assert.equal(images.length,1);
const linked=new URL(images[0],'https://gsmg.io/PUZZLE').href;assert.equal(linked,'https://gsmg.io/img/follow_the_white_rabbit.png');
const helper=path.join(__dirname,'extract-poster-logical-grid.ps1'),gridPath=path.join(dir,'poster-grid.json');
const extracted=spawnSync('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',helper,'-ImagePath',path.join(dir,'lowercase.bin'),'-OutputPath',gridPath],{encoding:'utf8'});if(extracted.status!==0)throw new Error(extracted.stderr);
const grid=JSON.parse(fs.readFileSync(gridPath,'utf8').replace(/^\uFEFF/,''));
const reference=JSON.parse(fs.readFileSync(path.join(__dirname,'original-grid-2026-11-27.json'),'utf8').replace(/^\uFEFF/,''));
assert.equal(reference.imageSha256,digest(asset));assert.deepEqual(grid.rows,reference.rows);assert.ok(grid.minimumMajorityFraction>0.5);
const dirs=[[1,0],[0,1],[-1,0],[0,-1]],visited=new Set();let r=0,c=0,d=0,bits='';
for(let i=0;i<196;i++){
 const kind=grid.rows[r][c];bits+=kind==='1'||kind==='B'?'1':'0';visited.add(`${r},${c}`);
 let nr=r+dirs[d][0],nc=c+dirs[d][1];if(nr<0||nr>=14||nc<0||nc>=14||visited.has(`${nr},${nc}`)){d=(d+1)%4;nr=r+dirs[d][0];nc=c+dirs[d][1];}r=nr;c=nc;
}
const decoded=Buffer.from(bits.slice(0,192).match(/.{8}/g).map(s=>parseInt(s,2))).toString('ascii');assert.equal(decoded,'gsmg.io/theseedisplanted');assert.equal(bits.slice(192),'0000');
const exportBytes=fs.readFileSync(path.join(root,'sources','telegram-puzzle-2026-09-13.json'));assert.equal(digest(exportBytes),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages=JSON.parse(exportBytes).messages,flat=t=>typeof t==='string'?t:Array.isArray(t)?t.map(x=>typeof x==='string'?x:x.text||'').join(''):'';
const get=id=>{const m=messages.find(m=>m.id===id);assert.ok(m);return m;},creator='user9815232';
assert.equal(get(32699).from_id,creator);assert.equal(get(32699).reply_to_message_id,32696);
assert.ok(flat(get(32700).text).includes('frontend and backend'));
assert.equal(get(32701).from_id,creator);assert.ok(flat(get(32701).text).includes('FE guys'));
assert.notEqual(get(32702).from_id,creator);assert.equal(get(32702).reply_to_message_id,32701);
const context=[32696,32699,32700,32701,32702].map(id=>{const m=get(id);return {id,attributedToCreator:m.from_id===creator,replyToMessageId:m.reply_to_message_id||null,utc:new Date(Number(m.date_unixtime)*1000).toISOString(),textSha256:digest(flat(m.text))};});
console.log(JSON.stringify({id:'S45-2026-11-30',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),extractorSha256:digest(fs.readFileSync(helper)),
 sources:{retrieved:'2026-11-30',routes:[{url:'https://gsmg.io/puzzle',savedAs:'lowercase.bin',bodyKind:'PNG poster',bytes:poster.length,sha256:digest(poster)},{url:'https://gsmg.io/PUZZLE',savedAs:'uppercase.bin',bodyKind:'HTML with directly referenced image',bytes:upper.length,sha256:digest(upper)}],linkedAsset:{url:linked,bytes:asset.length,sha256:digest(asset)},exportUrl:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',exportRetrieved:'2026-11-28',exportSha256:digest(exportBytes)},
 acquisition:{exactGetRequests:4,note:'Initial case-only response filenames collided on Windows; uppercase body was retained under a distinct name and lowercase re-fetched. Four read-only GETs total including the explicitly linked image; HTML parsed without executing site JavaScript.'},
 prediction:'The explicitly discussed case variants may differ in presentation while retaining the initial puzzle payload. Compare actual source-linked images at logical cell level, rather than infer a different route algorithm from HTML or dimensions.',
 logicalGridComparison:{posterDimensions:[grid.width,grid.height],gridSquareSide:grid.gridSquareSide,separatorRowZeroBased:grid.separatorRowZeroBased,minimumMajorityFraction:grid.minimumMajorityFraction,all196CellClassesEqualToSmallGrid:true,logicalRowsSha256:digest(grid.rows.join('\n')),decodedUrl:decoded,residualBits:bits.slice(192),ones:[...bits].filter(b=>b==='1').length},
 feContext:{records:context,finding:'The creator-attributed case-route reply is explicitly linked. The adjacent FE-guys remark follows a frontend/backend question, with no explicit reply link; FEFE is then written by a solver. This is not an explicit creator confirmation of an FEFEFE colour marker.',scope:'Current static HTML differs from the historical discussion of Vue. Current source equality cannot establish every historical version or creator intention.'},
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: source-version/context comparison; AES targets unchanged'},
 limitations:'Logical majority-cell equality is not whole-image pixel identity: the poster and small grid have different sizes and additional artwork. The image extractor uses measured separator bounds and the previously used fixed colour thresholds. Account attribution remains mirror-based. No new stage or solution confirmed; worker inputs unchanged.'
},null,2));
