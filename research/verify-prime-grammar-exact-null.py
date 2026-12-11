"""S107 independent integer recurrence checker, using saved non-sensitive DP states."""
import functools, hashlib, json, math, pathlib, time

root = pathlib.Path(__file__).resolve().parent.parent
cache = root / '.gsmg-private/prime-grammar-S107-memo.json'
expected_memo_sha = 'e73d2f3175e6ebf64ab1af6f0e0a85674b823785d90aa6eb48323d415273bf1c'
raw = cache.read_bytes()
assert hashlib.sha256(raw).hexdigest() == expected_memo_sha
memo = {key: int(value) for key, value in json.loads(raw)}
del raw
original_states = len(memo)
primes = {n for n in range(2, 93) if all(n % d for d in range(2, math.isqrt(n) + 1))}

@functools.lru_cache(maxsize=None)
def transition(completed, pending, symbol):
    c = {int(x) for x in completed.split('.') if x}
    p = {int(x) for x in pending.split('.') if x}
    done = {k + 1 for k in c if k + 1 not in primes}
    waiting = set()
    if symbol == 0:
        done.update(k + 1 for k in c if k + 1 in primes)
        waiting.update(k for k in c if k + 1 in primes)
    elif symbol == 1:
        done.update(k + 1 for k in p)
    return '.'.join(map(str, sorted(done))), '.'.join(map(str, sorted(waiting)))

def make_key(left, c, p):
    return '|'.join([*map(str, left), c, p])

def terminal(left, c, p):
    if not c and not p:
        return 0
    if sum(left) == 0:
        return int(bool(c))
    return None

def cached_child(left, c, p):
    stop = terminal(left, c, p)
    return stop if stop is not None else memo[make_key(left, c, p)]

# Verify every completed saved state's recurrence. Child totals are not merely trusted.
checked = 0
for key, value in memo.items():
    b, e, o, c, p = key.split('|')
    left = [int(b), int(e), int(o)]
    total = 0
    for symbol in range(3):
        if left[symbol]:
            remaining = left.copy()
            remaining[symbol] -= 1
            d, q = transition(c, p, symbol)
            total += cached_child(remaining, d, q)
    assert total == value, key
    checked += 1

new_states = 0
def finish(left, c, p):
    global new_states
    stop = terminal(left, c, p)
    if stop is not None:
        return stop
    key = make_key(left, c, p)
    if key in memo:
        return memo[key]
    total = 0
    for symbol in range(3):
        if left[symbol]:
            remaining = left.copy()
            remaining[symbol] -= 1
            d, q = transition(c, p, symbol)
            total += finish(remaining, d, q)
    memo[key] = total
    new_states += 1
    assert new_states <= 250000
    return total

accepted = finish([25, 18, 48], '0', '')
denominator = math.factorial(91) // math.prod(math.factorial(n) for n in [25, 18, 48])
state_path = root / 'research/prime-grammar-exact-null-S107.json'
state_raw = state_path.read_bytes()
state = json.loads(state_raw)
assert state['complete']
assert accepted == int(state['acceptedCategoryStrings'])
assert denominator == int(state['totalCategoryStrings'])
report = {
    'id': 'S107-independent-recurrence-verification', 'complete': True,
    'verifiedAt': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
    'generatorSha256': hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest(),
    'inputMemoSha256': expected_memo_sha,
    'completedNodeArtifactSha256': hashlib.sha256(state_raw).hexdigest(),
    'savedStatesWithEveryChildRecurrenceVerified': checked,
    'originalSavedStates': original_states,
    'additionalRootCompletionStates': new_states,
    'acceptedCategoryStrings': str(accepted), 'totalCategoryStrings': str(denominator),
    'agreesWithNode': True,
    'method': 'Independent Python integer arithmetic and set transitions; verify every saved recurrence, then finish root without using its claimed count.',
    'limitation': 'Verification of the same mathematical model and saved dependency graph, not an independent puzzle-model justification or new decryption.'
}
(root / 'research/prime-grammar-independent-S107.json').write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
print(json.dumps(report, indent=2))
