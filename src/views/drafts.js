import { el } from "../lib/ui.js";
import { deleteDraft, getAppState, updateDraft } from "../lib/storage.js";

function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function promptSummary(p) {
  if (!p) return "No prompt attached.";
  return `${p.form} • ${p.key} ${p.scale} • ${p.progressionRoman.join("-")} • ${p.timeboxMinutes} min`;
}

function draftCard(draft, { onDeleted }) {
  const title = el("input", {
    class: "input",
    value: draft.title,
    onInput: (e) => updateDraft(draft.id, { title: e.target.value }),
  });

  const text = el("textarea", {
    class: "textarea",
    value: draft.text,
    placeholder: "Write here… (verse/chorus, melody notes, chord tweaks, anything)",
    onInput: (e) => updateDraft(draft.id, { text: e.target.value }),
  });

  return el(
    "div",
    { class: "card stack" },
    el("div", { class: "row", style: { justifyContent: "space-between" } }, el("div", { class: "badge" }, "Draft"), el("div", { class: "small muted" }, new Date(draft.updatedAt || draft.createdAt).toLocaleString())),
    title,
    el("div", { class: "hint" }, promptSummary(draft.prompt)),
    text,
    el(
      "div",
      { class: "row" },
      el(
        "button",
        {
          class: "btn danger",
          type: "button",
          onClick: () => {
            if (!confirm("Delete this draft?")) return;
            deleteDraft(draft.id);
            onDeleted?.();
          },
        },
        "Delete"
      )
    )
  );
}

export function renderDrafts() {
  const container = el("div", { class: "stack" });
  const list = el("div", { class: "panelBody stack" });

  function rerender() {
    const next = getAppState();
    list.replaceChildren(
      el(
        "div",
        { class: "row" },
        el(
          "button",
          {
            class: "btn",
            type: "button",
            onClick: () => downloadJson(`songwriter-workshop-drafts-${new Date().toISOString().slice(0, 10)}.json`, next.drafts),
          },
          "Export drafts (JSON)"
        ),
        el(
          "button",
          {
            class: "btn",
            type: "button",
            onClick: () => downloadJson(`songwriter-workshop-state-${new Date().toISOString().slice(0, 10)}.json`, next),
          },
          "Export all data (JSON)"
        )
      ),
      next.drafts.length ? null : el("div", { class: "callout warn" }, el("strong", {}, "No drafts yet."), " Go to Prompt Studio and save one."),
      ...next.drafts.map((d) => draftCard(d, { onDeleted: rerender }))
    );
  }

  rerender();

  return el(
    "div",
    { class: "stack" },
    el("div", { class: "panelHeader" }, el("div", {}, el("h2", {}, "Drafts"), el("p", {}, "Everything is stored locally in your browser"))),
    list
  );
}
