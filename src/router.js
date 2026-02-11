export function routeHref(route) {
  if (!route || !route.name) return "#/";
  if (route.name === "home") return "#/";
  if (route.name === "learn") return "#/learn";
  if (route.name === "promptStudio") return "#/prompt-studio";
  if (route.name === "tools") return "#/tools";
  if (route.name === "examples") return "#/examples";
  if (route.name === "manual") return "#/manual";
  if (route.name === "drafts") return "#/drafts";
  if (route.name === "lesson") return `#/lesson/${encodeURIComponent(route.id || "")}`;
  return "#/";
}

export function navigate(route) {
  window.location.hash = routeHref(route).slice(1);
}

export function matchRoute(pathname) {
  const path = String(pathname || "/");
  const parts = path.split("/").filter(Boolean);
  const top = parts[0] || "";

  if (!top) return { name: "home" };
  if (top === "learn") return { name: "learn" };
  if (top === "prompt-studio") return { name: "promptStudio" };
  if (top === "tools") return { name: "tools" };
  if (top === "examples") return { name: "examples" };
  if (top === "manual") return { name: "manual" };
  if (top === "drafts") return { name: "drafts" };
  if (top === "lesson") return { name: "lesson", id: decodeURIComponent(parts[1] || "") };
  return { name: "home" };
}
