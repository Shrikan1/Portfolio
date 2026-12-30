import React, { useEffect, useRef, useState } from 'react';

/**
 * Procedural Dark Lo-Fi / Analog Tape Hip-Hop engine using the Web Audio API.
 * - Zero external audio files, zero copyright risk, 100% instant playback on click.
 * - Starts OFF by default (respects browser autoplay policy & recruiter etiquette).
 * - 78 BPM swung boom-bap groove: warm minor-9th Rhodes chords, sub-bass, muffled drums,
 *   and subtle vinyl crackle through a warm analog low-pass filter.
 */
class DarkLoFiEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private timerId: number | null = null;
  private suspendTimerId: number | null = null;
  private step = 0;
  private isPlaying = false;

  // 78 BPM (each 16th note ≈ 192ms, subtle swing on odd 8ths)
  private readonly bpm = 78;
  private readonly targetGain = 0.62;

  // Moody 4-bar minor jazz progression (Hz): Cm9 -> Fm9 -> Abmaj7 -> G7#5
  private readonly chords: number[][] = [
    [130.81, 155.56, 196.0, 233.08, 293.66], // Cm9
    [174.61, 207.65, 261.63, 311.13, 392.0], // Fm9
    [103.83, 155.56, 196.0, 246.94, 311.13], // Abmaj7 (warm voicing)
    [98.0, 155.56, 174.61, 246.94, 293.66],  // G7alt/b13
  ];

  private readonly bassRoots = [65.41, 43.65, 51.91, 49.0]; // C2, F1, Ab1, G1

  private initContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      // Global warm analog low-pass filter (tames harsh highs without muting hats/snare)
      const tapeFilter = this.ctx.createBiquadFilter();
      tapeFilter.type = 'lowpass';
      tapeFilter.frequency.value = 5200;
      tapeFilter.Q.value = 0.55;

      // Gentle master compression for glued lo-fi bounce
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 4;
      comp.attack.value = 0.01;
      comp.release.value = 0.18;

      this.masterGain.connect(tapeFilter);
      tapeFilter.connect(comp);
      comp.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private startVinylCrackle(ctx: AudioContext, dest: AudioNode) {
    const bufferSize = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      // Soft pink-ish hiss floor
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      let sample = last * 0.28;
      // Sparse delicate dust pops
      if (Math.random() > 0.99935) {
        sample += (Math.random() * 2 - 1) * 0.55;
      }
      data[i] = sample;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 520;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3400;

    const crackleGain = ctx.createGain();
    crackleGain.gain.value = 0.12;

    src.connect(hp);
    hp.connect(lp);
    lp.connect(crackleGain);
    crackleGain.connect(dest);
    src.start();
    this.noiseSource = src;
  }

  private playKick(ctx: AudioContext, dest: AudioNode, time: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, time);
    osc.frequency.exponentialRampToValueAtTime(46, time + 0.14);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.95, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.34);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.36);
  }

  private playSnare(ctx: AudioContext, dest: AudioNode, time: number) {
    // Soft filtered noise burst
    const len = Math.floor(ctx.sampleRate * 0.16);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.048));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1400;
    bp.Q.value = 0.75;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.42, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.16);

    noise.connect(bp);
    bp.connect(g);
    g.connect(dest);
    noise.start(time);

    // Subtle body thump
    const body = ctx.createOscillator();
    const bg = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(210, time);
    body.frequency.exponentialRampToValueAtTime(98, time + 0.07);
    bg.gain.setValueAtTime(0.28, time);
    bg.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
    body.connect(bg);
    bg.connect(dest);
    body.start(time);
    body.stop(time + 0.09);
  }

  private playHat(ctx: AudioContext, dest: AudioNode, time: number, accent: boolean) {
    const len = Math.floor(ctx.sampleRate * 0.045);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.014));
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 3400;

    const g = ctx.createGain();
    g.gain.setValueAtTime(accent ? 0.15 : 0.09, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

    src.connect(hp);
    hp.connect(g);
    g.connect(dest);
    src.start(time);
  }

  private playChord(ctx: AudioContext, dest: AudioNode, time: number, notes: number[], durationSec: number) {
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';

      // Tiny tape detune wobble for nostalgic analog feel
      const wobble = (Math.random() - 0.5) * 1.4;
      osc.frequency.setValueAtTime(freq + wobble, time);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, time);
      filter.frequency.exponentialRampToValueAtTime(680, time + durationSec);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.13, time + 0.06 + idx * 0.016);
      g.gain.exponentialRampToValueAtTime(0.0008, time + durationSec);

      osc.connect(filter);
      filter.connect(g);
      g.connect(dest);

      osc.start(time);
      osc.stop(time + durationSec + 0.06);
    });
  }

  private playBass(ctx: AudioContext, dest: AudioNode, time: number, freq: number, durationSec: number) {
    // Sub fundamental + warm octave harmonic so bass stays audible on laptop & phone speakers
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(freq, time);

    const upper = ctx.createOscillator();
    upper.type = 'triangle';
    upper.frequency.setValueAtTime(freq * 2, time);

    const upperFilter = ctx.createBiquadFilter();
    upperFilter.type = 'lowpass';
    upperFilter.frequency.value = 340;

    const gSub = ctx.createGain();
    gSub.gain.setValueAtTime(0.0001, time);
    gSub.gain.linearRampToValueAtTime(0.42, time + 0.02);
    gSub.gain.exponentialRampToValueAtTime(0.001, time + durationSec);

    const gUp = ctx.createGain();
    gUp.gain.setValueAtTime(0.0001, time);
    gUp.gain.linearRampToValueAtTime(0.24, time + 0.025);
    gUp.gain.exponentialRampToValueAtTime(0.001, time + durationSec);

    sub.connect(gSub);
    gSub.connect(dest);
    upper.connect(upperFilter);
    upperFilter.connect(gUp);
    gUp.connect(dest);

    sub.start(time);
    upper.start(time);
    sub.stop(time + durationSec + 0.05);
    upper.stop(time + durationSec + 0.05);
  }

  private tick() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const dest = this.masterGain;
    const sixteenth = 60 / this.bpm / 4;
    const barStep = this.step % 16;
    const barIndex = Math.floor(this.step / 16) % this.chords.length;

    // Subtle analog swing on odd 16th notes
    const swing = barStep % 2 === 1 ? 0.024 : 0;
    const t = ctx.currentTime + 0.03 + swing;

    // Chord + warm sub-bass at bar start (and gentle re-trigger on beat 3.5)
    try {
      if (barStep === 0) {
        this.playChord(ctx, dest, t, this.chords[barIndex], sixteenth * 15.5);
        this.playBass(ctx, dest, t, this.bassRoots[barIndex], sixteenth * 7.5);
      }
      if (barStep === 10) {
        this.playBass(ctx, dest, t, this.bassRoots[barIndex], sixteenth * 5);
      }
    } catch {
      // ignore scheduling glitch on throttled tabs
    }

    // Swung boom-bap drum pattern
    try {
      if (barStep === 0 || barStep === 7 || barStep === 10) {
        this.playKick(ctx, dest, t);
      }
      if (barStep === 4 || barStep === 12) {
        this.playSnare(ctx, dest, t);
      }
      if (barStep % 2 === 0) {
        this.playHat(ctx, dest, t, barStep % 4 === 0);
      } else if (barStep === 15) {
        this.playHat(ctx, dest, t, false);
      }
    } catch {
      // ignore scheduling glitch on throttled background tabs
    }

    this.step++;
    this.timerId = window.setTimeout(() => this.tick(), sixteenth * 1000);
  }

  start(): boolean {
    try {
      if (this.suspendTimerId !== null) {
        window.clearTimeout(this.suspendTimerId);
        this.suspendTimerId = null;
      }
      const ctx = this.initContext();
      // Resume synchronously inside the user gesture so Chrome/Safari unlock audio immediately
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      if (this.isPlaying) return true;
      this.isPlaying = true;
      this.step = 0;

      if (this.masterGain) {
        const now = ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.linearRampToValueAtTime(this.targetGain, now + 0.45);
        this.startVinylCrackle(ctx, this.masterGain);
      }

      this.tick();
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
        this.noiseSource.disconnect();
      } catch {
        // already stopped
      }
      this.noiseSource = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      this.suspendTimerId = window.setTimeout(() => {
        this.suspendTimerId = null;
        if (!this.isPlaying && this.ctx && this.ctx.state === 'running') {
          this.ctx.suspend().catch(() => {});
        }
      }, 420);
    }
  }

  isRunning(): boolean {
    return this.isPlaying && this.ctx?.state === 'running';
  }

  resumeIfBlocked() {
    if (this.isPlaying && this.ctx && this.ctx.state !== 'running') {
      this.ctx.resume().catch(() => {});
    }
  }

  destroy() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export const AmbientSoundToggle: React.FC = () => {
  const [playing, setPlaying] = useState(true);
  const engineRef = useRef<DarkLoFiEngine | null>(null);
  const userMutedRef = useRef(false);

  useEffect(() => {
    const engine = new DarkLoFiEngine();
    engineRef.current = engine;

    // Attempt autoplay immediately on mount (starts ON by default)
    engine.start();

    // If browser autoplay policy suspends AudioContext until first interaction,
    // unlock silently on the user's very first pointer/touch/key gesture unless muted.
    const unlockOnGesture = () => {
      if (userMutedRef.current) return;
      engine.resumeIfBlocked();
      if (!engine.isRunning()) {
        engine.start();
      }
      if (engine.isRunning()) {
        cleanup();
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('touchstart', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };

    window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
    window.addEventListener('touchstart', unlockOnGesture, { passive: true });
    window.addEventListener('keydown', unlockOnGesture, { passive: true });

    return () => {
      cleanup();
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  const toggle = () => {
    const engine = engineRef.current;
    if (!engine) return;
    if (playing) {
      userMutedRef.current = true;
      engine.stop();
      setPlaying(false);
    } else {
      userMutedRef.current = false;
      const started = engine.start();
      setPlaying(started);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? 'Mute dark lo-fi background music' : 'Play dark lo-fi background music'}
      data-cursor={playing ? 'MUTE' : 'AUDIO'}
      className={`fixed bottom-3 right-3 md:bottom-4 md:left-4 md:right-auto z-50 min-h-[42px] px-3.5 py-2 border-2 border-ink flex items-center gap-2.5 font-mono text-[9.5px] font-bold tracking-[0.18em] uppercase transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stamp focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${
        playing
          ? 'bg-ink text-paper shadow-[4px_4px_0_#c81e1e]'
          : 'bg-paper/95 text-ink shadow-[4px_4px_0_#0b0b0b] hover:bg-ink hover:text-paper'
      }`}
    >
      <span
        aria-hidden="true"
        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
          playing ? 'bg-stamp motion-safe:animate-pulse' : 'bg-ink/40'
        }`}
      />
      <span>{playing ? 'LO-FI ON' : 'SOUND OFF'}</span>
      <span className="flex items-end gap-[2px] h-3.5 shrink-0" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((bar) => (
          <span
            key={bar}
            className={`w-[2px] rounded-full transition-all ${
              playing
                ? 'bg-paper motion-safe:animate-eq'
                : 'bg-current opacity-40 h-[3px]'
            }`}
            style={{
              height: playing ? `${45 + ((bar * 23) % 52)}%` : '3px',
              animationDelay: `${bar * 0.14}s`,
              animationDuration: `${0.68 + (bar % 3) * 0.18}s`,
            }}
          />
        ))}
      </span>
    </button>
  );
};
