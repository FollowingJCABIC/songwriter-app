import { el } from "../lib/ui.js";
import { LESSONS } from "../content/lessons.js";
import { summarizeProgress } from "../lib/storage.js";
import { routeHref } from "../router.js";

function lessonCard(lesson) {
  return el(
    "a",
    { class: "card", href: routeHref({ name: "lesson", id: lesson.id }) },
    el("h3", {}, lesson.title),
    el("p", {}, lesson.summary),
    el("div", { class: "row" }, el("span", { class: "badge mid" }, lesson.level), el("span", { class: "badge" }, `${lesson.minutes} min`))
  );
}

export function renderHome({ state }) {
  const prog = summarizeProgress(state);
  const nextLesson = prog.nextLessonId ? LESSONS.find((l) => l.id === prog.nextLessonId) : null;

  return el(
    "div",
    { class: "panelBody stack" },
    el(
      "div",
      { class: "callout" },
      el("strong", {}, "How to use this:"),
      " Pick one lesson, then write one short draft with constraints. Save your drafts locally and iterate.",
      el("div", { class: "row", style: { marginTop: "10px" } }, el("a", { class: "btn", href: routeHref({ name: "manual" }) }, "Open manual"))
    ),
    el(
      "div",
      { class: "grid2" },
      el(
        "div",
        { class: "card" },
        el("h3", {}, "1) Learn"),
        el("p", {}, "Short lessons aimed at songwriting: chords, melody, rhythm, and form."),
        el("a", { class: "btn primary", href: routeHref({ name: "learn" }) }, "Browse lessons")
      ),
      el(
        "div",
        { class: "card" },
        el("h3", {}, "2) Write"),
        el("p", {}, "Prompt Studio generates a focused assignment (key, progression, rhyme, structure)."),
        el("a", { class: "btn primary", href: routeHref({ name: "promptStudio" }) }, "Generate a prompt")
      )
    ),
    nextLesson
      ? el(
          "div",
          { class: "card" },
          el("h3", {}, "Continue"),
          el("p", {}, `Next up: ${nextLesson.title}`),
          el("div", { class: "row" }, el("a", { class: "btn primary", href: routeHref({ name: "lesson", id: nextLesson.id }) }, "Open lesson"), el("a", { class: "btn", href: routeHref({ name: "drafts" }) }, "Your drafts"))
        )
      : el(
          "div",
          { class: "callout good" },
          el("strong", {}, "Nice work:"),
          " You completed all lessons in this set. Use Prompt Studio to keep generating new constraints and write more songs."
        ),
    el(
      "div",
      { class: "stack" },
      el("h3", { style: { margin: "6px 0 0" } }, "Quick picks"),
      el("div", { class: "grid2" }, ...LESSONS.slice(0, 4).map(lessonCard))
    )
  );
}
