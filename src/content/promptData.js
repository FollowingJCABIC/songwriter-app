import { buildProgressionChords } from "../lib/music.js";

export const PROMPT_DEFAULTS = {
  keys: ["C", "D", "E", "F", "G", "A"],
  scales: ["major", "minor"],
  forms: ["Verse → Chorus (repeat)", "Verse → Pre → Chorus", "AABA", "Verse → Chorus → Bridge → Chorus"],
  rhymes: ["AABB", "ABAB", "ABCB", "Internal rhyme focus", "Near rhymes"],
  topics: ["a late-night drive", "a message you never sent", "the last day of summer", "learning to let go", "a tiny victory", "an old photo", "a new city", "a promise you’re not sure you can keep"],
  povs: ["I (first person)", "You (second person)", "They (third person)", "We (collective)"],
  melodyFocuses: ["mostly stepwise (1–2–3)", "leaps on the hook", "target degree 6", "call-and-response phrases", "repeat one rhythmic motif"],
  constraints: [
    "Use one line that starts with the same 3 words as the previous line.",
    "Make the last word of every line a concrete noun (thing you can touch).",
    "Write the chorus in questions only.",
    "Use one borrowed chord (♭VII) once in the chorus.",
    "Do a 'title drop' only once, at the end of the chorus.",
    "Keep verses low range; chorus jumps up.",
    "No words longer than 2 syllables in the chorus (except the title).",
    "Use one internal rhyme per line (subtle is fine).",
  ],
  progressions: [
    { scale: "major", roman: ["I", "V", "vi", "IV"] },
    { scale: "major", roman: ["vi", "IV", "I", "V"] },
    { scale: "major", roman: ["I", "vi", "IV", "V"] },
    { scale: "major", roman: ["I", "IV", "V", "I"] },
    { scale: "minor", roman: ["i", "VI", "III", "VII"] },
    { scale: "minor", roman: ["i", "VII", "VI", "VII"] },
    { scale: "minor", roman: ["i", "VI", "VII", "V"] },
  ],
};

function mulberry32(seed) {
  let t = seed >>> 0;
  return function rand() {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rand, list) {
  return list[Math.floor(rand() * list.length)];
}

function titleFrom(topic, constraint) {
  const words = topic.replace(/[^a-z0-9 ]/gi, "").trim().split(/\s+/).filter(Boolean);
  const head = words.slice(0, 3).join(" ");
  const c = constraint.split(" ").slice(0, 4).join(" ");
  return `${head || "New"} • ${c || "prompt"}`;
}

export function generatePrompt({
  seed = crypto.getRandomValues(new Uint32Array(1))[0],
  timeboxMinutes = 30,
  includeKey = true,
  includeChords = true,
  includeRhyme = true,
} = {}) {
  const rand = mulberry32(seed);
  const topic = pick(rand, PROMPT_DEFAULTS.topics);
  const pov = pick(rand, PROMPT_DEFAULTS.povs);
  const constraint = pick(rand, PROMPT_DEFAULTS.constraints);
  const form = pick(rand, PROMPT_DEFAULTS.forms);
  const melodyFocus = pick(rand, PROMPT_DEFAULTS.melodyFocuses);

  const key = includeKey ? pick(rand, PROMPT_DEFAULTS.keys) : "C";
  const scale = includeKey ? pick(rand, PROMPT_DEFAULTS.scales) : "major";
  const tempoBpm = Math.round(72 + rand() * 50);

  const progressionPick = pick(rand, PROMPT_DEFAULTS.progressions.filter((p) => p.scale === (scale === "minor" ? "minor" : "major")));
  const progressionRoman = includeChords ? progressionPick.roman : ["I", "V", "vi", "IV"];
  const progressionChords = includeChords ? buildProgressionChords(key, scale, progressionRoman).map((c) => c.name) : [];

  const rhyme = includeRhyme ? pick(rand, PROMPT_DEFAULTS.rhymes) : "Free";

  const template = `Verse (4 lines):\n1) \n2) \n3) \n4) \n\nChorus (4 lines):\n1) \n2) \n3) \n4) \n`;

  return {
    version: 1,
    seed,
    title: titleFrom(topic, constraint),
    timeboxMinutes,
    form,
    key,
    scale,
    tempoBpm,
    progressionRoman,
    progressionChords,
    melodyFocus,
    topic,
    pov,
    rhyme,
    constraint,
    template,
  };
}

