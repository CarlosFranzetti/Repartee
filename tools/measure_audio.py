#!/usr/bin/env python3
"""Audio analysis half of tools/measure-records.mjs. Facts only: tempo, key/mode, brightness, swing, loudness.
Nothing is transcribed or stored besides those scalars.
  python3 -I tools/measure_audio.py file.wav [catalogBpm]     -> one JSON object on stdout
  python3 -I tools/measure_audio.py --selftest                -> synthetic click+chord check, exit 1 on failure
Input: mono 22.05 kHz 16-bit WAV (ffmpeg -ac 1 -ar 22050)."""
import sys, json, wave
import numpy as np

SR = 22050
NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
KMAJ = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
KMIN = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])


def read_wav(p):
    with wave.open(p, "rb") as w:
        assert w.getnchannels() == 1 and w.getframerate() == SR and w.getsampwidth() == 2
        return np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float64) / 32768.0


def stft(x, n, hop):
    win = np.hanning(n)
    nf = 1 + (len(x) - n) // hop
    idx = np.arange(n)[None, :] + hop * np.arange(nf)[:, None]
    return np.abs(np.fft.rfft(x[idx] * win, axis=1))


def tempo(x, cat_bpm):
    n, hop = 1024, 256
    S = stft(x, n, hop)
    fps = SR / hop
    L = np.log1p(30.0 * S)
    flux = np.maximum(L[1:] - L[:-1], 0).sum(1)
    flux = np.maximum(flux - np.convolve(flux, np.ones(43) / 43, mode="same"), 0)  # drop slow trend
    f = flux - flux.mean()
    m = len(f)
    F = np.fft.rfft(f, 2 * m)
    ac = np.fft.irfft(F * np.conj(F))[:m]
    ac = ac / (ac[0] + 1e-12)
    ac = ac / (1 - np.arange(m) / m)  # unbias

    def acv(lag):
        lag = np.asarray(lag, float)
        i = np.clip(np.floor(lag).astype(int), 0, m - 2)
        fr = lag - i
        return ac[i] * (1 - fr) + ac[i + 1] * fr

    grid = np.arange(55.0, 215.0, 0.25)
    score = np.zeros_like(grid)
    for k, wk in ((1, 1.0), (2, 0.6), (3, 0.4), (4, 0.3)):  # comb over lag multiples
        lag = k * 60.0 * fps / grid
        ok = lag < m * 0.9
        score[ok] += wk * acv(lag[ok])
    score = score * np.exp(-0.5 * (np.log2(grid / 120.0) / 0.9) ** 2)  # gentle log-Gaussian prior around 120 bpm
    pk = [i for i in range(1, len(grid) - 1) if score[i] >= score[i - 1] and score[i] > score[i + 1]]
    pk.sort(key=lambda i: -score[i])
    if not pk:
        return dict(tempo=None, tempoRaw=None, tempoConfidence=0.0)
    best = pk[0]
    raw = float(grid[best])
    rival = 0.0  # strongest peak that is not the same tempo or a simple octave/fifth relative
    for i in pk[1:]:
        r = grid[i] / raw
        if min(abs(r - 0.5), abs(r - 2), abs(r - 1.5), abs(r - 2 / 3), abs(r - 1)) > 0.06:
            rival = score[i]
            break
    floor = float(np.median(score))
    conf = float(np.clip((score[best] - max(rival, floor)) / (score[best] - floor + 1e-9), 0, 1)) if score[best] > floor else 0.0
    chosen = raw
    if cat_bpm:
        cands = [c for c in (raw / 2, raw, raw * 2) if 50 <= c <= 220]
        chosen = min(cands, key=lambda c: abs(c - cat_bpm))
        for i in pk[1:4]:  # a close secondary peak that lands on the catalog tempo wins
            for c in (grid[i] / 2, grid[i], grid[i] * 2):
                if abs(c - cat_bpm) < abs(chosen - cat_bpm) and abs(c - cat_bpm) / cat_bpm < 0.06 and score[i] > 0.6 * score[best]:
                    chosen = float(c)
    return dict(tempo=round(float(chosen), 1), tempoRaw=round(raw, 1), tempoConfidence=round(conf, 2), _flux=flux, _fps=fps)


def swing(flux, fps, bpm):
    """Position of the off-beat 8th relative to the straight grid: 0 = straight, 1 = full triplet swing. Coarse."""
    if not bpm:
        return None
    best = None
    for b in np.arange(bpm * 0.985, bpm * 1.015, bpm * 0.0005):
        period = fps * 60.0 / b
        ph = (np.arange(len(flux)) % period) / period
        prof, _ = np.histogram(ph, bins=48, range=(0, 1), weights=flux)
        v = prof.std()
        if best is None or v > best[0]:
            best = (v, b, prof)
    prof = best[2]
    prof = np.convolve(np.r_[prof[-2:], prof, prof[:2]], np.ones(3) / 3, mode="same")[2:-2]
    prof = np.roll(prof, -int(np.argmax(prof)))  # beat onset at bin 0
    lo, hi = 18, 36  # 0.375 .. 0.75 of the beat
    seg = prof[lo:hi]
    if seg.max() < 0.15 * prof.max():
        return None
    pos = (lo + int(np.argmax(seg))) / 48.0
    return round(float(np.clip((pos - 0.5) / (1 / 6), 0, 1)), 2)


