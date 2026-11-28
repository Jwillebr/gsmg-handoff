// L5: independently gate the exact S5 transform and its two channels with AES.
// All transformed text and password candidates stay outside tracked files.
const fs = require('node:fs');
const path = require('node:path');
const { digest } = require('./tester.cjs');
const root = path.resolve(__dirname,'..');
const audit = JSON.parse(fs.readFileSync(path.join(__dirname,'bifid-prefix-S5.json'),'utf8').replace(/^\uFEFF/,''));
const decoded = fs.readFileSync(path.join(root,'.gsmg-private','bifid-S5','decoded.txt'),'utf8');
if(digest(decoded)!==audit.decodedSha256 || decoded.length!==570 || decoded.slice(0,7)!==audit.reproducedPrefix) throw new Error('S5 transform mismatch');
const tail=decoded.slice(7);
const even = text => [...text].filter((_,i)=>i%2===0).join('');
const odd = text => [...text].filter((_,i)=>i%2!==0).join('');
const materials=[['full',decoded],['after-public-header',tail],['full-even',even(decoded)],['full-odd',odd(decoded)],['tail-even',even(tail)],['tail-odd',odd(tail)]];
const candidates=new Set();
for(const [, material] of materials)for(const value of [material.toUpperCase(),material.toLowerCase()]){candidates.add(value);candidates.add(digest(value));}
const exclusions=[];
for(const name of ['candidates-L1.txt','candidates-L2.txt','candidates-L3.txt','candidates-L4.txt']){
  const data=fs.readFileSync(path.join(__dirname,name),'utf8');exclusions.push({file:name,sha256:digest(data)});
  for(const value of data.split(/\r?\n/))candidates.delete(value);
}
const privateDirectory=path.join(root,'.gsmg-private','bifid-L5');fs.mkdirSync(privateDirectory,{recursive:true});
const output=[...candidates].sort().join('\n')+'\n';
fs.writeFileSync(path.join(privateDirectory,'candidates.txt'),output);
console.log(JSON.stringify({id:'L5-2026-11-28',generatedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),sourceDecodedSha256:audit.decodedSha256,
  materials:materials.map(([name,value])=>({name,length:value.length,sha256:digest(value)})),
  variants:'Full S5 Bifid transform, remainder after its seven-character public prefix, and alternating channels of both; uppercase/lowercase, raw/SHA256 UTF8-hex',
  exclusions,candidates:candidates.size,candidateSha256:digest(output),candidateLocation:'.gsmg-private/bifid-L5/candidates.txt',
  limitation:'Tests only these exact passphrase constructions. Neither the Bifid prefix nor its forced alternating alphabet establishes the cipher is intended.'},null,2));
