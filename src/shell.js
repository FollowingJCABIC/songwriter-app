import { el, setChildren } from "./lib/ui.js";
import { getAppState, setSetting, summarizeProgress } from "./lib/storage.js";
import { matchRoute, navigate, routeHref } from "./router.js";
import { renderHome } from "./views/home.js";
import { renderLearn } from "./views/learn.js";
import { renderLesson } from "./views/lesson.js";
import { renderPromptStudio } from "./views/promptStudio.js";
import { renderTools } from "./views/tools.js";
import { renderExamples } from "./views/examples.js";
import { renderDrafts } from "./views/drafts.js";
import { renderManual } from "./views/manual.js";

const VIEWS = {
  home: renderHome,
  learn: renderLearn,
  lesson: renderLesson,
  promptStudio: renderPromptStudio,
  tools: renderTools,
  examples: renderExamples,
  manual: renderManual,
  drafts: renderDrafts,
};

function currentPath() {
  return window.location.hash ? window.location.hash.slice(1) : "/";
}

function setActiveNav(shell) {
  const path = currentPath();
  const top = path.split("/").filter(Boolean)[0] || "home";
  for (const a of shell.querySelectorAll("[data-nav]")) {
    a.classList.toggle("active", a.dataset.nav === top);
  }
}

function renderSidebar(route, state) {
  const prog = summarizeProgress(state);
  const allDone = prog.totalLessons > 0 && prog.completedLessons >= prog.totalLessons;
  const next = prog.nextLessonId ? el("a", { class: "btn primary", href: routeHref({ name: "lesson", id: prog.nextLessonId }) }, "Continue") : null;
  const pct = prog.totalLessons > 0 ? Math.round((prog.completedLessons / prog.totalLessons) * 100) : 0;

  const fill = el("div", { class: "progressFill", style: { width: `${pct}%` } });

  return el(
    "div",
    { class: "panel" },
    el(
      "div",
      { class: "panelHeader" },
      el("div", {}, el("h2", {}, "Progress"), el("p", {}, "Saved locally in this browser"))
    ),
    el(
      "div",
      { class: "panelBody stack" },
      el(
        "div",
        { class: "kpi" },
        el("div", { class: "pill" }, el("strong", {}, `${prog.completedLessons}`), " done"),
        el("div", { class: "pill" }, el("strong", {}, `${prog.totalLessons}`), " lessons"),
        el("div", { class: "pill" }, el("strong", {}, `${pct}%`), " complete")
      ),
      el("div", { class: "progressBar" }, fill),
      allDone
        ? el(
            "div",
            { class: "stack" },
            el("div", { class: "callout good" }, el("strong", {}, "All lessons complete:"), " keep writing with fresh constraints."),
            el("div", { class: "row" }, el("a", { class: "btn primary", href: routeHref({ name: "promptStudio" }) }, "Generate a prompt"), el("a", { class: "btn", href: routeHref({ name: "learn" }) }, "Review lessons"))
          )
        : next
          ? el("div", { class: "row" }, next, el("a", { class: "btn", href: routeHref({ name: "learn" }) }, "Browse lessons"))
          : el("a", { class: "btn primary", href: routeHref({ name: "learn" }) }, "Start learning"),
      el(
        "div",
        { class: "divider" }
      ),
      el(
        "div",
        { class: "stack" },
        el("div", { class: "callout good" }, el("strong", {}, "Tip:"), " Small, repeatable constraints beat “write something good”. Use Prompt Studio to generate a 20–40 minute task."),
        el("a", { class: "btn", href: routeHref({ name: "promptStudio" }) }, "Open Prompt Studio"),
        el("a", { class: "btn", href: routeHref({ name: "drafts" }) }, "Your Drafts")
      )
    )
  );
}

function renderTopbar(state) {
  const audioEnabled = Boolean(state.settings?.audioEnabled);

  return el(
    "div",
    { class: "topbar" },
    el(
      "a",
      { class: "brand", href: routeHref({ name: "home" }) },
      el("div", { class: "logo", "aria-hidden": "true" }),
      el(
        "div",
        {},
        el("h1", {}, "Songwriter Workshop"),
        el("p", {}, "Theory + prompts for real songs")
      )
    ),
    el(
      "nav",
      { class: "nav" },
      el("a", { href: routeHref({ name: "home" }), "data-nav": "home" }, "Home"),
      el("a", { href: routeHref({ name: "learn" }), "data-nav": "learn" }, "Learn"),
      el("a", { href: routeHref({ name: "promptStudio" }), "data-nav": "prompt-studio" }, "Prompt Studio"),
      el("a", { href: routeHref({ name: "tools" }), "data-nav": "tools" }, "Tools"),
      el("a", { href: routeHref({ name: "examples" }), "data-nav": "examples" }, "Examples"),
      el("a", { href: routeHref({ name: "manual" }), "data-nav": "manual" }, "Manual")
    ),
    el(
      "div",
      { class: "actions" },
      el("div", { class: "pill" }, "Audio:", el("strong", {}, audioEnabled ? "On" : "Off")),
      el(
        "button",
        {
          class: "btn",
          onClick: () => setSetting("audioEnabled", !audioEnabled),
          title: "Enables simple chord playback (Web Audio).",
          type: "button",
        },
        audioEnabled ? "Disable" : "Enable"
      )
    )
  );
}

function resolveTitle(route) {
  if (route.name === "lesson" && route.id) return `Lesson • ${route.id}`;
  return {
    home: "Home",
    learn: "Learn",
    promptStudio: "Prompt Studio",
    tools: "Tools",
    examples: "Examples",
    drafts: "Drafts",
    manual: "Manual",
  }[route.name] || "Songwriter Workshop";
}

function renderRoute(main, route, state) {
  const fn = VIEWS[route.name] || VIEWS.home;
  const view = fn({ route, state, navigate });
  setChildren(main, view);
  document.title = `${resolveTitle(route)} — Songwriter Workshop`;
}

export function startApp(root) {
  const state = getAppState();

  const shell = el(
    "div",
    { class: "shell" },
    renderTopbar(state),
    el("div", { class: "content" }, el("main", { class: "panel", id: "main" }), el("aside", { class: "stack", id: "sidebar" })),
    el(
      "div",
      { class: "footerNote" },
      "All examples are original. Avoid pasting copyrighted lyrics here; instead, describe techniques you hear and write your own material."
    )
  );

  root.appendChild(shell);

  const main = shell.querySelector("#main");
  const sidebar = shell.querySelector("#sidebar");

  function rerenderChrome() {
    const nextState = getAppState();
    const route = matchRoute(currentPath());
    const nextTopbar = renderTopbar(nextState);
    const prevTopbar = shell.querySelector(".topbar");
    prevTopbar.replaceWith(nextTopbar);
    setActiveNav(shell);
    setChildren(sidebar, renderSidebar(route, nextState));
  }

  function rerenderAll() {
    const nextState = getAppState();
    const route = matchRoute(currentPath());
    rerenderChrome();
    renderRoute(main, route, nextState);
  }

  window.addEventListener("hashchange", rerenderAll);
  window.addEventListener("sws:state", rerenderChrome);
  rerenderAll();
}