def key(x):
    n, hop = 8192, 4096
    S = stft(x, n, hop)
    f = np.fft.rfftfreq(n, 1 / SR)
    sel = (f >= 45) & (f <= 2200)
    fs = f[sel]
    A = np.sqrt(S[:, sel]) * (1.0 + 1.5 * (fs < 300) + 0.5 * (fs < 120))[None, :]  # bass counts more
    A = A / (A.sum(1, keepdims=True) + 1e-9)
    e = A.sum(0)
    midi = 69 + 12 * np.log2(fs / 440.0)
    best = None
    for s in (-1 / 3, 0.0, 1 / 3):  # tuning offset that concentrates energy on semitone centres
        d = np.abs((midi - s) - np.round(midi - s))
        sc = (e * np.exp(-(d / 0.15) ** 2)).sum()
        if best is None or sc > best[0]:
            best = (sc, s)
    pc = np.round(midi - best[1]).astype(int) % 12
    chroma = np.zeros(12)
    np.add.at(chroma, pc, e)
    chroma = chroma / chroma.sum()
    res = []
    for mode, prof in (("major", KMAJ), ("minor", KMIN)):
        for t in range(12):
            res.append((float(np.corrcoef(chroma, np.roll(prof, t))[0, 1]), t, mode))
    res.sort(reverse=True)
    r1, r2 = res[0], res[1]
    margin = r1[0] - r2[0]
    return dict(key=NAMES[r1[1]], mode=r1[2], keyR=round(r1[0], 3), keyRunnerUp=NAMES[r2[1]] + " " + r2[2],
                keyConfidence=round(margin, 3), keyConfident=bool(margin >= 0.04 and r1[0] >= 0.6))


def centroid(x):
    S = stft(x, 2048, 1024)
    f = np.fft.rfftfreq(2048, 1 / SR)
    en = S.sum(1)
    ok = en > en.max() * 0.01
    return float(((S * f[None, :]).sum(1)[ok] / en[ok]).mean())


def analyse(x, cat_bpm=None):
    t = tempo(x, cat_bpm)
    fl, fps = t.pop("_flux", None), t.pop("_fps", None)
    sw = swing(fl, fps, t["tempo"]) if fl is not None else None
    k = key(x)
    rms = float(np.sqrt(np.mean(x ** 2)) + 1e-12)
    return dict(**t, **k, brightnessHz=round(centroid(x)), swing=sw, loudnessDb=round(20 * np.log10(rms), 1))


def synth(bpm, root, minor, secs=30, seed=1):
    rng = np.random.default_rng(seed)
    t = np.arange(int(secs * SR)) / SR
    x = np.zeros_like(t)
    beat = 60.0 / bpm
    for i in range(int(secs / beat * 2)):  # noise click on every 8th, accented on the beat
        t0 = int(i * beat / 2 * SR)
        L = 600
        if t0 + L >= len(x):
            break
        x[t0:t0 + L] += (1.0 if i % 2 == 0 else 0.5) * np.exp(-np.arange(L) / 90.0) * rng.standard_normal(L) * 0.6
    f0 = 440 * 2 ** ((root - 9) / 12.0) / 2
    for iv in (0, 3 if minor else 4, 7):  # sustained triad with harmonics
        for h in (1, 2, 3, 4):
            x += 0.12 / h * np.sin(2 * np.pi * f0 * 2 ** (iv / 12) * h * t)
    x += 0.25 * np.sin(2 * np.pi * (f0 / 2) * t)  # bass on the root
    return x / np.abs(x).max() * 0.8


def selftest():
    ok = True
    for bpm, root, minor in ((120, 2, True), (93, 9, False), (140, 6, True)):
        r = analyse(synth(bpm, root, minor), cat_bpm=bpm)
        raw = analyse(synth(bpm, root, minor), cat_bpm=None)  # without the catalog hint
        want = NAMES[root] + (" minor" if minor else " major")
        got = r["key"] + " " + r["mode"]
        good = abs(raw["tempo"] - bpm) <= 1.0 and got == want
        ok &= good
        print(json.dumps(dict(expected=dict(bpm=bpm, key=want), tempoNoHint=raw["tempo"], tempoConf=raw["tempoConfidence"], key=got, keyConf=r["keyConfidence"], swing=r["swing"], ok=good)))
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    if sys.argv[1] == "--selftest":
        selftest()
    print(json.dumps(analyse(read_wav(sys.argv[1]), float(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2] != "null" else None)))
