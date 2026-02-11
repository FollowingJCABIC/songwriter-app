import { el } from "../lib/ui.js";
import { routeHref } from "../router.js";

function step(title, body, href, cta = "Open") {
  return el(
    "div",
    { class: "card stack" },
    el("h3", {}, title),
    el("p", {}, body),
    href ? el("a", { class: "btn primary", href }, cta) : null
  );
}

export function renderManual() {
  return el(
    "div",
    { class: "stack" },
    el("div", { class: "panelHeader" }, el("div", {}, el("h2", {}, "Manual"), el("p", {}, "A simple workflow for turning theory into songs"))),
    el(
      "div",
      { class: "panelBody stack" },
      el(
        "div",
        { class: "callout good" },
        el("strong", {}, "The loop:"),
        " learn one concept → write one short draft with constraints → revise once."
      ),
      el(
        "div",
        { class: "grid2" },
        step("1) Learn", "Pick one short lesson. Each ends with a small writing task.", routeHref({ name: "learn" }), "Browse lessons"),
        step("2) Write", "Generate a focused prompt (key, chords, lyric constraints). Timebox it.", routeHref({ name: "promptStudio" }), "Generate a prompt")
      ),
      el(
        "div",
        { class: "grid2" },
        step("3) Save drafts", "Save a prompt as a draft, then write inside the Drafts page. Export anytime.", routeHref({ name: "drafts" }), "Open drafts"),
        step("4) Use tools", "Explore diatonic chords and build roman-numeral progressions. Press Play to hear chords.", routeHref({ name: "tools" }), "Open tools")
      ),
      el(
        "div",
        { class: "card stack" },
        el("h3", {}, "A good 30-minute session"),
        el(
          "ul",
          { class: "muted", style: { margin: 0, paddingLeft: "18px", lineHeight: "1.6" } },
          el("li", {}, "5 min: read one lesson section (or skim a lesson you already did)."),
          el("li", {}, "20 min: write a draft from a Prompt Studio prompt (don’t edit)."),
          el("li", {}, "5 min: revise once — keep the best line, cut one weak line, tighten the hook.")
        ),
        el("div", { class: "hint" }, "If you’re stuck: change one dial (rhythm OR melody OR chords), not all of them.")
      ),
      el(
        "div",
        { class: "card stack" },
        el("h3", {}, "Examples (safe to borrow)"),
        el("p", {}, "The Examples page shows mini blueprints with original lyric sketches and chord ideas."),
        el("a", { class: "btn", href: routeHref({ name: "examples" }) }, "Open examples")
      ),
      el(
        "div",
        { class: "card stack" },
        el("h3", {}, "Audio"),
        el(
          "p",
          {},
          "Toggle Audio in the top bar. Tools/Examples/lessons also auto-enable audio when you press Play (your browser may require a click first)."
        )
      ),
      el(
        "div",
        { class: "card stack" },
        el("h3", {}, "Your data (privacy)"),
        el("p", {}, "Everything is stored locally in your browser (no account, no server)."),
        el("div", { class: "hint" }, "Backups: use Drafts → Export drafts/state (JSON). Storage key: songwriter_workshop_v1.")
      )
    )
  );
}

