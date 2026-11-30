import math, random, wave
from pathlib import Path

OUT = Path('public/audio/sfx')
OUT.mkdir(parents=True, exist_ok=True)
RATE = 24000

def synth(name, seconds, fn):
    rng = random.Random(name)
    n = int(RATE * seconds)
    with wave.open(str(OUT / f'{name}.wav'), 'wb') as f:
        f.setparams((1, 2, RATE, n, 'NONE', 'not compressed'))
        data = bytearray()
        for i in range(n):
            t = i / RATE
            val = max(-1, min(1, fn(t, seconds, rng)))
            data.extend(int(val * 32767).to_bytes(2, 'little', signed=True))
        f.writeframes(data)

def envelope(t, d, attack=.01, release=.08):
    return min(1, t / attack if attack else 1, (d-t) / release if release else 1)

def noise(kind, seconds, gain, cutoff=1):
    prev = 0
    def sample(t, d, rng):
        nonlocal prev
        raw = rng.uniform(-1, 1)
        prev = prev + (raw-prev)*cutoff
        env = envelope(t,d,.025,min(.14,d*.35))
        if kind == 'whoosh': env *= math.sin(math.pi*t/d)**.7
        elif kind == 'slap': env *= math.exp(-t*18)
        elif kind == 'scribble': env *= .65+.35*math.sin(t*95)**2
        return prev * env * gain
    synth(kind, seconds, sample)

noise('whoosh', .36, .19, .2)
noise('scribble', .26, .16, .8)
noise('marker', .30, .11, .32)
noise('slap', .20, .24, .95)
synth('tick', .095, lambda t,d,r: math.sin(2*math.pi*1600*t)*math.exp(-t*65)*.20)
synth('chime', .55, lambda t,d,r: (math.sin(2*math.pi*880*t)+.55*math.sin(2*math.pi*1320*t))*math.exp(-t*5)*.12)
