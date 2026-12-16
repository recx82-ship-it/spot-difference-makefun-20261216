/* audio.js — tiny WebAudio chimes, synthesized live; no sound files needed. */
'use strict';
const Chime = (() => {
  let ctx = null;
  function ensure() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, at, dur, type, vol) {
    const ac = ensure(); if (!ac) return;
    const osc = ac.createOscillator(), gain = ac.createGain();
    osc.type = type || 'sine'; osc.frequency.value = freq;
    const t = ac.currentTime + at;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol || 0.16, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  return {
    found(streak) { const base = 660 + Math.min(streak, 6) * 55; tone(base, 0, 0.22); tone(base * 1.335, 0.07, 0.26); tone(base * 2, 0.14, 0.3, 'sine', 0.1); },
    wrong() { tone(185, 0, 0.2, 'triangle', 0.14); tone(147, 0.08, 0.26, 'triangle', 0.12); },
    hint() { tone(1180, 0, 0.16, 'sine', 0.1); tone(1560, 0.09, 0.2, 'sine', 0.09); },
    win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.42, 'sine', 0.15)); },
    lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.13)); },
    tick() { tone(980, 0, 0.06, 'square', 0.045); }
  };
})();
