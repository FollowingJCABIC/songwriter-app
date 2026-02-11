export const NOTE_NAMES_SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const NOTE_NAMES_FLAT = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

const NOTE_TO_PC = Object.fromEntries(NOTE_NAMES_SHARP.map((n, i) => [n, i]));
const FLAT_EQUIV = {
  Db: "C#",
  Eb: "D#",
  Gb: "F#",
  Ab: "G#",
  Bb: "A#",
};

export const SCALE_DEFS = {
  major: { id: "major", label: "Major (Ionian)", intervals: [0, 2, 4, 5, 7, 9, 11] },
  minor: { id: "minor", label: "Natural minor (Aeolian)", intervals: [0, 2, 3, 5, 7, 8, 10] },
  dorian: { id: "dorian", label: "Dorian", intervals: [0, 2, 3, 5, 7, 9, 10] },
  mixolydian: { id: "mixolydian", label: "Mixolydian", intervals: [0, 2, 4, 5, 7, 9, 10] },
  harmonicMinor: { id: "harmonicMinor", label: "Harmonic minor", intervals: [0, 2, 3, 5, 7, 8, 11] },
};

export function normalizeNoteName(name) {
  const s = String(name || "").trim();
  return FLAT_EQUIV[s] || s;
}

export function noteToPc(name) {
  const n = normalizeNoteName(name);
  if (NOTE_TO_PC[n] === undefined) throw new Error(`Unknown note: ${name}`);
  return NOTE_TO_PC[n];
}

export function defaultPreferFlatsForKey(key) {
  const k = String(key || "").trim();
  if (k.includes("b")) return true;
  // F major is a common flat-key even though it has no "b" in the name.
  if (k === "F") return true;
  return false;
}

export function pcToNote(pc, preferFlats = false) {
  const p = ((pc % 12) + 12) % 12;
  return (preferFlats ? NOTE_NAMES_FLAT : NOTE_NAMES_SHARP)[p];
}

export function buildScale(key, intervals, { preferFlats } = {}) {
  const root = noteToPc(key);
  const useFlats = preferFlats ?? defaultPreferFlatsForKey(key);
  return intervals.map((st) => pcToNote(root + st, useFlats));
}

export function chordQualityFromIntervals(third, fifth) {
  if (third === 4 && fifth === 7) return "maj";
  if (third === 3 && fifth === 7) return "min";
  if (third === 3 && fifth === 6) return "dim";
  if (third === 4 && fifth === 8) return "aug";
  return "unknown";
}

export function chordSuffix(quality) {
  if (quality === "maj") return "";
  if (quality === "min") return "m";
  if (quality === "dim") return "dim";
  if (quality === "aug") return "aug";
  return "";
}

export function qualityLabel(quality) {
  return { maj: "Major", min: "Minor", dim: "Diminished", aug: "Augmented" }[quality] || "Chord";
}

export function romanForDegree(degree, quality) {
  const romans = ["I", "II", "III", "IV", "V", "VI", "VII"];
  const base = romans[((degree - 1) % 7 + 7) % 7] || "I";
  if (quality === "maj") return base;
  if (quality === "min") return base.toLowerCase();
  if (quality === "dim") return `${base.toLowerCase()}°`;
  if (quality === "aug") return `${base}+`;
  return base;
}

export function buildDiatonicChords(key, scaleDef) {
  return buildDiatonicChordsWithOptions(key, scaleDef, {});
}

export function buildDiatonicChordsWithOptions(key, scaleDef, { preferFlats } = {}) {
  const intervals = scaleDef?.intervals || SCALE_DEFS.major.intervals;
  const rootPc = noteToPc(key);
  const useFlats = preferFlats ?? defaultPreferFlatsForKey(key);
  const scalePcs = intervals.map((st) => ((rootPc + st) % 12 + 12) % 12);
  const chords = [];

  for (let i = 0; i < 7; i++) {
    const rootPc = scalePcs[i];
    const thirdPc = scalePcs[(i + 2) % 7];
    const fifthPc = scalePcs[(i + 4) % 7];
    const third = ((thirdPc - rootPc) % 12 + 12) % 12;
    const fifth = ((fifthPc - rootPc) % 12 + 12) % 12;
    const quality = chordQualityFromIntervals(third, fifth);
    const root = pcToNote(rootPc, useFlats);
    const name = `${root}${chordSuffix(quality)}`;
    chords.push({
      degree: i + 1,
      quality,
      qualityLabel: qualityLabel(quality),
      root,
      name,
      notes: [pcToNote(rootPc, useFlats), pcToNote(thirdPc, useFlats), pcToNote(fifthPc, useFlats)],
      pcs: [rootPc, thirdPc, fifthPc],
    });
  }

  return chords;
}

