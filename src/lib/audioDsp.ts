/**
 * Real-time audio loading, Web Audio playback, and DSP utilities (FFT, STFT, dB, Mel)
 * for Stage 9 sound & spectrogram illustrations.
 * All waveforms and spectrograms are computed directly from the audio sample buffers.
 */

const wavCache = new Map<string, Promise<{ samples: Float32Array; sampleRate: number }>>();

/** Fetches and decodes a 16-bit PCM WAV file into normalized Float32Array samples [-1, 1]. */
export function loadRealWav(url: string): Promise<{ samples: Float32Array; sampleRate: number }> {
  const cached = wavCache.get(url);
  if (cached) return cached;

  const promise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return res.arrayBuffer();
    })
    .then((buf) => {
      const view = new DataView(buf);
      const numChannels = view.getUint16(22, true);
      const sampleRate = view.getUint32(24, true);
      const bitsPerSample = view.getUint16(34, true);
      // Find 'data' chunk
      let offset = 12;
      while (offset + 8 <= view.byteLength) {
        const id =
          String.fromCharCode(view.getUint8(offset)) +
          String.fromCharCode(view.getUint8(offset + 1)) +
          String.fromCharCode(view.getUint8(offset + 2)) +
          String.fromCharCode(view.getUint8(offset + 3));
        const size = view.getUint32(offset + 4, true);
        if (id === 'data') {
          offset += 8;
          const totalSamples = Math.floor(size / (bitsPerSample / 8) / numChannels);
          const samples = new Float32Array(totalSamples);
          for (let i = 0; i < totalSamples; i++) {
            let sum = 0;
            for (let ch = 0; ch < numChannels; ch++) {
              const bytePos = offset + (i * numChannels + ch) * 2;
              sum += view.getInt16(bytePos, true) / 32768;
            }
            samples[i] = sum / numChannels;
          }
          return { samples, sampleRate };
        }
        offset += 8 + size;
      }
      throw new Error(`No data chunk in ${url}`);
    });

  wavCache.set(url, promise);
  return promise;
}

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!sharedCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    sharedCtx = new Ctx();
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

export interface PlaybackHandle {
  stop: () => void;
}

export function playAudioSamples(
  samples: Float32Array,
  sampleRate: number,
  options?: {
    rightSamples?: Float32Array;
    playbackRate?: number;
    onProgress?: (progress01: number) => void;
    onEnded?: () => void;
  }
): PlaybackHandle {
  const ctx = getAudioContext();
  const numChannels = options?.rightSamples ? 2 : 1;
  const buffer = ctx.createBuffer(numChannels, samples.length, sampleRate);
  buffer.getChannelData(0).set(samples);
  if (options?.rightSamples) {
    buffer.getChannelData(1).set(options.rightSamples);
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const rate = options?.playbackRate ?? 1;
  source.playbackRate.value = rate;
  source.connect(ctx.destination);

  const durationSec = samples.length / sampleRate / rate;
  const startTime = ctx.currentTime;
  let rafId = 0;
  let stopped = false;

  const tick = () => {
    if (stopped) return;
    const elapsed = ctx.currentTime - startTime;
    const p = Math.min(1, Math.max(0, elapsed / durationSec));
    options?.onProgress?.(p);
    if (p < 1) {
      rafId = requestAnimationFrame(tick);
    }
  };

  source.onended = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(rafId);
    options?.onProgress?.(1);
    options?.onEnded?.();
  };

  source.start();
  if (options?.onProgress) {
    rafId = requestAnimationFrame(tick);
  }

  return {
    stop: () => {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(rafId);
      try {
        source.stop();
      } catch {
        // ignore if already stopped
      }
      options?.onEnded?.();
    },
  };
}

