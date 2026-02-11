import { el } from "../lib/ui.js";
import { buildDiatonicChords, buildProgressionChords, buildScale, prettyChordList, SCALE_DEFS, romanForDegree } from "../lib/music.js";
import { playChordProgression } from "../lib/audio.js";
import { setSetting } from "../lib/storage.js";

const KEY_OPTIONS = [
  { value: "C", label: "C" },
  { value: "C#", label: "C# / Db" },
  { value: "D", label: "D" },
  { value: "Eb", label: "D# / Eb" },
  { value: "E", label: "E" },
  { value: "F", label: "F" },
  { value: "F#", label: "F# / Gb" },
  { value: "G", label: "G" },
  { value: "Ab", label: "G# / Ab" },
  { value: "A", label: "A" },
  { value: "Bb", label: "A# / Bb" },
  { value: "B", label: "B" },
];

function option(value, label = value) {
  return el("option", { value }, label);
}

function chordRow(ch, state) {
  const badgeTone = ch.quality === "maj" ? "good" : ch.quality === "min" ? "mid" : "warn";

  return el(
    "div",
    { class: "lessonLink", style: { cursor: "default" } },
    el(
      "div",
      { class: "lessonMeta" },
      el("div", { class: "title mono" }, `${romanForDegree(ch.degree, ch.quality)} • ${ch.name}`),
      el("div", { class: "sub mono" }, ch.notes.join(" - "))
    ),
    el(
      "div",
      { class: "row" },
      el("span", { class: `badge ${badgeTone}` }, ch.qualityLabel),
      el(
        "button",
        {
          class: "btn",
          type: "button",
          onClick: () => {
            if (!state.settings?.audioEnabled) setSetting("audioEnabled", true);
            playChordProgression([ch], { bpm: 92, beatsPerChord: 2 });
          },
        },
        "Play"
      )
    )
  );
}

export function renderTools({ state }) {
  let key = "C";
  let scaleId = "major";
  let romanText = "I V vi IV";

  const scaleBox = el("div", { class: "callout good mono" });
  const chordsBox = el("div", { class: "list" });
  const status = el("div", { class: "hint" });
  const progOut = el("div", { class: "callout good mono" });
  const progHint = el("div", { class: "hint mono" });
  const progBtn = el(
    "button",
    {
      class: "btn",
      type: "button",
      onClick: () => {
        const scaleDef = SCALE_DEFS[scaleId] || SCALE_DEFS.major;
        const tokens = romanText
          .replace(/[–—,]+/g, " ")
          .replace(/-/g, " ")
          .split(/\s+/)
          .map((t) => t.trim())
          .filter(Boolean)
          .slice(0, 16);
        const chords = buildProgressionChords(key, scaleDef.id, tokens);
        if (!chords.length) return;
        if (!state.settings?.audioEnabled) setSetting("audioEnabled", true);
        playChordProgression(chords, { bpm: 92, beatsPerChord: 2 });
      },
    },
    "Play progression"
  );

  function rerender() {
    const scaleDef = SCALE_DEFS[scaleId] || SCALE_DEFS.major;
    const notes = buildScale(key, scaleDef.intervals);
    scaleBox.textContent = notes.join(" - ");

    const chords = buildDiatonicChords(key, scaleDef);
    chordsBox.replaceChildren(...chords.map((c) => chordRow(c, state)));

    status.textContent = `${scaleDef.label}: diatonic triads and their functions.`;

    const tokens = romanText
      .replace(/[–—,]+/g, " ")
      .replace(/-/g, " ")
      .split(/\s+/)
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 16);
    const progChords = buildProgressionChords(key, scaleDef.id, tokens);
    progOut.textContent = progChords.length ? prettyChordList(progChords) : "Enter roman numerals like: I V vi IV";
    progHint.textContent = progChords.length
      ? progChords.map((c) => `${c.roman}:${c.name}`).join("  •  ")
      : "Supports: I ii iii IV V vi vii°, bVII, iv, and simple secondary dominants like V/vi.";
  }

  const keySelect = el(
    "select",
    { class: "select", onChange: (e) => ((key = e.target.value), rerender()) },
    ...KEY_OPTIONS.map((k) => option(k.value, k.label))
  );
  const scaleSelect = el(
    "select",
    { class: "select", onChange: (e) => ((scaleId = e.target.value), rerender()) },
    ...Object.entries(SCALE_DEFS).map(([id, def]) => option(id, def.label))
  );

  const romanInput = el("input", {
    class: "input mono",
    value: romanText,
    placeholder: "I V vi IV",
    onInput: (e) => {
      romanText = e.target.value;
      rerender();
    },
  });

  rerender();

  return el(
    "div",
    { class: "stack" },
    el("div", { class: "panelHeader" }, el("div", {}, el("h2", {}, "Theory Tools"), el("p", {}, "Explore keys, scales, and diatonic chords"))),
    el(
      "div",
      { class: "panelBody stack" },
      el("div", { class: "grid2" }, el("div", { class: "stack", style: { gap: "6px" } }, el("div", { class: "small muted" }, "Key"), keySelect), el("div", { class: "stack", style: { gap: "6px" } }, el("div", { class: "small muted" }, "Scale"), scaleSelect)),
      el("div", { class: "stack" }, el("div", { class: "small muted" }, "Scale notes"), scaleBox),
      el("div", { class: "stack" }, el("div", { class: "small muted" }, "Diatonic triads"), chordsBox),
      el(
        "div",
        { class: "stack" },
        el("div", { class: "small muted" }, "Progression builder"),
        romanInput,
        progOut,
        el("div", { class: "row" }, progBtn),
        progHint
      ),
      el("div", { class: "footerNote" }, status)
    )
  );
}
