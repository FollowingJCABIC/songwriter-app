import { el, clamp } from "../lib/ui.js";
import { routeHref } from "../router.js";
import { addDraft } from "../lib/storage.js";
import { generatePrompt, PROMPT_DEFAULTS } from "../content/promptData.js";

function labeledField(label, node, hint = null) {
  const hintNode =
    hint === null || hint === undefined
      ? null
      : typeof hint === "string" || typeof hint === "number"
        ? el("div", { class: "small muted" }, String(hint))
        : hint;

  return el(
    "div",
    { class: "stack", style: { gap: "6px" } },
    el("div", { class: "row", style: { justifyContent: "space-between" } }, el("div", { class: "small muted" }, label), hintNode),
    node
  );
}

function serializePrompt(p) {
  const lines = [];
  lines.push(`# Song prompt — ${p.title}`);
  lines.push("");
  lines.push(`- Timebox: ${p.timeboxMinutes} minutes`);
  lines.push(`- Form: ${p.form}`);
  lines.push(`- Key/Scale: ${p.key} ${p.scale}`);
  lines.push(`- Tempo: ${p.tempoBpm} bpm`);
  lines.push(`- Chords: ${p.progressionRoman.join(" - ")} (${p.progressionChords.join(" - ")})`);
  lines.push(`- Melody focus: ${p.melodyFocus}`);
  lines.push(`- Lyric: ${p.topic} • POV: ${p.pov} • Rhyme: ${p.rhyme}`);
  lines.push(`- Constraint: ${p.constraint}`);
  lines.push("");
  lines.push("## Draft");
  lines.push("");
  lines.push(p.template);
  return lines.join("\n");
}

function copyToClipboard(text) {
  if (!navigator.clipboard) return Promise.reject(new Error("Clipboard API unavailable"));
  return navigator.clipboard.writeText(text);
}

export function renderPromptStudio({ state }) {
  let seed = crypto.getRandomValues(new Uint32Array(1))[0];
  let timebox = 30;
  let includeKey = true;
  let includeRhyme = true;
  let includeChords = true;

  let current = generatePrompt({ seed, timeboxMinutes: timebox });

  const output = el("textarea", { class: "textarea", value: serializePrompt(current), readOnly: true });
  const status = el("div", { class: "hint" }, "Generate a prompt, then save it as a draft and start writing.");

  function reroll() {
    current = generatePrompt({
      seed,
      timeboxMinutes: timebox,
      includeKey,
      includeRhyme,
      includeChords,
    });
    output.value = serializePrompt(current);
    status.textContent = `Generated: ${current.title}`;
  }

  const timeboxHint = el("div", { class: "small muted" }, `${timebox} min`);

  const controls = el(
    "div",
    { class: "grid2" },
    labeledField(
      "Timebox",
      el(
        "input",
        {
          class: "input",
          type: "range",
          min: 10,
          max: 60,
          value: timebox,
          onInput: (e) => {
            timebox = clamp(Number(e.target.value) || 30, 10, 60);
            timeboxHint.textContent = `${timebox} min`;
            status.textContent = `Timebox: ${timebox} minutes`;
          },
        }
      ),
      timeboxHint
    ),
    el(
      "div",
      { class: "stack", style: { gap: "8px" } },
      el("div", { class: "small muted" }, "Include"),
      el(
        "div",
        { class: "row" },
        el(
          "label",
          { class: "pill" },
          el("input", {
            type: "checkbox",
            checked: includeKey,
            onChange: (e) => (includeKey = Boolean(e.target.checked)),
          }),
          " Key"
        ),
        el(
          "label",
          { class: "pill" },
          el("input", {
            type: "checkbox",
            checked: includeChords,
            onChange: (e) => (includeChords = Boolean(e.target.checked)),
          }),
          " Chords"
        ),
        el(
          "label",
          { class: "pill" },
          el("input", {
            type: "checkbox",
            checked: includeRhyme,
            onChange: (e) => (includeRhyme = Boolean(e.target.checked)),
          }),
          " Rhyme"
        )
      ),
      el("div", { class: "hint" }, "Uncheck to focus on one dimension at a time.")
    )
  );

  const buttons = el(
    "div",
    { class: "row" },
    el(
      "button",
      {
        class: "btn primary",
        type: "button",
        onClick: () => {
          seed = crypto.getRandomValues(new Uint32Array(1))[0];
          reroll();
        },
      },
      "Generate"
    ),
    el(
      "button",
      {
        class: "btn",
        type: "button",
        onClick: () => {
          const nextDraft = addDraft({
            title: current.title,
            prompt: current,
            text: "",
          });
          window.location.hash = routeHref({ name: "drafts" }).slice(1);
          status.textContent = `Saved draft: ${nextDraft.title}`;
        },
      },
      "Save as draft"
    ),
    el(
      "button",
      {
        class: "btn",
        type: "button",
        onClick: async () => {
          try {
            await copyToClipboard(output.value);
            status.textContent = "Copied to clipboard.";
          } catch (err) {
            status.textContent = `Copy failed: ${err?.message || "unknown error"}`;
          }
        },
      },
      "Copy"
    )
  );

  const panel = el(
    "div",
    { class: "stack" },
    el(
      "div",
      { class: "panelHeader" },
      el("div", {}, el("h2", {}, "Prompt Studio"), el("p", {}, "Generate constraints, then write a draft")),
      el("a", { class: "btn", href: routeHref({ name: "drafts" }) }, "Your drafts")
    ),
    el("div", { class: "panelBody stack" }, controls, buttons, output, status, el("div", { class: "footerNote" }, `Defaults: keys=${PROMPT_DEFAULTS.keys.length}, forms=${PROMPT_DEFAULTS.forms.length}, constraints=${PROMPT_DEFAULTS.constraints.length}.`))
  );

  reroll();
  return panel;
}
