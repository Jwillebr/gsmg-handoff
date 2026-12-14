// S131: exact conditional reference count for the published 479 prime sum.
const fs=require('node:fs'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const {digest}=require('./tester.cjs');
const filename='research/prime-balance-reference-S131.json',generator=digest(fs.readFileSync(__filename));
const source=JSON.parse(fs.readFileSync('.gsmg-private/sources/discoveries-S114.json'));
assert.equal(digest(source.content),'4d0ee5ed0bbb220c17139c16ed8b797c8678f8e59d98328bebd7df8ba4a50500');
assert.ok(source.content.includes('1,307,504'));assert.ok(source.content.includes('2,523'));
const gridRaw=fs.readFileSync('research/original-grid-2026-11-27.json'),grid=JSON.parse(gridRaw.toString().replace(/^\uFEFF/,''));
assert.equal(digest(gridRaw),'2dad4c87bc69571ab5eee06264f1cb29d66ad9a60b2f21a6769956adc8f0a11d');
const image=fs.readFileSync('.gsmg-private/sources/grid-live-2026-11-27.png');assert.equal(digest(image),grid.imageSha256);
if(fs.existsSync(filename)){const old=JSON.parse(fs.readFileSync(filename));assert.equal(old.generatorSha256,generator);console.log('S131 already complete; repeat skipped.');process.exit(0);}
const dirs=[[1,0],[0,1],[-1,0],[0,-1]],seen=new Set(),markers=[];let r=0,c=0,d=0;
for(let i=0;i<196;i++){
 const kind=grid.rows[r][c];if('BY'.includes(kind))markers.push(kind);seen.add(`${r},${c}`);
 let nr=r+dirs[d][0],nc=c+dirs[d][1];if(nr<0||nr>=14||nc<0||nc>=14||seen.has(`${nr},${nc}`)){d=(d+1)%4;nr=r+dirs[d][0];nc=c+dirs[d][1];}r=nr;c=nc;
}
const primes=[];for(let x=2;primes.length<24;x++){if(Array.from({length:Math.max(0,Math.floor(Math.sqrt(x))-1)},(_,i)=>i+2).every(k=>x%k!==0))primes.push(x);}
assert.equal(markers.join(''),'BBBBYBBBYYBBBBYBBYYBYYBY');
const sums={B:0,Y:0};markers.forEach((v,i)=>sums[v]+=primes[i]);assert.deepEqual(sums,{B:484,Y:479});
// Directly enumerate the declared 24-choose-9 family once; do not create streams.
let total=0,hits=0,joint=0,excludeFive=0;
function visit(start,left,sum,hasFive){
 if(left===0){total++;if(!hasFive)excludeFive++;if(sum===479){hits++;if(!hasFive)joint++;}return;}
 for(let i=start;i<=24-left;i++)visit(i+1,left-1,sum+primes[i],hasFive||primes[i]===5);
}visit(0,9,0,false);
assert.equal(total,1307504);assert.equal(hits,3040);assert.equal(joint,2523);
const blueSmall=primes.filter((p,i)=>markers[i]==='B'&&p<=5),balances=[];
for(let mask=0;mask<(1<<blueSmall.length);mask++){const subset=blueSmall.filter((_,i)=>mask&(1<<i));if(subset.reduce((a,b)=>a+b,0)===5)balances.push(subset);}
assert.deepEqual(balances,[[2,3],[5]]);
const py=spawnSync('py',['-c',String.raw`import json,sys,math
p=json.loads(sys.argv[1])
def count(values):
    dp={(0,0):1}
    for v in values:
        nxt=dp.copy()
        for (k,s),n in dp.items():
            if k<9 and s+v<=479:nxt[k+1,s+v]=nxt.get((k+1,s+v),0)+n
        dp=nxt
    return dp.get((9,479),0)
print(json.dumps({'total':math.comb(24,9),'hits':count(p),'joint':count([x for x in p if x!=5]),'excludeFive':math.comb(23,9)}))`,JSON.stringify(primes)],{encoding:'utf8'});
assert.equal(py.status,0,py.stderr);assert.deepEqual(JSON.parse(py.stdout),{total,hits,joint,excludeFive});
const report={id:'S131-2026-12-14',complete:true,auditedAt:new Date().toISOString(),generatorSha256:generator,
 sources:{claimUrl:source.url,claimRetrievedDate:source.retrievedDate,claimContentSha256:digest(source.content),imageUrl:grid.source,imageRetrievedDate:grid.fetchedDate,imageSha256:digest(image),gridArtifactSha256:digest(gridRaw)},
 model:'Uniform assignments of exactly nine yellow labels to the fixed first 24 primes; source-selected target sum 479. Joint count additionally keeps prime 5 blue. Reference family only, not a model of how the URL was generated.',
 results:{markerSequence:markers.join(''),primes,sums,totalAssignments:total,yellowSum479: hits,yellowSum479AndFiveBlue:joint,fiveBlueAssignments:excludeFive,fixedTargetFraction:hits/total,jointFixedTargetFraction:joint/total,conditionalOnFiveBlueFraction:joint/excludeFive,blueOnlyRemovalSubsetsBalancingSums:balances,independentPythonDPMatches:true},
 counts:{referenceAssignments:total,independentDPModels:2,newPasswords:0,aesDecryptions:0},kdf:null,
 limitations:'Reproduces Discovery #69 counts, not a global discovery probability. The color sequence is already fixed by ASCII URL parity; prime weighting, target offset, boundary interpretation and one-prime restriction were selected outside this family. The single-prime balancing answer is unique only after restricting subset size to one; two blue-prime subsets balance without that rule. No candidate or pointer-derived key is generated.',
 next:'Retain the exact arithmetic with its conditional scope; require an independently justified prime-weighting/removal rule or consumer before interpreting 479 as a key instruction. Do not repeat the census or scan nearby sums.'};
fs.writeFileSync(filename,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report.results));
