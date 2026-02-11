import { pcToNote } from "./music.js";

let audioCtx = null;

function ensureAudio() {
  if (audioCtx) return audioCtx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) throw new Error("Web Audio not supported in this browser.");
  audioCtx = new AC();
  return audioCtx;
}

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function pcToMidi(pc, octave = 4) {
  const p = ((pc % 12) + 12) % 12;
  // MIDI note numbers: C4 = 60
  const c4 = 60;
  return c4 + (octave - 4) * 12 + p;
}

function scheduleChord(ctx, pcs, startTime, durationSec, gain = 0.16) {
  const g = ctx.createGain();
  g.connect(ctx.destination);

  const attack = Math.min(0.02, durationSec * 0.2);
  const release = Math.min(0.08, durationSec * 0.35);
  const peak = gain;

  g.gain.setValueAtTime(0.0001, startTime);
  g.gain.exponentialRampToValueAtTime(peak, startTime + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec - release);

  const oscillators = pcs.map((pc, idx) => {
    const o = ctx.createOscillator();
    o.type = idx === 0 ? "sawtooth" : "triangle";
    const midi = pcToMidi(pc, idx === 0 ? 3 : 4);
    o.frequency.setValueAtTime(midiToFreq(midi), startTime);
    o.connect(g);
    o.start(startTime);
    o.stop(startTime + durationSec);
    return o;
  });

  return oscillators;
}

export function playChordProgression(chords, { bpm = 92, beatsPerChord = 4 } = {}) {
  const ctx = ensureAudio();
  if (ctx.state === "suspended") ctx.resume();

  const beatSec = 60 / bpm;
  const chordSec = beatSec * beatsPerChord;
  const t0 = ctx.currentTime + 0.02;

  chords.forEach((ch, i) => {
    scheduleChord(ctx, ch.pcs, t0 + i * chordSec, chordSec * 0.95);
  });
}

export function debugNoteName(pc) {
  return pcToNote(pc);
}

