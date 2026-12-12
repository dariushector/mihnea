/**
 * Web Audio API synthesizer for authentic GTA-style SFX & loading music.
 * Zero external audio assets needed — works instantly offline/online.
 */
window.GTAAudio = (function () {
  let ctx = null;
  let muted = false;
  let loadingTimer = null;
  let sirenNodes = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function setMuted(next) {
    muted = !!next;
    if (muted) {
      stopLoadingMusic();
      stopSiren();
    }
    return muted;
  }

  function isMuted() {
    return muted;
  }

  function playTone(freq, duration, type = "sine", gainVal = 0.08, slideTo = null) {
    if (muted) return;
    const ac = ensureContext();
    if (!ac) return;

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNoiseBurst(duration, gainVal = 0.14, filterFreq = 1200, filterType = "bandpass") {
    if (muted) return;
    const ac = ensureContext();
    if (!ac) return;

    const bufferSize = Math.floor(ac.sampleRate * duration);
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ac.createBufferSource();
    noise.buffer = buffer;

    const filter = ac.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = filterFreq;

    const gain = ac.createGain();
    const now = ac.currentTime;
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    noise.start(now);
    noise.stop(now + duration + 0.01);
  }

  // Crisp Rockstar UI click
  function playUiTick() {
    playTone(680, 0.05, "triangle", 0.055, 420);
  }

  // Launch confirmation chord
  function playUiConfirm() {
    playTone(220, 0.18, "triangle", 0.07);
    setTimeout(() => playTone(330, 0.24, "triangle", 0.07), 55);
    setTimeout(() => playTone(440, 0.32, "sine", 0.06), 110);
  }

  // Punchy gunshot + bass kick
  function playGunshot(weaponName = "") {
    if (muted) return;
    if (weaponName.includes("SARMA")) {
      // Hilarious cartoon thoomp tube launch
      playTone(210, 0.28, "sine", 0.18, 52);
      playNoiseBurst(0.18, 0.16, 650, "lowpass");
      return;
    }
    if (weaponName.includes("SHAORMA")) {
      // Bite / heal chime
      playTone(440, 0.12, "sine", 0.09, 660);
      setTimeout(() => playTone(660, 0.18, "sine", 0.09, 880), 90);
      return;
    }
    if (weaponName.includes("NOKIA")) {
      // Classic metallic clank + tiny Nokia-ish beep
      playTone(1318, 0.08, "square", 0.05);
      setTimeout(() => playTone(1174, 0.08, "square", 0.05), 85);
      setTimeout(() => playTone(740, 0.12, "square", 0.05), 170);
      return;
    }
    playNoiseBurst(0.15, 0.22, 1300, "lowpass");
    playTone(160, 0.12, "sawtooth", 0.14, 38);
  }

  // Mechanical reload click-clack
  function playReload() {
    playTone(320, 0.06, "square", 0.04, 180);
    setTimeout(() => playTone(520, 0.06, "triangle", 0.05, 760), 140);
    setTimeout(() => playTone(420, 0.08, "square", 0.045, 290), 290);
  }

  // Aggressive dual-tone car horn
  function playHorn() {
    if (muted) return;
    const ac = ensureContext();
    if (!ac) return;
    [392, 493.88].forEach((freq) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const filter = ac.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1400;

      osc.type = "sawtooth";
      osc.frequency.value = freq;

      const now = ac.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.02);
      gain.gain.setValueAtTime(0.06, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.28);
    });
  }

  // Tire screech / hop
  function playScreech() {
    playNoiseBurst(0.24, 0.08, 2600, "bandpass");
    playTone(980, 0.2, "sine", 0.04, 620);
  }

  // Weapon wheel slow-mo whoosh
  function playWheelOpen() {
    playTone(260, 0.22, "sine", 0.07, 110);
  }

  // Subtle radio station tune jingle
  function playRadioSwitch(isManele = false) {
    playNoiseBurst(0.11, 0.08, 2200, "bandpass");
    if (isManele) {
      // Quick oriental/balkan scale flourish (Hi-Hijaz flavor)
      const notes = [330, 349.23, 415.3, 440, 415.3, 349.23, 330];
      notes.forEach((n, idx) => {
        setTimeout(() => playTone(n, 0.13, "sawtooth", 0.045), 90 + idx * 85);
      });
    } else {
      setTimeout(() => playTone(392, 0.14, "triangle", 0.05), 100);
      setTimeout(() => playTone(523.25, 0.18, "triangle", 0.05), 200);
    }
  }

  // Distant police siren pulse (subtle so it layers under gameplay)
  function startSiren() {
    if (muted || sirenNodes) return;
    const ac = ensureContext();
    if (!ac) return;

    const osc = ac.createOscillator();
    const lfo = ac.createOscillator();
    const lfoGain = ac.createGain();
    const master = ac.createGain();

    osc.type = "sine";
    osc.frequency.value = 680;

    lfo.type = "sine";
    lfo.frequency.value = 1.15;
    lfoGain.gain.value = 180;

    master.gain.value = 0.022;

    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    osc.connect(master);
    master.connect(ac.destination);

    osc.start();
    lfo.start();
    sirenNodes = { osc, lfo, master };
  }

  function stopSiren() {
    if (!sirenNodes) return;
    try {
      sirenNodes.osc.stop();
      sirenNodes.lfo.stop();
    } catch (_) {}
    sirenNodes = null;
  }

  // Warm Miami sunset synthwave loading screen loop
  function startLoadingMusic() {
    if (muted || loadingTimer) return;
    const ac = ensureContext();
    if (!ac) return;

    const chords = [
      [146.83, 220.0, 261.63, 329.63], // Dm7
      [116.54, 174.61, 220.0, 293.66], // Bbmaj7
      [130.81, 196.0, 246.94, 329.63], // Cmaj7
      [110.0, 164.81, 196.0, 261.63],  // Am7
    ];
    let step = 0;

    const triggerBar = () => {
      if (muted || !ctx) return;
      const chord = chords[step % chords.length];
      step++;
      const now = ctx.currentTime;

      // Warm low-passed synth pad
      chord.forEach((freq) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(620, now);
        filter.frequency.linearRampToValueAtTime(980, now + 1.4);
        filter.frequency.linearRampToValueAtTime(520, now + 2.7);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.022, now + 0.45);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.75);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.8);
      });

      // Soft pulsing sub bass
      const bassRoot = chord[0] / 2;
      for (let beat = 0; beat < 4; beat++) {
        const t = now + beat * 0.65;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(bassRoot, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.065, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.52);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.56);
      }
    };

    triggerBar();
    loadingTimer = setInterval(triggerBar, 2600);
  }

  function stopLoadingMusic() {
    if (loadingTimer) {
      clearInterval(loadingTimer);
      loadingTimer = null;
    }
  }

  // Iconic deep GTA WASTED / BUSTED bass drop & metallic sting
  function playBustedSting() {
    stopSiren();
    stopLoadingMusic();
    if (muted) return;
    const ac = ensureContext();
    if (!ac) return;

    const now = ac.currentTime;
    // Deep sub impact
    const sub = ac.createOscillator();
    const subGain = ac.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(120, now);
    sub.frequency.exponentialRampToValueAtTime(32, now + 1.35);
    subGain.gain.setValueAtTime(0.32, now);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);
    sub.connect(subGain);
    subGain.connect(ac.destination);
    sub.start(now);
    sub.stop(now + 1.6);

    // Metallic dramatic shimmer
    [220, 277.18, 329.63].forEach((f) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.88, now + 1.6);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 1.75);
    });
  }

  return {
    ensureContext,
    setMuted,
    isMuted,
    playUiTick,
    playUiConfirm,
    playGunshot,
    playReload,
    playHorn,
    playScreech,
    playWheelOpen,
    playRadioSwitch,
    startSiren,
    stopSiren,
    startLoadingMusic,
    stopLoadingMusic,
    playBustedSting,
  };
})();
