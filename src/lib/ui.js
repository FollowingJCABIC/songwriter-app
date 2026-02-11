export function el(tag, attrs, ...children) {
  const node = document.createElement(tag);

  const a = attrs && typeof attrs === "object" && !Array.isArray(attrs) ? attrs : null;
  const realChildren = a ? children : [attrs, ...children];

  if (a) {
    for (const [key, value] of Object.entries(a)) {
      if (value === undefined || value === null) continue;
      if (key === "class") {
        node.className = String(value);
        continue;
      }
      if (key === "value") {
        node.value = String(value);
        continue;
      }
      if (key === "checked") {
        node.checked = Boolean(value);
        continue;
      }
      if (key === "dataset" && typeof value === "object") {
        Object.assign(node.dataset, value);
        continue;
      }
      if (key === "style" && typeof value === "object") {
        Object.assign(node.style, value);
        continue;
      }
      if (key.startsWith("on") && typeof value === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), value);
        continue;
      }
      if (value === false) continue;
      node.setAttribute(key, value === true ? "" : String(value));
    }
  }

  appendChildren(node, realChildren);
  return node;
}

export function appendChildren(parent, children) {
  for (const child of children.flat(Infinity)) {
    if (child === undefined || child === null || child === false) continue;
    if (typeof child === "string" || typeof child === "number") {
      parent.appendChild(document.createTextNode(String(child)));
      continue;
    }
    parent.appendChild(child);
  }
}

export function setChildren(parent, ...children) {
  parent.replaceChildren();
  appendChildren(parent, children);
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
