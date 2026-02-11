import { el } from "../lib/ui.js";
import { EXAMPLES } from "../content/examples.js";
import { buildProgressionChords, prettyChordList } from "../lib/music.js";
import { playChordProgression } from "../lib/audio.js";
import { setSetting } from "../lib/storage.js";

function exampleCard(example, state) {
  const chords = buildProgressionChords(example.key, example.scale, example.roman);
  const chordStr = prettyChordList(chords);

  return el(
    "div",
    { class: "card stack" },
    el("h3", {}, example.title),
    el("p", {}, example.whatToNotice),
    el("div", { class: "row" }, el("span", { class: "badge mid" }, `${example.key} ${example.scale}`), el("span", { class: "badge" }, example.concept)),
    el("div", { class: "callout good mono" }, chordStr),
    el("div", { class: "callout" }, el("strong", {}, "Lyric sketch:"), " ", example.lyric),
    el("div", { class: "hint" }, example.whyItWorks),
    el(
      "button",
      {
        class: "btn",
        type: "button",
        onClick: () => {
          if (!state.settings?.audioEnabled) setSetting("audioEnabled", true);
          playChordProgression(chords, { bpm: example.bpm || 92 });
        },
      },
      "Play chords"
    )
  );
}

export function renderExamples({ state }) {
  return el(
    "div",
    { class: "stack" },
    el("div", { class: "panelHeader" }, el("div", {}, el("h2", {}, "Examples"), el("p", {}, "Mini blueprints you can borrow (all original)"))),
    el("div", { class: "panelBody stack" }, ...EXAMPLES.map((ex) => exampleCard(ex, state)))
  );
}
