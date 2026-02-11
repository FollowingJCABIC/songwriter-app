import { el } from "../lib/ui.js";
import { LESSONS } from "../content/lessons.js";
import { routeHref } from "../router.js";

function isCompleted(state, lessonId) {
  return Boolean(state.completedLessonIds && state.completedLessonIds[lessonId]);
}

function lessonRow(state, lesson) {
  const done = isCompleted(state, lesson.id);
  return el(
    "a",
    { class: "lessonLink", href: routeHref({ name: "lesson", id: lesson.id }) },
    el(
      "div",
      { class: "lessonMeta" },
      el("div", { class: "title" }, lesson.title),
      el("div", { class: "sub" }, `${lesson.level} • ${lesson.minutes} min • ${lesson.tags.join(", ")}`)
    ),
    el("span", { class: done ? "badge good" : "badge" }, done ? "Done" : "Open")
  );
}

export function renderLearn({ state }) {
  const beginner = LESSONS.filter((l) => l.level === "Beginner");
  const intermediate = LESSONS.filter((l) => l.level === "Intermediate");

  return el(
    "div",
    { class: "panelBody stack" },
    el("div", { class: "callout" }, el("strong", {}, "Suggestion:"), " Do these in order at first. Each lesson ends with a short writing task—save it as a draft."),
    el(
      "div",
      { class: "stack" },
      el("h3", { style: { margin: "4px 0 0" } }, "Beginner"),
      el("div", { class: "list" }, ...beginner.map((l) => lessonRow(state, l)))
    ),
    el(
      "div",
      { class: "stack" },
      el("h3", { style: { margin: "4px 0 0" } }, "Intermediate"),
      el("div", { class: "list" }, ...intermediate.map((l) => lessonRow(state, l)))
    ),
    el(
      "div",
      { class: "footerNote" },
      "Want a printable checklist? Export drafts from the Drafts page (JSON) and keep a writing log in your notes app."
    )
  );
}