/** Deterministic PRNG (Mulberry32) so synthesized noise clips are reproducible. */
function makeRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function synthSine(freq: number, durationSec: number, sampleRate: number, amp = 0.35): Float32Array {
  const n = Math.floor(durationSec * sampleRate);
  const out = new Float32Array(n);
  const fade = Math.min(Math.floor(0.015 * sampleRate), Math.floor(n / 4));
  for (let i = 0; i < n; i++) {
    const env = i < fade ? i / fade : i > n - fade ? (n - i) / fade : 1;
    out[i] = amp * env * Math.sin((2 * Math.PI * freq * i) / sampleRate);
  }
  return out;
}

export function synthMixed(
  components: Array<{ freq: number; amp: number }>,
  durationSec: number,
  sampleRate: number
): Float32Array {
  const n = Math.floor(durationSec * sampleRate);
  const out = new Float32Array(n);
  const fade = Math.min(Math.floor(0.015 * sampleRate), Math.floor(n / 4));
  for (let i = 0; i < n; i++) {
    const env = i < fade ? i / fade : i > n - fade ? (n - i) / fade : 1;
    let sum = 0;
    for (const c of components) {
      sum += c.amp * Math.sin((2 * Math.PI * c.freq * i) / sampleRate);
    }
    out[i] = env * sum;
  }
  return out;
}

export function synthClap(durationSec = 0.5, sampleRate = 22050): Float32Array {
  const n = Math.floor(durationSec * sampleRate);
  const out = new Float32Array(n);
  const rng = makeRng(42);
  const onset = Math.floor(0.06 * sampleRate);
  let lp = 0;
  for (let i = onset; i < n; i++) {
    const t = (i - onset) / sampleRate;
    // Double micro-burst characteristic of a hand clap + fast exponential decay
    const burst1 = Math.exp(-t * 38);
    const burst2 = t > 0.012 ? 0.65 * Math.exp(-(t - 0.012) * 28) : 0;
    const white = rng() * 2 - 1;
    lp = 0.55 * lp + 0.45 * white;
    const hp = white - 0.35 * lp;
    out[i] = Math.max(-0.9, Math.min(0.9, 0.85 * (burst1 + burst2) * hp));
  }
  return out;
}

export function synthTwoTone(
  f1: number,
  f2: number,
  durationSec = 0.8,
  sampleRate = 22050
): Float32Array {
  const n = Math.floor(durationSec * sampleRate);
  const out = new Float32Array(n);
  const half = Math.floor(n / 2);
  const fade = Math.floor(0.015 * sampleRate);
  for (let i = 0; i < n; i++) {
    const localIdx = i < half ? i : i - half;
    const localLen = i < half ? half : n - half;
    const freq = i < half ? f1 : f2;
    const env =
      localIdx < fade
        ? localIdx / fade
        : localIdx > localLen - fade
          ? (localLen - localIdx) / fade
          : 1;
    out[i] = 0.35 * env * Math.sin((2 * Math.PI * freq * i) / sampleRate);
  }
  return out;
}

export function synthSiren(durationSec = 1.2, sampleRate = 22050): Float32Array {
  const n = Math.floor(durationSec * sampleRate);
  const out = new Float32Array(n);
  let phase = 0;
  const fade = Math.floor(0.02 * sampleRate);
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    const freq = 650 + 320 * Math.sin(2 * Math.PI * 1.4 * t);
    phase += (2 * Math.PI * freq) / sampleRate;
    const env = i < fade ? i / fade : i > n - fade ? (n - i) / fade : 1;
    out[i] = 0.32 * env * (Math.sin(phase) + 0.25 * Math.sin(2 * phase));
  }
  return out;
}

export function synthSteadyNoise(durationSec = 1.0, sampleRate = 22050, seed = 7, brightness = 0.35): Float32Array {
  const n = Math.floor(durationSec * sampleRate);
  const out = new Float32Array(n);
  const rng = makeRng(seed);
  let lp = 0;
  const fade = Math.floor(0.02 * sampleRate);
  for (let i = 0; i < n; i++) {
    const white = rng() * 2 - 1;
    lp = (1 - brightness) * lp + brightness * white;
    const env = i < fade ? i / fade : i > n - fade ? (n - i) / fade : 1;
    out[i] = 0.45 * env * lp;
  }
  return out;
}

