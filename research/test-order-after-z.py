"""S144: one bounded conditional-order test, no decoding or key candidates."""
import hashlib
import json
import math
import pathlib
import subprocess
from datetime import datetime, timezone
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
sha = lambda b: hashlib.sha256(b).hexdigest()
OUT = ROOT / 'research/order-after-z-S144.json'
TRIALS, SEED = 10000, 20261215
generator = sha(pathlib.Path(__file__).read_bytes())
decoded = (ROOT / '.gsmg-private/bifid-S5/decoded.txt').read_text(encoding='utf-8')
assert sha(decoded.encode()) == '0c5d984f90e9baefc09f1d3888e62acbd101f9b0194887e2ae88fc6c9967745e'
page = (ROOT / '.gsmg-private/sources/salphaseion-2026-11-27.html').read_bytes()
assert sha(page) == 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77'
protocol = json.loads((ROOT / '.gsmg-private/sources/order-protocol-S144.json').read_text(encoding='utf-8'))
method = json.loads((ROOT / '.gsmg-private/sources/order-method-S144.json').read_text(encoding='utf-8'))
assert 'within_selector_classes' in method['content']
assert '100,000 trials' in protocol['content']
keep = [i for i,c in enumerate(decoded[1::2]) if c not in 'IO']
payload = ''.join(decoded[2*i+1] for i in keep)
selector = ''.join(decoded[2*i] for i in keep)
assert len(payload) == 256
assert sha(payload.encode()) == '1740b55ba5d224e86f61054bacd7caf90a8cf2c4418535c67d092903c4509f35'
indices = [i for i,k in enumerate(keep) if k>=49]
assert len(indices) == 211
alphabet = ''.join(sorted(set(payload)))
v = np.array([alphabet.index(payload[i]) for i in indices], dtype=np.int64)
states = np.array(['BCDE'.index(selector[i]) for i in indices], dtype=np.int64)
groups = np.array([i//16 for i in indices], dtype=np.int64)
K = len(alphabet)
def table(values, labels):
    return np.bincount(labels*K+values, minlength=(int(labels.max())+1)*K).reshape(-1,K)
actual = table(v,groups)
rows, cols = actual.sum(1)>0, actual.sum(0)>0
compact = actual[rows][:,cols]
expected = compact.sum(1)[:,None]*compact.sum(0)[None,:]/len(v)
def score(values):
    a = table(values,groups)[rows][:,cols]
    return float(np.sum((a-expected)**2/expected))
observed = score(v)
assert abs(observed-350.7997)<0.0001

# Independent Node contingency construction and algebraically different sum.
node = r"""
const a=require('node:assert/strict'),x=JSON.parse(process.argv[1]);
function statistic(values,groups){const counts=new Map(),rs=new Map(),cs=new Map();
 for(let i=0;i<values.length;i++){const r=groups[i],c=values[i],key=r+','+c;counts.set(key,(counts.get(key)||0)+1);rs.set(r,(rs.get(r)||0)+1);cs.set(c,(cs.get(c)||0)+1);}
 let sum=-values.length;for(const [key,n] of counts){const [r,c]=key.split(',').map(Number);sum+=values.length*n*n/(rs.get(r)*cs.get(c));}return sum;}
a.ok(Math.abs(statistic([...Array(12).fill(0),...Array(4).fill(1),...Array(4).fill(0),...Array(12).fill(1)],[...Array(16).fill(0),...Array(16).fill(1)])-8)<1e-10);
a.equal(statistic([...Array(16).fill(0),...Array(16).fill(1)],[...Array(16).fill(0),...Array(16).fill(1)]),32);
process.stdout.write(JSON.stringify({observed:statistic(x.values,x.groups),fixtures:2}));
"""
node_result = json.loads(subprocess.run(['node','-e',node,json.dumps(dict(values=v.tolist(),groups=groups.tolist()))],check=True,capture_output=True,text=True).stdout)
assert abs(node_result['observed']-observed)<1e-9
fingerprints = dict(decodedSha256=sha(decoded.encode()),payloadSha256=sha(payload.encode()),
                    selectorSha256=sha(selector.encode()),protocolContentSha256=sha(protocol['content'].encode()),
                    methodContentSha256=sha(method['content'].encode()),pageSha256=sha(page))
rng = np.random.default_rng(SEED)
done, exceed, total, squares = 0,0,0.0,0.0
if OUT.exists():
    previous = json.loads(OUT.read_text(encoding='utf-8'))
    assert previous['generatorSha256']==generator and previous['inputs']==fingerprints
    if previous['complete']:
        print('S144 complete; repeated permutation trials skipped.')
        raise SystemExit()
    done,exceed,total,squares = [previous['checkpoint'][k] for k in ['trials','exceedances','sum','sumSquares']]
    rng.bit_generator.state = previous['checkpoint']['rngState']
positions = [np.flatnonzero(states==c) for c in range(4)]
contingency = table(v,states)
def save():
    p=(exceed+1)/(done+1)
    report=dict(id='S144-2026-12-15',complete=done==TRIALS,auditedAt=datetime.now(timezone.utc).isoformat(),
        generatorSha256=generator,inputs=fingerprints,
        sources=dict(protocolUrl=protocol['url'],methodUrl=method['url'],retrievedDateUtc=protocol['retrievedDateUtc'],
                     originalPageRetrieved='2026-11-27'),
        model='One pre-existing after-Z residual object; preserve original filtered-256 row labels (index//16), keep source pairs >=49, shuffle payload only within aligned B/C/D/E classes. No unrestricted null, other cuts, half tests or decoding candidates.',
        parameters=dict(targetTrials=TRIALS,seed=SEED,numpyVersion=np.__version__,rng='PCG64'),
        results=dict(size=len(v),observed=observed,independentNodeObserved=node_result['observed'],
                     statisticFixtures=2,exceedances=exceed,trials=done,pMonteCarlo=p,
                     monteCarloStandardError=math.sqrt(p*(1-p)/(done+1)),
                     nullMean=total/done if done else None,
                     nullSd=math.sqrt(max(0,squares/done-(total/done)**2)) if done else None,
                     rowSizes=actual.sum(1).tolist(),selectorSizes=[len(p) for p in positions]),
        checkpoint=dict(trials=done,exceedances=exceed,sum=total,sumSquares=squares,rngState=rng.bit_generator.state),
        kdf=None,passwords=0,aesDecryptions=0,
        limitations='Reproduces one previously noticed structural diagnostic with a new fixed bounded trial set. Marker deletion, row geometry and statistic are post-exploration choices; no global significance, plaintext, algorithm or key is established. Do not multiply with marker probabilities. Community 100000-trial results and selector key-search negatives are not inherited.',
        next='Retain only the limited conditional order finding; require a source-backed decoding consumer. Do not rerun this completed trial set or expand cuts/nulls to obtain a smaller p-value.')
    OUT.write_text(json.dumps(report,indent=2)+'\n')
    return report
for trial in range(done,TRIALS):
    shuffled=v.copy()
    for ix in positions:
        shuffled[ix]=rng.permutation(v[ix])
    if trial<16 or trial%1000==0:
        assert np.array_equal(table(shuffled,states),contingency)
    statistic=score(shuffled)
    exceed+=statistic>=observed-1e-10
    total+=statistic
    squares+=statistic*statistic
    done=trial+1
    if done%1000==0:
        save()
report=save()
print(json.dumps(report['results']))
