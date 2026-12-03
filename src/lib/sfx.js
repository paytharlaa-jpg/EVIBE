// Modern EV-keynote intro sound design, synthesised live with the Web Audio API
// (no audio files, nothing to license). Clean, luminous and electric:
//   airy shimmer riser → radiant electric chord bloom with tight sub pulse →
//   silky aerodynamic sweeps with glassy taps → pentatonic crystalline ticks →
//   smooth EV turbine harmonic swell + spark chime → serene ambient pulse pad →
//   bright upward shimmer into harmonic resolution.
//
// Browsers keep audio suspended until the visitor interacts with the page;
// every cue checks that the context is running, so nothing piles up while
// blocked. Call fx.unlock() from any click/tap/key to start sound.

export function createSfx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  let ctx;
  try {
    ctx = new AC();
  } catch {
    return null;
  }

  const master = ctx.createGain();
  master.gain.value = 0.82;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.knee.value = 12;
  comp.ratio.value = 3.5;
  comp.attack.value = 0.004;
  comp.release.value = 0.28;
  master.connect(comp).connect(ctx.destination);

  // Bright, spacious glass-hall reverb
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse(ctx, 3.2, 2.6);
  const air = ctx.createBiquadFilter();
  air.type = 'lowpass';
  air.frequency.value = 6800;
  const wet = ctx.createGain();
  wet.gain.value = 0.36;
  reverb.connect(air).connect(wet).connect(master);

  const noise = noiseBuffer(ctx, 3);

  let muted = false;
  const live = () => ctx.state === 'running' && !muted;
  const now = () => ctx.currentTime + 0.012;

  const out = (node, { pan = 0, send = 0.32 } = {}) => {
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
    if (p.pan) p.pan.value = pan;
    node.connect(p);
    p.connect(master);
    if (send) {
      const s = ctx.createGain();
      s.gain.value = send;
      p.connect(s).connect(reverb);
    }
    return p;
  };
  const noiseSrc = (t, dur) => {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    s.loop = true;
    s.start(t, Math.random() * 2);
    s.stop(t + dur + 0.1);
    return s;
  };
  const env = (g, t, a, peak, d) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  };
  const osc = (type, f, t, dur) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.start(t);
    o.stop(t + dur);
    return o;
  };

  // Clean glass/ceramic percussive tap + warm low body
  const tap = (t, size = 1, pan = 0, pitch = 220) => {
    const o = osc('sine', pitch, t, 0.55);
    o.frequency.exponentialRampToValueAtTime(58, t + 0.22);
    const g = ctx.createGain();
    env(g, t, 0.003, 0.48 * size, 0.35);
    o.connect(g);
    out(g, { pan: pan * 0.4, send: 0.38 });

    const chime = osc('triangle', pitch * 3, t, 0.45);
    const cg = ctx.createGain();
    env(cg, t, 0.002, 0.08 * size, 0.28);
    chime.connect(cg);
    out(cg, { pan, send: 0.55 });
  };

  // Radiant electric chord bloom (Dmaj9 shimmer + clean sub pulse)
  const bloom = (t, level = 1) => {
    // Tight clean sub pulse
    const sub = osc('sine', 146.83, t, 1.4);
    sub.frequency.exponentialRampToValueAtTime(48.99, t + 0.55);
    const sg = ctx.createGain();
    env(sg, t, 0.008, 0.65 * level, 1.15);
    sub.connect(sg);
    out(sg, { send: 0.12 });

    // Warm electric synth chord (D3, A3, E4, F#4, A4)
    const chord = [146.83, 220.0, 329.63, 369.99, 440.0];
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 1.4;
    lp.frequency.setValueAtTime(500, t);
    lp.frequency.exponentialRampToValueAtTime(4200 * level, t + 0.28);
    lp.frequency.exponentialRampToValueAtTime(900, t + 2.6);
    const cg = ctx.createGain();
    env(cg, t, 0.03, 0.22 * level, 2.5);
    lp.connect(cg);
    out(cg, { send: 0.58 });

    chord.forEach((f, i) => {
      const o = osc(i < 2 ? 'triangle' : 'sine', f, t, 2.8);
      o.frequency.setValueAtTime(f * 0.992, t);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.14);
      o.connect(lp);
    });

    // High crystalline sparkle harmonics
    [880, 1174.66, 1318.51].forEach((f, i) => {
      const o = osc('sine', f, t + 0.02 * i, 1.8);
      const og = ctx.createGain();
      env(og, t + 0.02 * i, 0.015, 0.045 * level, 1.4 - i * 0.2);
      o.connect(og);
      out(og, { pan: [-0.45, 0.45, 0][i], send: 0.72 });
    });
  };

  const fx = {
    ctx,
    get running() {
      return ctx.state === 'running';
    },
    unlock() {
      if (ctx.state !== 'running') ctx.resume?.();
    },
    setMuted(m) {
      muted = m;
      master.gain.setTargetAtTime(m ? 0 : 0.82, ctx.currentTime, 0.05);
    },

    /** Energy streak: airy crystalline shimmer sweep into a clean pause. */
    riser(dur = 0.72) {
      if (!live()) return;
      const t = now();
      const n = noiseSrc(t, dur);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 3.2;
      bp.frequency.setValueAtTime(420, t);
      bp.frequency.exponentialRampToValueAtTime(6400, t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.28, t + dur - 0.07);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur - 0.01);
      n.connect(bp).connect(g);
      out(g, { send: 0.4 });

      // Pure harmonic glide
      [293.66, 440.0, 587.33].forEach((f) => {
        const o = osc('sine', f * 0.5, t, dur);
        o.frequency.exponentialRampToValueAtTime(f * 2, t + dur - 0.04);
        const og = ctx.createGain();
        og.gain.setValueAtTime(0.0001, t);
        og.gain.exponentialRampToValueAtTime(0.06, t + dur - 0.07);
        og.gain.exponentialRampToValueAtTime(0.0001, t + dur - 0.01);
        o.connect(og);
        out(og, { send: 0.45 });
      });
    },

    /** The flash: radiant electric bloom. */
    hit(level = 1) {
      if (!live()) return;
      bloom(now(), level);
    },

    /** Each blade arriving: silky aerodynamic swoosh + crisp ceramic tap. */
    whooshHit(pan = 0, size = 1) {
      if (!live()) return;
      const t = now();
      const n = noiseSrc(t, 0.52);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 2.4;
      bp.frequency.setValueAtTime(3400, t);
      bp.frequency.exponentialRampToValueAtTime(680, t + 0.36);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.28 * size, t + 0.16);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      n.connect(bp).connect(g);
      const p = out(g, { pan, send: 0.35 });
      if (p.pan) p.pan.linearRampToValueAtTime(0, t + 0.36);
      tap(t + 0.34, size, pan, 260 + pan * 40);
    },

    /** Letters locking in: ascending pentatonic crystalline pings. */
    tick(pan = 0, i = 0) {
      if (!live()) return;
      const t = now();
      const notes = [587.33, 659.25, 880.0, 1174.66];
      const f = notes[i % notes.length];
      const o = osc('sine', f, t, 0.42);
      const o2 = osc('triangle', f * 2, t, 0.25);
      const g = ctx.createGain();
      env(g, t, 0.002, 0.095, 0.26);
      const g2 = ctx.createGain();
      env(g2, t, 0.002, 0.03, 0.16);
      o.connect(g);
      o2.connect(g2);
      out(g, { pan, send: 0.55 });
      out(g2, { pan, send: 0.55 });
    },

    /** Cable + bolt: smooth EV motor harmonic swell ending on a crisp spark chime. */
    surge(dur = 0.9) {
      if (!live()) return;
      const t = now();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.Q.value = 2.2;
      lp.frequency.setValueAtTime(240, t);
      lp.frequency.exponentialRampToValueAtTime(2200, t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.14, t + dur * 0.85);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.22);
      lp.connect(g);
      out(g, { send: 0.42 });

      [146.83, 220.0, 293.66].forEach((f) => {
        const o = osc('triangle', f, t, dur + 0.25);
        o.frequency.exponentialRampToValueAtTime(f * 2, t + dur);
        o.connect(lp);
      });

      // Spark chime at the bolt
      const c = t + dur - 0.04;
      [1174.66, 1760.0].forEach((f, idx) => {
        const o = osc('sine', f, c + idx * 0.03, 0.6);
        const og = ctx.createGain();
        env(og, c + idx * 0.03, 0.003, 0.11, 0.45);
        o.connect(og);
        out(og, { pan: idx ? 0.35 : -0.35, send: 0.65 });
      });
      tap(c, 0.55, 0, 290);
    },

    /** Serene ambient electric pad with gentle pulse while loading finishes. */
    drone() {
      if (!live()) return null;
      const t = now();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 340;
      lp.Q.value = 1.5;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.1, t + 0.9);
      lp.connect(g);
      out(g, { send: 0.55 });
      const base = [146.83, 220.0, 293.66, 369.99];
      const oscs = base.map((f, i) => {
        const o = ctx.createOscillator();
        o.type = i === 0 ? 'triangle' : 'sine';
        o.frequency.value = f;
        o.connect(lp);
        o.start(t);
        return o;
      });
      let level = 0;
      let alive = true;
      let next = t + 0.4;
      const beat = () => {
        if (!alive) return;
        if (live() && ctx.currentTime > next - 0.15) {
          tap(next, 0.22 + level * 0.2, 0, 220 + level * 80);
          next += 0.95 - level * 0.4;
        }
        timer = setTimeout(beat, 60);
      };
      let timer = setTimeout(beat, 60);
      return {
        set(v) {
          level = v;
          const k = ctx.currentTime;
          lp.frequency.setTargetAtTime(340 + v * 950, k, 0.2);
          oscs.forEach((o, i) => o.frequency.setTargetAtTime(base[i] * (1 + v * 0.04), k, 0.3));
        },
        stop(after = 0) {
          alive = false;
          clearTimeout(timer);
          const k = ctx.currentTime + after;
          g.gain.cancelScheduledValues(k);
          g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), k);
          g.gain.exponentialRampToValueAtTime(0.0001, k + 0.4);
          oscs.forEach((o) => o.stop(k + 0.5));
        },
      };
    },

    /** Camera punching through the logo: bright upward sweep into harmonic resolution. */
    exit() {
      if (!live()) return;
      const t = now();
      const n = noiseSrc(t, 0.95);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 1.8;
      bp.frequency.setValueAtTime(480, t);
      bp.frequency.exponentialRampToValueAtTime(7200, t + 0.85);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.32, t + 0.8);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.92);
      n.connect(bp).connect(g);
      out(g, { send: 0.45 });
      bloom(t + 0.88, 1.05);
    },

    close(after = 6) {
      setTimeout(() => ctx.close?.(), after * 1000);
    },
  };
  return fx;
}

function noiseBuffer(ctx, seconds) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

function impulse(ctx, seconds, decay) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}