/** Simple 1-pole low-pass + zero-order downsample simulation for sample rate comparison. */
export function resampleLowPass(samples: Float32Array, srcRate: number, targetRate: number): Float32Array {
  if (targetRate >= srcRate) return samples.slice();
  const ratio = srcRate / targetRate;
  const cutoffNorm = Math.min(0.48, (targetRate * 0.45) / srcRate);
  const alpha = Math.min(1, 2 * Math.PI * cutoffNorm);
  const filtered = new Float32Array(samples.length);
  let y = 0;
  for (let i = 0; i < samples.length; i++) {
    y += alpha * (samples[i] - y);
    filtered[i] = y;
  }
  // Hold quantized steps to audibly & visually reflect lower sample rate
  const out = new Float32Array(samples.length);
  const step = Math.max(1, Math.round(ratio));
  for (let i = 0; i < samples.length; i++) {
    const idx = Math.floor(i / step) * step;
    out[i] = filtered[idx];
  }
  return out;
}

/** Synthesize illustrative approximations of the 10 UrbanSound8K classes (clearly labeled as synthesized). */
export function synthUrbanClassSample(classKey: string, durationSec = 1.2, sampleRate = 22050): Float32Array {
  const n = Math.floor(durationSec * sampleRate);
  const out = new Float32Array(n);
  const rng = makeRng(classKey.split('').reduce((a, c) => a + c.charCodeAt(0) * 31, 13));
  const fade = Math.floor(0.02 * sampleRate);

  if (classKey === 'air_conditioner') {
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sampleRate;
      const white = rng() * 2 - 1;
      lp = 0.88 * lp + 0.12 * white;
      const hum = 0.18 * Math.sin(2 * Math.PI * 110 * t) + 0.08 * Math.sin(2 * Math.PI * 220 * t);
      const env = i < fade ? i / fade : i > n - fade ? (n - i) / fade : 1;
      out[i] = env * (0.35 * lp + hum);
    }
    return out;
  }

  if (classKey === 'car_horn') {
    for (let i = 0; i < n; i++) {
      const t = i / sampleRate;
      const gate = (t > 0.08 && t < 0.45) || (t > 0.58 && t < 1.05) ? 1 : 0.02;
      const s =
        0.45 * Math.sin(2 * Math.PI * 415 * t) +
        0.35 * Math.sin(2 * Math.PI * 523 * t) +
        0.15 * Math.sin(2 * Math.PI * 830 * t);
      out[i] = 0.35 * gate * s;
    }
    return out;
  }

  if (classKey === 'children_playing') {
    let phase = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sampleRate;
      const burst = (t > 0.1 && t < 0.38) || (t > 0.55 && t < 0.92) ? 1 : 0.12;
      const freq = 620 + 180 * Math.sin(2 * Math.PI * 5.2 * t);
      phase += (2 * Math.PI * freq) / sampleRate;
      const chatter = 0.25 * Math.sin(phase) + 0.12 * (rng() * 2 - 1);
      const env = i < fade ? i / fade : i > n - fade ? (n - i) / fade : 1;
      out[i] = 0.45 * env * burst * chatter;
    }
    return out;
  }

  if (classKey === 'dog_bark') {
    let phase = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sampleRate;
      const b1 = t >= 0.1 && t < 0.36 ? Math.sin(Math.PI * ((t - 0.1) / 0.26)) : 0;
      const b2 = t >= 0.55 && t < 0.85 ? Math.sin(Math.PI * ((t - 0.55) / 0.3)) : 0;
      const env = b1 + b2;
      const f = 320 - 110 * ((t * 3) % 1);
      phase += (2 * Math.PI * f) / sampleRate;
      const bark = Math.sin(phase) + 0.5 * Math.sin(2 * phase) + 0.25 * (rng() * 2 - 1);
      out[i] = 0.35 * env * bark;
    }
    return out;
  }

  if (classKey === 'drilling') {
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sampleRate;
      const pulse = 0.5 + 0.5 * Math.sin(2 * Math.PI * 26 * t);
      const white = rng() * 2 - 1;
      lp = 0.55 * lp + 0.45 * white;
      const tone = 0.25 * Math.sin(2 * Math.PI * 340 * t) + 0.18 * Math.sin(2 * Math.PI * 680 * t);
      const env = i < fade ? i / fade : i > n - fade ? (n - i) / fade : 1;
      out[i] = 0.45 * env * pulse * (tone + 0.45 * lp);
    }
    return out;
  }

  if (classKey === 'engine_idling') {
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sampleRate;
      const throb = 0.65 + 0.35 * Math.sin(2 * Math.PI * 14 * t);
      const white = rng() * 2 - 1;
      lp = 0.9 * lp + 0.1 * white;
      const rumble = 0.25 * Math.sin(2 * Math.PI * 75 * t) + 0.16 * Math.sin(2 * Math.PI * 150 * t);
      const env = i < fade ? i / fade : i > n - fade ? (n - i) / fade : 1;
      out[i] = 0.45 * env * throb * (rumble + 0.3 * lp);
    }
    return out;
  }

  if (classKey === 'gun_shot') {
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sampleRate;
      const burst = t >= 0.15 ? Math.exp(-(t - 0.15) * 24) : 0;
      const white = rng() * 2 - 1;
      lp = 0.6 * lp + 0.4 * white;
      out[i] = 0.75 * burst * (0.6 * white + 0.4 * lp);
    }
    return out;
  }

  if (classKey === 'jackhammer') {
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sampleRate;
      const hit = ((t * 11) % 1) < 0.28 ? Math.exp(-(((t * 11) % 1) * 18)) : 0.04;
      const white = rng() * 2 - 1;
      lp = 0.65 * lp + 0.35 * white;
      const metal = 0.22 * Math.sin(2 * Math.PI * 240 * t);
      const env = i < fade ? i / fade : i > n - fade ? (n - i) / fade : 1;
      out[i] = 0.55 * env * hit * (lp + metal);
    }
    return out;
  }

  if (classKey === 'siren') {
    return synthSiren(durationSec, sampleRate);
  }

  // street_music: simple 4-note triad arpeggio + soft percussion
  const notes = [261.63, 329.63, 392.0, 523.25];
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    const step = Math.min(3, Math.floor((t / durationSec) * 4));
    const localT = (t % (durationSec / 4)) / (durationSec / 4);
    const env = Math.sin(Math.PI * localT);
    const f = notes[step];
    const tone = 0.32 * (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(2 * Math.PI * f * 2 * t));
    out[i] = env * tone;
  }
  return out;
}

