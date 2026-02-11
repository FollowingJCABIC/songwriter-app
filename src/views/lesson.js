import { el } from "../lib/ui.js";
import { LESSONS } from "../content/lessons.js";
import { routeHref } from "../router.js";
import { setLessonComplete, setLessonNote, setSetting } from "../lib/storage.js";
import { buildProgressionChords, prettyChordList } from "../lib/music.js";
import { playChordProgression } from "../lib/audio.js";

function findLesson(id) {
  return LESSONS.find((l) => l.id === id);
}

function renderSection(section) {
  return el(
    "div",
    { class: "stack" },
    el("h3", { style: { margin: "6px 0 0" } }, section.heading),
    ...(section.body || []).map((p) => el("p", { class: "muted", style: { margin: 0, lineHeight: "1.55" } }, p)),
    section.bullets && section.bullets.length
      ? el("ul", { class: "muted", style: { margin: 0, paddingLeft: "18px", lineHeight: "1.6" } }, ...section.bullets.map((b) => el("li", {}, b)))
      : null,
    section.callout
      ? el("div", { class: `callout ${section.callout.tone || ""}` }, el("strong", {}, section.callout.title), " ", section.callout.body)
      : null
  );
}

function renderExample(example, state) {
  let audioEnabled = Boolean(state.settings?.audioEnabled);
  const chords = buildProgressionChords(example.key, example.scale, example.roman);
  const chordStr = prettyChordList(chords);
  const playBtn = el(
    "button",
    {
      class: "btn",
      type: "button",
      onClick: () => {
        if (!audioEnabled) {
          setSetting("audioEnabled", true);
          audioEnabled = true;
          playBtn.textContent = "Play progression";
        }
        playChordProgression(chords, { bpm: example.bpm || 92 });
      },
    },
    audioEnabled ? "Play progression" : "Enable audio & play"
  );

  return el(
    "div",
    { class: "card stack" },
    el("h3", {}, example.title),
    el("p", {}, example.description),
    el("div", { class: "row" }, el("span", { class: "badge mid" }, `${example.key} ${example.scale}`), el("span", { class: "badge" }, example.roman.join(" - "))),
    el("div", { class: "callout good mono" }, chordStr),
    playBtn,
    el("div", { class: "hint" }, "Tip: try singing one note (degree 1 or 6) over all chords and notice when it feels stable vs tense.")
  );
}

function nextPrev(lessonId) {
  const idx = LESSONS.findIndex((l) => l.id === lessonId);
  const prev = idx > 0 ? LESSONS[idx - 1] : null;
  const next = idx >= 0 && idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
  return { prev, next };
}

export function renderLesson({ route, state }) {
  const lesson = findLesson(route.id);
  if (!lesson) {
    return el(
      "div",
      { class: "panelBody stack" },
      el("h2", { style: { margin: 0 } }, "Lesson not found"),
      el("p", { class: "muted", style: { margin: 0 } }, "That lesson id doesn’t exist."),
      el("a", { class: "btn primary", href: routeHref({ name: "learn" }) }, "Back to lessons")
    );
  }

  let done = Boolean(state.completedLessonIds && state.completedLessonIds[lesson.id]);
  const note = (state.lessonNotes && state.lessonNotes[lesson.id]) || "";
  const np = nextPrev(lesson.id);

  const completeBtn = el(
    "button",
    {
      class: done ? "btn" : "btn primary",
      type: "button",
      onClick: () => {
        done = !done;
        setLessonComplete(lesson.id, done);
        completeBtn.className = done ? "btn" : "btn primary";
        completeBtn.textContent = done ? "Mark incomplete" : "Mark complete";
      },
    },
    done ? "Mark incomplete" : "Mark complete"
  );

  const header = el(
    "div",
    { class: "panelHeader" },
    el("div", {}, el("h2", {}, lesson.title), el("p", {}, `${lesson.level} • ${lesson.minutes} min • ${lesson.tags.join(", ")}`)),
    el(
      "div",
      { class: "row" },
      completeBtn,
      el("a", { class: "btn", href: routeHref({ name: "promptStudio" }) }, "Write with prompt")
    )
  );

  const practice = lesson.practice || [];

  return el(
    "div",
    { class: "stack" },
    header,
    el(
      "div",
      { class: "panelBody stack" },
      ...(lesson.sections || []).map(renderSection),
      lesson.examples && lesson.examples.length
        ? el("div", { class: "stack" }, el("h3", { style: { margin: "6px 0 0" } }, "Example"), ...lesson.examples.map((ex) => renderExample(ex, state)))
        : null,
      practice.length
        ? el(
            "div",
            { class: "stack" },
            el("h3", { style: { margin: "6px 0 0" } }, "Practice prompt"),
            el("div", { class: "callout warn" }, el("strong", {}, "Write:"), " ", practice[0]),
            el("div", { class: "hint" }, "Save your result as a draft in Prompt Studio (or paste it into the notes box below).")
          )
        : null,
      el(
        "div",
        { class: "stack" },
        el("h3", { style: { margin: "6px 0 0" } }, "Lesson notes"),
        el("textarea", {
          class: "textarea",
          placeholder: "What did you learn? What chord/melody idea do you want to try next?",
          value: note,
          onInput: (e) => setLessonNote(lesson.id, e.target.value),
        }),
        el("div", { class: "row" }, np.prev ? el("a", { class: "btn", href: routeHref({ name: "lesson", id: np.prev.id }) }, "← Previous") : null, np.next ? el("a", { class: "btn primary", href: routeHref({ name: "lesson", id: np.next.id }) }, "Next →") : el("a", { class: "btn primary", href: routeHref({ name: "learn" }) }, "Back to lessons"))
      )
    )
  );
}
