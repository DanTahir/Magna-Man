// Everything heard in the game is synthesised here: no samples, no downloads.
// Three buses feed one limiter. A generated impulse gives the streets their size.
// The score sits in front. The wind only says how fast he is going.
const SCORE = 0.78,
  GALE = 0.1
const midi = (n) => 440 * 2 ** ((n - 69) / 12)

export function soundtrack(settings) {
  let ctx, limiter, sfx, music, air, space, echo, noise, brown
  let wind, windTone, hum, rain, rainTone, drone
  let active = true,
    beat = 0,
    nextBeat = 0,
    energy = 0,
    heat = 0,
    dark = 0,
    step = 0,
    ducked = 0,
    playing = false

  // The first context waits for the sound device, up to a second if it was asleep.
  // So it is built during loading, and pressing Start only wakes it.
  let awake = false
  function init(wake = true) {
    awake ||= wake
    if (ctx) return void (wake && ctx.resume())
    ctx = new AudioContext({ latencyHint: 'interactive' })
    limiter = ctx.createDynamicsCompressor()
    Object.entries({ threshold: -13, knee: 9, ratio: 7, attack: 0.004, release: 0.17 }).forEach(
      ([k, v]) => (limiter[k].value = v)
    )
    const master = ctx.createGain()
    limiter.connect(master).connect(ctx.destination)
    limiter.master = master
    const bus = (to = limiter) => {
      const g = ctx.createGain()
      g.connect(to)
      return g
    }
    sfx = bus()
    music = bus()
    air = bus()
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    brown = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
    const n = noise.getChannelData(0),
      b = brown.getChannelData(0)
    for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1
    for (let i = 0, last = 0; i < b.length; i++)
      b[i] = (last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02) * 3.4
    // Two seconds of decaying noise, darker towards the tail: a wet canyon.
    const tail = ctx.createBuffer(2, ctx.sampleRate * 2, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = tail.getChannelData(c)
      for (let i = 0, low = 0; i < d.length; i++) {
        const t = i / d.length
        low += (Math.random() * 2 - 1 - low) * (0.75 - 0.6 * t)
        d[i] = low * (1 - t) ** 3.2 * (i < 900 ? i / 900 : 1)
      }
    }
    space = ctx.createConvolver()
    space.buffer = tail
    const wet = bus()
    wet.gain.value = 0.42
    space.connect(wet)
    echo = ctx.createDelay(1)
    echo.delayTime.value = (60 / 106) * 0.75
    const again = ctx.createGain()
    again.gain.value = 0.36
    echo.connect(again).connect(echo)
    echo.connect(music)

    const loop = (buffer, type, frequency, q = 0.7) => {
      const s = ctx.createBufferSource(),
        f = ctx.createBiquadFilter(),
        g = ctx.createGain()
      s.buffer = buffer
      s.loop = true
      f.type = type
      f.frequency.value = frequency
      f.Q.value = q
      g.gain.value = 0
      s.connect(f).connect(g).connect(air)
      s.start(0, Math.random())
      return [g.gain, f.frequency]
    }
    ;[wind, windTone] = loop(noise, 'bandpass', 480, 0.55)
    ;[hum] = loop(brown, 'lowpass', 210)
    ;[rain, rainTone] = loop(noise, 'highpass', 2600)
    ;[drone] = loop(brown, 'bandpass', 74, 5)
    levels()
    if (wake) ctx.resume()
    else ctx.suspend()
    // A tab nobody is looking at stays silent and costs nothing.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) ctx.suspend()
      else if (awake) ctx.resume()
    })
  }
  function levels() {
    if (!ctx) return
    const t = ctx.currentTime
    limiter.master.gain.setTargetAtTime(active ? 0.85 : 0, t, 0.03)
    sfx.gain.setTargetAtTime(settings.effects, t, 0.03)
    air.gain.setTargetAtTime(settings.effects * 0.8, t, 0.03)
    music.gain.setTargetAtTime(settings.music * SCORE, t, 0.03)
  }

  function out(gain, pan, wet) {
    const g = ctx.createGain()
    g.gain.value = gain
    if (pan) {
      const p = ctx.createStereoPanner()
      p.pan.value = pan
      g.connect(p).connect(sfx)
      if (wet) p.connect(space)
    } else {
      g.connect(sfx)
      if (wet) g.connect(space)
    }
    return g
  }
  function tone(
    to,
    {
      type = 'sine',
      from,
      to: end = from,
      time,
      gain = 0.3,
      attack = 0.002,
      delay = 0,
      bend = time,
      ring = 0,
    }
  ) {
    const o = ctx.createOscillator(),
      g = ctx.createGain(),
      t = ctx.currentTime + delay
    o.type = type
    o.frequency.setValueAtTime(from, t)
    o.frequency.exponentialRampToValueAtTime(Math.max(12, end), t + bend)
    if (ring) {
      // A detuned modulator turns a plain tone into struck metal.
      const m = ctx.createOscillator(),
        depth = ctx.createGain()
      m.frequency.value = from * 1.414
      depth.gain.setValueAtTime(from * ring, t)
      depth.gain.exponentialRampToValueAtTime(1, t + time)
      m.connect(depth).connect(o.frequency)
      m.start(t)
      m.stop(t + time)
    }
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(gain, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + time)
    o.connect(g).connect(to)
    o.start(t)
    o.stop(t + time + 0.02)
  }
  function hiss(
    to,
    {
      type = 'bandpass',
      from,
      to: end = from,
      time,
      gain = 0.3,
      q = 1,
      attack = 0.003,
      delay = 0,
      buffer = noise,
    }
  ) {
    const s = ctx.createBufferSource(),
      f = ctx.createBiquadFilter(),
      g = ctx.createGain(),
      t = ctx.currentTime + delay
    s.buffer = buffer
    s.loop = true
    f.type = type
    f.Q.value = q
    f.frequency.setValueAtTime(from, t)
    f.frequency.exponentialRampToValueAtTime(end, t + time)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(gain, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + time)
    s.connect(f).connect(g).connect(to)
    s.start(t, Math.random() * 1.5)
    s.stop(t + time + 0.02)
  }
  const streak = [0, 3, 5, 8, 10, 12, 15, 17]
  const vary = (n = 0.08) => 1 + (Math.random() - 0.5) * 2 * n
  const recipes = {
    catch(o) {
      hiss(o, { from: 900, to: 6200, time: 0.13, gain: 0.34, q: 2.4 })
      tone(o, { type: 'triangle', from: 1900 * vary(), to: 3100, time: 0.24, gain: 0.07, ring: 0.7 })
      tone(o, { from: 190, to: 62, time: 0.13, gain: 0.34 })
    },
    leap(o) {
      hiss(o, { from: 320, to: 1500, time: 0.24, gain: 0.2, q: 0.8, attack: 0.03 })
      tone(o, { from: 150, to: 320, time: 0.12, gain: 0.14 })
    },
    perfect(o) {
      hiss(o, { from: 400, to: 3400, time: 0.42, gain: 0.26, q: 0.9, attack: 0.05 })
      for (const [i, n] of [74, 81, 86].entries())
        tone(o, { type: 'triangle', from: midi(n), time: 0.5, gain: 0.09, delay: i * 0.05 })
    },
    dash(o) {
      hiss(o, { type: 'lowpass', from: 5200, to: 240, time: 0.28, gain: 0.5 })
      tone(o, { from: 210, to: 44, time: 0.2, gain: 0.46 })
    },
    dive: (o) => hiss(o, { from: 1800, to: 500, time: 0.4, gain: 0.24, q: 1.4, attack: 0.06 }),
    slam(o) {
      tone(o, { from: 128, to: 26, time: 0.75, gain: 0.95 })
      hiss(o, { type: 'lowpass', from: 2600, to: 90, time: 0.6, gain: 0.75 })
      hiss(o, { from: 4200, to: 1500, time: 0.35, gain: 0.16, delay: 0.05 })
    },
    fire(o) {
      const v = vary(0.12)
      tone(o, { type: 'sawtooth', from: 980 * v, to: 90, time: 0.075, gain: 0.16 })
      hiss(o, { type: 'highpass', from: 2400, time: 0.05, gain: 0.17 })
      tone(o, { from: 160, to: 55, time: 0.07, gain: 0.24 })
    },
    blade(o) {
      hiss(o, { from: 5200, to: 900, time: 0.22, gain: 0.32, q: 1.6, attack: 0.02 })
      tone(o, { type: 'triangle', from: 1250 * vary(0.1), to: 860, time: 0.5, gain: 0.08, ring: 1.8 })
    },
    // Every hit of a streak rings one note higher, in the key of the score.
    hit(o, step) {
      hiss(o, { type: 'lowpass', from: 3800, to: 260, time: 0.11, gain: 0.34 })
      tone(o, { from: 210 * vary(), to: 60, time: 0.1, gain: 0.32 })
      if (step)
        tone(o, {
          type: 'triangle',
          from: midi(69 + streak[Math.min(step, streak.length) - 1]),
          time: 0.2,
          gain: 0.075,
          ring: 0.25,
        })
    },
    aim(o) {
      tone(o, { type: 'square', from: 1480, time: 0.045, gain: 0.05 })
      tone(o, { type: 'square', from: 1980, time: 0.06, gain: 0.05, delay: 0.07 })
    },
    ping: (o) =>
      tone(o, { type: 'triangle', from: 2700 * vary(0.2), to: 2100, time: 0.2, gain: 0.1, ring: 1.2 }),
    parry(o) {
      tone(o, { type: 'triangle', from: 1760, to: 1700, time: 0.75, gain: 0.2, ring: 2.3 })
      hiss(o, { type: 'highpass', from: 5000, time: 0.08, gain: 0.3 })
    },
    down(o) {
      hiss(o, { type: 'lowpass', from: 2400, to: 120, time: 0.3, gain: 0.42 })
      tone(o, { from: 170, to: 34, time: 0.3, gain: 0.5 })
      tone(o, { type: 'square', from: 520, to: 110, time: 0.16, gain: 0.05 })
    },
    hurt(o) {
      tone(o, { type: 'sawtooth', from: 150, to: 38, time: 0.24, gain: 0.34 })
      hiss(o, { from: 1400, to: 300, time: 0.16, gain: 0.34 })
    },
    shot(o) {
      hiss(o, { type: 'lowpass', from: 5200 * vary(0.2), to: 300, time: 0.12, gain: 0.36 })
      tone(o, { from: 220, to: 50, time: 0.08, gain: 0.24 })
    },
    crack(o) {
      hiss(o, { type: 'highpass', from: 1700, time: 0.18, gain: 0.55 })
      tone(o, { from: 340, to: 40, time: 0.2, gain: 0.5 })
    },
    whiz: (o) => hiss(o, { from: 5200, to: 900, time: 0.17, gain: 0.26, q: 5, attack: 0.04 }),
    charge: (o) => tone(o, { type: 'sawtooth', from: 170, to: 1250, time: 0.62, gain: 0.085, attack: 0.1 }),
    sense(o) {
      for (const n of [62, 69, 74])
        tone(o, { from: midi(n), to: midi(n) * 0.985, time: 1, gain: 0.12, attack: 0.02 })
      hiss(o, { from: 6000, to: 300, time: 0.7, gain: 0.16, q: 0.6 })
    },
    missile: (o) => hiss(o, { from: 500, to: 2600, time: 0.9, gain: 0.42, q: 0.7, attack: 0.05 }),
    beam(o) {
      tone(o, { type: 'sawtooth', from: 92, to: 88, time: 2, gain: 0.3, attack: 0.05 })
      tone(o, { type: 'sawtooth', from: 187, to: 178, time: 2, gain: 0.15, attack: 0.05 })
      hiss(o, { from: 2400, to: 1800, time: 2, gain: 0.2 })
    },
    boom(o) {
      tone(o, { from: 105, to: 20, time: 1.2, gain: 0.95 })
      hiss(o, { type: 'lowpass', from: 3600, to: 70, time: 1.3, gain: 0.85, buffer: brown })
      hiss(o, { type: 'lowpass', from: 6000, to: 200, time: 0.35, gain: 0.5 })
    },
    // A drone's battery and rotors going up: short, sharp, then bits of it landing.
    burst(o) {
      const v = vary(0.12)
      hiss(o, { type: 'highpass', from: 1800, time: 0.07, gain: 0.5 })
      tone(o, { from: 190 * v, to: 26, time: 0.6, gain: 0.85 })
      hiss(o, { type: 'lowpass', from: 4800, to: 110, time: 0.8, gain: 0.8, buffer: brown })
      hiss(o, { type: 'lowpass', from: 5200 * v, to: 260, time: 0.3, gain: 0.5 })
      for (let i = 0; i < 4; i++)
        tone(o, {
          type: 'triangle',
          from: 900 + Math.random() * 1700,
          time: 0.12,
          gain: 0.035,
          ring: 2,
          delay: 0.34 + i * 0.13 * (0.6 + Math.random()),
        })
    },
    // A gunship hitting the ground: two hits close together, then a long rolling tail.
    wreck(o) {
      hiss(o, { type: 'highpass', from: 1300, time: 0.16, gain: 0.7 })
      for (const delay of [0, 0.17]) {
        tone(o, { from: 120, to: 15, time: 2.4, gain: 1, delay })
        hiss(o, { type: 'lowpass', from: 5200, to: 130, time: 0.9, gain: 0.7, delay })
      }
      tone(o, { type: 'triangle', from: 58, to: 21, time: 3.4, gain: 0.6, delay: 0.1, attack: 0.03 })
      hiss(o, { type: 'lowpass', from: 2100, to: 42, time: 4.6, gain: 1.5, buffer: brown, attack: 0.05 })
      hiss(o, { from: 2600, to: 480, time: 2.6, gain: 0.16, delay: 0.5, attack: 0.3, q: 0.6 })
    },
    thud(o) {
      tone(o, { from: 104 * vary(), to: 36, time: 0.16, gain: 0.5 })
      hiss(o, { type: 'lowpass', from: 900, to: 140, time: 0.15, gain: 0.34 })
    },
    clatter(o) {
      for (const delay of [0, 0.055 + Math.random() * 0.04])
        tone(o, {
          type: 'triangle',
          from: 760 * vary(0.3),
          to: 520,
          time: 0.11,
          gain: 0.07,
          ring: 2.4,
          delay,
        })
      hiss(o, { from: 2600 * vary(0.2), to: 1200, time: 0.07, gain: 0.13 })
    },
    // The iron shield: grains rushing together, a dull ring, and everything letting go.
    raise(o) {
      hiss(o, { from: 1500, to: 5200, time: 0.2, gain: 0.3, q: 1.6, attack: 0.05 })
      tone(o, { type: 'triangle', from: 210, to: 330, time: 0.24, gain: 0.12, ring: 1.1, attack: 0.02 })
    },
    block(o) {
      const v = vary(0.12)
      tone(o, { type: 'triangle', from: 430 * v, to: 395 * v, time: 0.34, gain: 0.24, ring: 1.9 })
      hiss(o, { type: 'lowpass', from: 3400, to: 420, time: 0.11, gain: 0.36 })
      tone(o, { from: 150, to: 58, time: 0.11, gain: 0.3 })
    },
    shatter(o) {
      hiss(o, { type: 'highpass', from: 2200, to: 5200, time: 0.55, gain: 0.34 })
      hiss(o, { type: 'lowpass', from: 2600, to: 140, time: 0.4, gain: 0.5 })
      for (let i = 0; i < 6; i++)
        tone(o, {
          type: 'triangle',
          from: 700 + Math.random() * 1900,
          time: 0.18,
          gain: 0.05,
          ring: 2.1,
          delay: i * 0.045,
        })
    },
    // An eye gathers its charge for a second and a third, then lets it go.
    volt(o) {
      tone(o, { type: 'sawtooth', from: 74, to: 560, time: 1.35, gain: 0.11, attack: 0.25 })
      tone(o, { type: 'square', from: 148, to: 1130, time: 1.35, gain: 0.03, attack: 0.5 })
      for (let i = 0; i < 9; i++)
        hiss(o, { type: 'highpass', from: 3600, time: 0.035, gain: 0.07 + i * 0.016, delay: 0.1 + i * 0.13 })
    },
    arc(o) {
      hiss(o, { type: 'highpass', from: 1400, time: 0.09, gain: 0.7 })
      hiss(o, { from: 6400, to: 700, time: 0.4, gain: 0.5, q: 0.8 })
      tone(o, { type: 'sawtooth', from: 980 * vary(), to: 44, time: 0.22, gain: 0.3 })
      hiss(o, { type: 'lowpass', from: 1700, to: 60, time: 1.1, gain: 0.7, buffer: brown, delay: 0.04 })
    },
    // SOLDIER: a step on the road, a step on a roof, a landing, its jets and its aim.
    tread(o) {
      tone(o, { from: 74 * vary(), to: 25, time: 0.34, gain: 0.8 })
      hiss(o, { type: 'lowpass', from: 900, to: 80, time: 0.26, gain: 0.5 })
      tone(o, {
        type: 'triangle',
        from: 188 * vary(),
        to: 150,
        time: 0.2,
        gain: 0.05,
        ring: 1.6,
        delay: 0.05,
      })
    },
    crunch(o) {
      tone(o, { from: 92, to: 30, time: 0.3, gain: 0.7 })
      for (let i = 0; i < 5; i++)
        hiss(o, { from: 900 + Math.random() * 2400, to: 500, time: 0.08, gain: 0.32, q: 3, delay: i * 0.035 })
      tone(o, { type: 'triangle', from: 340, to: 210, time: 0.35, gain: 0.12, ring: 2.3 })
    },
    stomp(o) {
      tone(o, { from: 96, to: 18, time: 1.1, gain: 1 })
      hiss(o, { type: 'lowpass', from: 2600, to: 60, time: 1, gain: 1, buffer: brown })
      hiss(o, { type: 'lowpass', from: 4200, to: 300, time: 0.2, gain: 0.5 })
    },
    thrust(o) {
      hiss(o, { from: 380, to: 1500, time: 1, gain: 0.5, q: 0.6, attack: 0.04 })
      hiss(o, { type: 'lowpass', from: 1400, to: 200, time: 0.8, gain: 0.5, buffer: brown })
    },
    lock: (o) =>
      [0, 0.16, 0.32, 0.48, 0.6, 0.7, 0.8].forEach((d) =>
        tone(o, { type: 'square', from: 1244, time: 0.06, gain: 0.07, delay: d })
      ),
    // Dust turned aside by a ceramic edge.
    glance(o) {
      const v = vary(0.1)
      tone(o, { type: 'triangle', from: 3150 * v, to: 2980 * v, time: 0.42, gain: 0.13, ring: 1.45 })
      hiss(o, { type: 'highpass', from: 5600, time: 0.05, gain: 0.22 })
    },
    thunder(o) {
      hiss(o, {
        type: 'lowpass',
        from: 420,
        to: 45,
        time: 3.6,
        gain: 1.4,
        buffer: brown,
        attack: 0.09,
        delay: 0.35,
      })
      hiss(o, { type: 'lowpass', from: 2400, to: 160, time: 0.5, gain: 0.3, delay: 0.3 })
    },
    splash(o) {
      hiss(o, { type: 'lowpass', from: 3000, to: 420, time: 0.5, gain: 0.44, attack: 0.02 })
      hiss(o, { from: 5200, to: 2400, time: 0.7, gain: 0.12, delay: 0.08 })
    },
    land(o) {
      tone(o, { from: 118, to: 34, time: 0.2, gain: 0.62 })
      hiss(o, { type: 'lowpass', from: 1500, to: 160, time: 0.18, gain: 0.34 })
    },
    step(o) {
      hiss(o, { type: 'lowpass', from: 1100 * vary(0.25), to: 260, time: 0.06, gain: 0.17 })
      tone(o, { from: 105 * vary(0.15), to: 58, time: 0.05, gain: 0.13 })
    },
    // Two reeds a third apart, the way car horns are tuned.
    horn(o) {
      const long = 0.16 + Math.random() * 0.34,
        v = vary(0.09)
      for (const hz of [392, 494])
        for (const type of ['square', 'sawtooth'])
          tone(o, { type, from: hz * v, to: hz * v * 0.985, time: long, gain: 0.05, attack: 0.012 })
      if (Math.random() < 0.5)
        tone(o, { type: 'square', from: 440 * v, time: 0.3, gain: 0.06, attack: 0.012, delay: long + 0.09 })
    },
    gate: (o) =>
      [79, 86].forEach((n, i) =>
        tone(o, { type: 'triangle', from: midi(n), time: 0.38, gain: 0.16, delay: i * 0.07 })
      ),
    core(o) {
      for (const [i, n] of [74, 78, 81, 86, 90].entries())
        tone(o, { type: 'triangle', from: midi(n), time: 0.7, gain: 0.11, delay: i * 0.055 })
      hiss(o, { type: 'highpass', from: 5000, time: 0.4, gain: 0.05, attack: 0.1 })
    },
    chapter(o) {
      for (const n of [38, 50, 57, 62, 65])
        tone(o, { type: 'sawtooth', from: midi(n), time: 2.4, gain: 0.055, attack: 0.03 })
      tone(o, { from: 74, to: 32, time: 1.3, gain: 0.7 })
      hiss(o, { from: 300, to: 5200, time: 1.1, gain: 0.12, attack: 0.5, q: 0.6 })
    },
    alarm: (o) =>
      [0, 0.42, 0.84].forEach((d) =>
        tone(o, { type: 'square', from: 466, to: 440, time: 0.3, gain: 0.1, delay: d })
      ),
    radio(o) {
      hiss(o, { from: 2300, time: 0.07, gain: 0.12, q: 3 })
      tone(o, { type: 'square', from: 1180, time: 0.05, gain: 0.03, delay: 0.05 })
    },
    arrival: (o) => tone(o, { from: 988, time: 0.55, gain: 0.2 }),
    click: (o) => tone(o, { type: 'triangle', from: 560, to: 820, time: 0.08, gain: 0.2 }),
    deny: (o) => tone(o, { type: 'square', from: 190, to: 130, time: 0.11, gain: 0.05 }),
  }
  const roomy = new Set([
    'slam',
    'boom',
    'burst',
    'wreck',
    'glance',
    'crack',
    'shot',
    'parry',
    'down',
    'perfect',
    'blade',
    'thunder',
    'chapter',
    'alarm',
    'core',
    'fire',
    'missile',
    'block',
    'shatter',
    'arc',
    'tread',
    'crunch',
    'stomp',
  ])
  function sound(key, gain = 1, pan = 0, step = 0) {
    if (!ctx || !active || gain < 0.02 || !recipes[key]) return
    recipes[key](out(Math.min(1.3, gain), pan, roomy.has(key)), step)
  }

  // Score: a slow D minor cycle. Pads always sound. Bass, drums and lead come
  // in with speed and danger, and the boss doubles the kick.
  const chords = [
    [38, [57, 60, 65, 69]],
    [34, [58, 62, 65, 69]],
    [31, [58, 62, 67, 70]],
    [33, [57, 61, 64, 67]],
    [38, [57, 62, 65, 72]],
    [41, [57, 60, 65, 69]],
    [36, [55, 60, 64, 67]],
    [33, [57, 61, 64, 70]],
  ]
  const tune = [
    77, 0, 0, 76, 0, 74, 0, 0, 72, 0, 74, 0, 0, 0, 69, 0, 0, 0, 70, 0, 0, 72, 0, 74, 0, 0, 0, 76, 0, 73, 0, 0,
  ]
  function voice(
    n,
    t,
    { type = 'sawtooth', time, gain, cut, end = cut, attack = 0.004, detune = 0, q = 1, wet = 0 }
  ) {
    const o = ctx.createOscillator(),
      f = ctx.createBiquadFilter(),
      g = ctx.createGain()
    o.type = type
    o.frequency.value = midi(n)
    o.detune.value = detune
    f.type = 'lowpass'
    f.Q.value = q
    f.frequency.setValueAtTime(cut, t)
    f.frequency.exponentialRampToValueAtTime(end, t + time)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(gain, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + time)
    o.connect(f).connect(g).connect(music)
    if (wet) g.connect(wet === 2 ? echo : space)
    o.start(t)
    o.stop(t + time + 0.05)
  }
  function drum(kind, t, gain) {
    const g = ctx.createGain()
    g.connect(music)
    if (kind === 'kick') {
      const o = ctx.createOscillator()
      o.frequency.setValueAtTime(155, t)
      o.frequency.exponentialRampToValueAtTime(43, t + 0.11)
      g.gain.setValueAtTime(gain, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3)
      o.connect(g)
      o.start(t)
      o.stop(t + 0.32)
      return
    }
    const s = ctx.createBufferSource(),
      f = ctx.createBiquadFilter()
    s.buffer = noise
    f.type = kind === 'hat' ? 'highpass' : 'bandpass'
    f.frequency.value = kind === 'hat' ? 8200 : 1900
    f.Q.value = 0.6
    const length = kind === 'hat' ? 0.045 : 0.2
    g.gain.setValueAtTime(gain, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + length)
    s.connect(f).connect(g)
    if (kind === 'snare') g.connect(space)
    s.start(t, Math.random())
    s.stop(t + length + 0.02)
  }
  function schedule() {
    const tick = 60 / 106 / 4
    // Coming back from a hidden tab, rejoin the beat instead of catching up.
    if (nextBeat < ctx.currentTime - 0.3) nextBeat = ctx.currentTime + 0.05
    while (nextBeat < ctx.currentTime + 0.16) {
      const t = nextBeat,
        s = beat % 16,
        bar = Math.floor(beat / 16)
      const [root, notes] = chords[Math.floor(bar / 2) % chords.length]
      const open = 420 + energy * 1500 + heat * 700 - dark * 90
      if (s === 0 && bar % 2 === 0)
        for (const n of notes)
          for (const d of [-9, 8])
            voice(n - 12 * (n > 66), t, {
              time: tick * 33,
              gain: 0.021,
              cut: open * 0.6,
              end: open,
              attack: tick * 6,
              detune: d,
              wet: 1,
            })
      if (energy > 0.16 && (s % 2 === 0 || (heat > 0.5 && s % 4 === 3)))
        voice(root + (s === 6 || s === 14 ? 12 : 0), t, {
          time: tick * 1.7,
          gain: 0.13 + 0.05 * heat,
          cut: 260 + 1300 * energy + 500 * heat,
          end: 110,
          q: 5,
        })
      if (energy > 0.32 || (!heat && s % 4 === 2)) {
        const n = notes[(beat * 3 + bar) % notes.length] + (s % 8 > 3 ? 12 : 0)
        voice(n, t, {
          type: 'square',
          time: tick * 1.3,
          gain: 0.014 + 0.018 * energy,
          cut: 900 + 2600 * energy,
          end: 500,
          wet: 2,
        })
      }
      if (energy > 0.45 || heat > 0.3) {
        const four = heat > 0.5
        if (four ? s % 4 === 0 || (heat > 0.9 && s % 4 === 3) : s === 0 || s === 7 || s === 10)
          drum('kick', t, 0.5)
        if (s === 4 || s === 12) drum('snare', t, 0.21 + 0.06 * heat)
        if (s % 2 === 0 || heat > 0.5) drum('hat', t, (s % 4 === 2 ? 0.085 : 0.04) * (0.6 + energy * 0.5))
      }
      const n = tune[beat % 32]
      if (n && (heat > 0.5 || energy > 0.75) && Math.floor(bar / 4) % 2)
        voice(n, t, { time: tick * 3.6, gain: 0.034, cut: 2300, end: 800, detune: 6, wet: 2 })
      beat++
      nextBeat += tick
    }
  }
  function mix({ speed, height, combat, night, storm, slow, hit, inside, run }) {
    if (!ctx) return
    const t = ctx.currentTime
    playing = true
    energy += (Math.max(0.12, Math.min(1, speed / 36), combat * 0.85) - energy) * 0.012
    heat += (combat - heat) * 0.03
    dark = night
    wind.setTargetAtTime(Math.min(GALE, speed ** 2 * 0.000058), t, 0.09)
    windTone.setTargetAtTime(300 + speed * 24, t, 0.12)
    hum.setTargetAtTime(0.34 * Math.exp(-Math.max(0, height) / 80) + 0.07, t, 0.4)
    rain.setTargetAtTime((inside ? 0.008 : 0.024) + 0.05 * storm, t, 0.3)
    rainTone.setTargetAtTime(inside ? 900 : 2600, t, 0.3)
    drone.setTargetAtTime(0.09 + 0.16 * night, t, 1)
    // Slow motion pulls the score underwater, and a heavy hit punches a hole in it.
    if (hit) ducked = Math.min(ducked, 0.4)
    ducked += ((slow ? 0.28 : 1) - ducked) * 0.16
    music.gain.setTargetAtTime(settings.music * SCORE * ducked, t, 0.05)
    if (run > 3) {
      step += run * 0.0167
      if (step > 2.7) {
        step = 0
        sound('step', 0.7)
      }
    } else step = 2
    if (active) schedule()
  }
  return {
    init,
    sound,
    mix,
    levels,
    // Menus keep the score idling under the title.
    idle() {
      if (!ctx) return
      const t = ctx.currentTime
      for (const p of [wind, rain, hum]) p.setTargetAtTime(p === hum ? 0.12 : 0, t, 0.2)
      energy += (0.1 - energy) * 0.02
      heat += (0 - heat) * 0.05
      if (active && playing) schedule()
    },
    // Pausing mutes loops without losing the beat.
    hush() {
      if (!ctx) return
      for (const p of [wind, rain, drone]) p.setTargetAtTime(0, ctx.currentTime, 0.1)
    },
    toggle() {
      active = !active
      init()
      levels()
      sound('click')
      return active
    },
    get context() {
      return ctx
    },
  }
}