/** Cooley-Tukey radix-2 FFT. Returns magnitude spectrum of length N/2. */
export function computeFFT(frame: Float32Array): Float32Array {
  const N = frame.length;
  const re = new Float32Array(N);
  const im = new Float32Array(N);

  // Hann window
  for (let i = 0; i < N; i++) {
    const w = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (N - 1)));
    re[i] = frame[i] * w;
  }

  // Bit-reversal permutation
  let j = 0;
  for (let i = 1; i < N; i++) {
    let bit = N >> 1;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
    }
  }

  // Butterfly stages
  for (let len = 2; len <= N; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wlenRe = Math.cos(ang);
    const wlenIm = Math.sin(ang);
    for (let i = 0; i < N; i += len) {
      let wRe = 1;
      let wIm = 0;
      const half = len >> 1;
      for (let k = 0; k < half; k++) {
        const uRe = re[i + k];
        const uIm = im[i + k];
        const vRe = re[i + k + half] * wRe - im[i + k + half] * wIm;
        const vIm = re[i + k + half] * wIm + im[i + k + half] * wRe;
        re[i + k] = uRe + vRe;
        im[i + k] = uIm + vIm;
        re[i + k + half] = uRe - vRe;
        im[i + k + half] = uIm - vIm;
        const nextWRe = wRe * wlenRe - wIm * wlenIm;
        wIm = wRe * wlenIm + wIm * wlenRe;
        wRe = nextWRe;
      }
    }
  }

  const numBins = N >> 1;
  const mags = new Float32Array(numBins);
  for (let i = 0; i < numBins; i++) {
    mags[i] = Math.hypot(re[i], im[i]) / (N / 2);
  }
  return mags;
}