function parseRomanToken(token) {
  const t = String(token || "").trim();
  const m = t.match(/^([b#]{0,2})\s*([ivIV]{1,3})(°|\+)?(.*)?$/);
  if (!m) return null;
  const accidental = m[1] || "";
  const roman = m[2];
  const mod = m[3] || "";
  const extra = (m[4] || "").trim();

  const degreeMap = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7 };
  const base = roman.toUpperCase();
  const degree = degreeMap[base] || 1;
  const isUpper = roman === base;
  let quality = isUpper ? "maj" : "min";
  if (mod === "°") quality = "dim";
  if (mod === "+") quality = "aug";

  return { accidental, degree, quality, extra, raw: t };
}

function accidentalSemitones(acc) {
  let out = 0;
  for (const c of acc) {
    if (c === "b") out -= 1;
    if (c === "#") out += 1;
  }
  return out;
}

export function buildProgressionChords(key, scaleId, romanTokens) {
  const scaleDef = SCALE_DEFS[scaleId] || SCALE_DEFS.major;
  const preferFlats = defaultPreferFlatsForKey(key);
  const diatonic = buildDiatonicChordsWithOptions(key, scaleDef, { preferFlats });
  const keyPc = noteToPc(key);
  const rootScalePcs = scaleDef.intervals.map((st) => ((keyPc + st) % 12 + 12) % 12);

  const out = [];
  for (const token of romanTokens) {
    if (String(token).includes("/")) {
      // Secondary chords: V/vi = "V of the vi chord".
      const [baseRaw, targetRaw] = String(token).split("/", 2);
      const base = parseRomanToken(baseRaw);
      const target = parseRomanToken(targetRaw);
      if (!base || !target) continue;

      const targetPc = rootScalePcs[target.degree - 1] + accidentalSemitones(target.accidental);
      const rootPc = targetPc + 7; // a perfect fifth above the target
      const quality = base.quality === "min" ? "min" : "maj";
      const thirdPc = rootPc + (quality === "min" ? 3 : 4);
      const fifthPc = rootPc + 7;

      const tokenPrefersFlats = String(token).includes("b");
      const chordPreferFlats = tokenPrefersFlats ? true : String(token).includes("#") ? false : preferFlats;

      out.push({
        degree: base.degree,
        quality,
        qualityLabel: qualityLabel(quality),
        root: pcToNote(rootPc, chordPreferFlats),
        name: `${pcToNote(rootPc, chordPreferFlats)}${chordSuffix(quality)}`,
        notes: [pcToNote(rootPc, chordPreferFlats), pcToNote(thirdPc, chordPreferFlats), pcToNote(fifthPc, chordPreferFlats)],
        pcs: [((rootPc % 12) + 12) % 12, ((thirdPc % 12) + 12) % 12, ((fifthPc % 12) + 12) % 12],
        roman: token,
      });
      continue;
    }

    const parsed = parseRomanToken(token);
    if (!parsed) continue;

    const di = diatonic[parsed.degree - 1];
    const acc = accidentalSemitones(parsed.accidental);

    let chordPreferFlats = preferFlats;
    if (parsed.accidental.includes("b")) chordPreferFlats = true;
    if (parsed.accidental.includes("#")) chordPreferFlats = false;

    if (acc === 0 && parsed.quality === di.quality) {
      if (chordPreferFlats === preferFlats) {
        out.push({ ...di, roman: token });
      } else {
        const root = pcToNote(di.pcs[0], chordPreferFlats);
        out.push({
          ...di,
          roman: token,
          root,
          name: `${root}${chordSuffix(di.quality)}`,
          notes: di.pcs.map((pc) => pcToNote(pc, chordPreferFlats)),
        });
      }
      continue;
    }

    const diRootPc = rootScalePcs[parsed.degree - 1];
    const rootPc = diRootPc + acc;
    const root = pcToNote(rootPc, chordPreferFlats);
    const thirdPc = rootPc + (parsed.quality === "min" || parsed.quality === "dim" ? 3 : 4);
    const fifthPc = rootPc + (parsed.quality === "dim" ? 6 : parsed.quality === "aug" ? 8 : 7);

    out.push({
      degree: parsed.degree,
      quality: parsed.quality,
      qualityLabel: qualityLabel(parsed.quality),
      root,
      name: `${root}${chordSuffix(parsed.quality)}`,
      notes: [pcToNote(rootPc, chordPreferFlats), pcToNote(thirdPc, chordPreferFlats), pcToNote(fifthPc, chordPreferFlats)],
      pcs: [((rootPc % 12) + 12) % 12, ((thirdPc % 12) + 12) % 12, ((fifthPc % 12) + 12) % 12],
      roman: token,
    });
  }

  return out;
}

export function prettyChordList(chords) {
  return chords.map((c) => c.name).join("  •  ");
}
