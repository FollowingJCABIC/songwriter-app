import { LESSONS } from "../content/lessons.js";

const STORAGE_KEY = "songwriter_workshop_v1";

function nowIso() {
  return new Date().toISOString();
}

function safeJsonParse(str) {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

export function getAppState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const parsed = raw ? safeJsonParse(raw) : null;
  if (!parsed || typeof parsed !== "object") return newState();
  if (parsed.version !== 1) return migrateToV1(parsed);
  return normalize(parsed);
}

function normalize(state) {
  return {
    version: 1,
    createdAt: state.createdAt || nowIso(),
    updatedAt: state.updatedAt || null,
    completedLessonIds: state.completedLessonIds && typeof state.completedLessonIds === "object" ? state.completedLessonIds : {},
    lessonNotes: state.lessonNotes && typeof state.lessonNotes === "object" ? state.lessonNotes : {},
    drafts: Array.isArray(state.drafts) ? state.drafts : [],
    settings: state.settings && typeof state.settings === "object" ? state.settings : { audioEnabled: false, preferFlats: false },
  };
}

function newState() {
  return normalize({ version: 1, createdAt: nowIso(), updatedAt: null });
}

function migrateToV1(old) {
  return normalize({ ...old, version: 1 });
}

export function saveAppState(state) {
  const next = normalize({ ...state, updatedAt: nowIso() });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function setSetting(key, value) {
  const state = getAppState();
  const next = saveAppState({ ...state, settings: { ...state.settings, [key]: value } });
  window.dispatchEvent(new CustomEvent("sws:state"));
  return next;
}

export function setLessonComplete(lessonId, isComplete) {
  const state = getAppState();
  const completedLessonIds = { ...state.completedLessonIds };
  if (isComplete) completedLessonIds[lessonId] = nowIso();
  else delete completedLessonIds[lessonId];
  const next = saveAppState({ ...state, completedLessonIds });
  window.dispatchEvent(new CustomEvent("sws:state"));
  return next;
}

export function setLessonNote(lessonId, note) {
  const state = getAppState();
  const lessonNotes = { ...state.lessonNotes, [lessonId]: String(note || "") };
  const next = saveAppState({ ...state, lessonNotes });
  return next;
}

export function addDraft(draft) {
  const state = getAppState();
  const nextDraft = {
    id: draft.id || crypto.randomUUID(),
    createdAt: draft.createdAt || nowIso(),
    updatedAt: nowIso(),
    title: String(draft.title || "Untitled draft"),
    prompt: draft.prompt || null,
    text: String(draft.text || ""),
  };
  const next = saveAppState({ ...state, drafts: [nextDraft, ...state.drafts] });
  return nextDraft;
}

export function updateDraft(draftId, patch) {
  const state = getAppState();
  const drafts = state.drafts.map((d) => (d.id === draftId ? { ...d, ...patch, updatedAt: nowIso() } : d));
  saveAppState({ ...state, drafts });
}

export function deleteDraft(draftId) {
  const state = getAppState();
  const drafts = state.drafts.filter((d) => d.id !== draftId);
  saveAppState({ ...state, drafts });
}

export function summarizeProgress(state) {
  const totalLessons = LESSONS.length;
  const completedLessons = Object.keys(state.completedLessonIds || {}).length;
  const completedSet = new Set(Object.keys(state.completedLessonIds || {}));
  const nextLesson = LESSONS.find((l) => !completedSet.has(l.id));

  return {
    totalLessons,
    completedLessons,
    nextLessonId: nextLesson ? nextLesson.id : null,
  };
}