export function computeSTFT(
  samples: Float32Array,
  fftSize = 512,
  hopSize = 256
): Float32Array[] {
  const frames: Float32Array[] = [];
  const win = new Float32Array(fftSize);
  for (let start = 0; start + fftSize <= samples.length; start += hopSize) {
    win.set(samples.subarray(start, start + fftSize));
    frames.push(computeFFT(win));
  }
  return frames;
}

export function hzToMel(hz: number): number {
  return 2595 * Math.log10(1 + hz / 700);
}

export function melToHz(mel: number): number {
  return 700 * (Math.pow(10, mel / 2595) - 1);
}

/** Computes real Log-Mel spectrogram [frameIdx][melBin] in dB relative to max. */
export function computeLogMelSpectrogram(
  samples: Float32Array,
  sampleRate: number,
  fftSize = 512,
  hopSize = 256,
  nMels = 48
): number[][] {
  const stft = computeSTFT(samples, fftSize, hopSize);
  const numBins = fftSize >> 1;
  const minMel = hzToMel(0);
  const maxMel = hzToMel(sampleRate / 2);

  const melPoints: number[] = [];
  for (let i = 0; i < nMels + 2; i++) {
    const mel = minMel + ((maxMel - minMel) * i) / (nMels + 1);
    const hz = melToHz(mel);
    melPoints.push(Math.floor(((fftSize + 1) * hz) / sampleRate));
  }

  let maxPower = 1e-12;
  const rawMel: number[][] = stft.map((mags) => {
    const row = new Array<number>(nMels).fill(0);
    for (let m = 0; m < nMels; m++) {
      const left = melPoints[m];
      const center = melPoints[m + 1];
      const right = melPoints[m + 2];
      let energy = 0;
      for (let k = left; k < center; k++) {
        if (k >= 0 && k < numBins && center > left) {
          const w = (k - left) / (center - left);
          energy += mags[k] * mags[k] * w;
        }
      }
      for (let k = center; k < right; k++) {
        if (k >= 0 && k < numBins && right > center) {
          const w = (right - k) / (right - center);
          energy += mags[k] * mags[k] * w;
        }
      }
      if (energy > maxPower) maxPower = energy;
      row[m] = energy;
    }
    return row;
  });

  // Convert to dB relative to maxPower, clamped to [-60, 0]
  return rawMel.map((row) =>
    row.map((val) => Math.max(-60, 10 * Math.log10(Math.max(val, 1e-12) / maxPower)))
  );
}

/** Viridis-inspired perceptual colormap for spectrograms (value in [0, 1]). */
export function infernoColor(t: number): [number, number, number] {
  const x = Math.max(0, Math.min(1, t));
  if (x < 0.25) {
    const u = x / 0.25;
    return [Math.round(15 + 65 * u), Math.round(10 + 15 * u), Math.round(35 + 85 * u)];
  }
  if (x < 0.55) {
    const u = (x - 0.25) / 0.3;
    return [Math.round(80 + 125 * u), Math.round(25 + 35 * u), Math.round(120 - 30 * u)];
  }
  if (x < 0.85) {
    const u = (x - 0.55) / 0.3;
    return [Math.round(205 + 45 * u), Math.round(60 + 115 * u), Math.round(90 - 70 * u)];
  }
  const u = (x - 0.85) / 0.15;
  return [Math.round(250 + 5 * u), Math.round(175 + 75 * u), Math.round(20 + 140 * u)];
}
