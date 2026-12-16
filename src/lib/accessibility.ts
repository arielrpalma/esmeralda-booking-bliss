// Visitor accessibility preferences: stored in the browser and applied as
// classes on <html>, so every page and component reacts from one place.

export type A11yPrefs = {
  dyslexia: boolean;
  colorBlind: boolean;
  /** 0 = off, 1 = high contrast, 2 = high contrast in black and white */
  contrast: 0 | 1 | 2;
  /** 0 = off, then +10%, +20%, +30% */
  textSize: 0 | 1 | 2 | 3;
  links: boolean;
  headings: boolean;
  hideImages: boolean;
  noMotion: boolean;
};

export const DEFAULT_A11Y_PREFS: A11yPrefs = {
  dyslexia: false,
  colorBlind: false,
  contrast: 0,
  textSize: 0,
  links: false,
  headings: false,
  hideImages: false,
  noMotion: false,
};

export const A11Y_STORAGE_KEY = "esmeralda:a11y";
export const A11Y_CHANGE_EVENT = "esmeralda:a11y-change";

const BOOLEAN_KEYS = ["dyslexia", "colorBlind", "links", "headings", "hideImages", "noMotion"] as const;

function level<T extends number>(value: unknown, max: T): number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= max ? value : 0;
}

/** Turns whatever is in storage into valid preferences; anything unknown falls back to off. */
export function parseA11yPrefs(raw: string | null): A11yPrefs {
  if (!raw) return { ...DEFAULT_A11Y_PREFS };
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return { ...DEFAULT_A11Y_PREFS };
    const record = data as Record<string, unknown>;
    const prefs = { ...DEFAULT_A11Y_PREFS };
    for (const key of BOOLEAN_KEYS) prefs[key] = record[key] === true;
    prefs.contrast = level(record["contrast"], 2) as A11yPrefs["contrast"];
    prefs.textSize = level(record["textSize"], 3) as A11yPrefs["textSize"];
    return prefs;
  } catch {
    return { ...DEFAULT_A11Y_PREFS };
  }
}

export function hasActiveA11yPrefs(prefs: A11yPrefs): boolean {
  return BOOLEAN_KEYS.some((key) => prefs[key]) || prefs.contrast > 0 || prefs.textSize > 0;
}

/** One combined CSS filter, because colour and contrast options can be on together. */
export function a11yFilter(prefs: A11yPrefs): string {
  const parts: string[] = [];
  if (prefs.contrast > 0) parts.push("contrast(1.35)");
  if (prefs.contrast === 2) parts.push("grayscale(1)");
  if (prefs.colorBlind) parts.push("saturate(1.5)");
  return parts.join(" ");
}

export function loadA11yPrefs(): A11yPrefs {
  try {
    return parseA11yPrefs(window.localStorage.getItem(A11Y_STORAGE_KEY));
  } catch {
    return { ...DEFAULT_A11Y_PREFS };
  }
}

export function saveA11yPrefs(prefs: A11yPrefs): void {
  try {
    if (hasActiveA11yPrefs(prefs)) window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs));
    else window.localStorage.removeItem(A11Y_STORAGE_KEY);
  } catch {
    // Storage can be blocked (private mode); the options still work for this visit.
  }
}

/** Applies the preferences to the document. Browser only: call from an effect. */
export function applyA11yPrefs(prefs: A11yPrefs): void {
  const root = document.documentElement;
  const filter = a11yFilter(prefs);
  root.classList.toggle("a11y-dyslexia", prefs.dyslexia);
  root.classList.toggle("a11y-color-blind", prefs.colorBlind);
  root.classList.toggle("a11y-links", prefs.links);
  root.classList.toggle("a11y-headings", prefs.headings);
  root.classList.toggle("a11y-hide-images", prefs.hideImages);
  root.classList.toggle("a11y-no-motion", prefs.noMotion);
  root.classList.toggle("a11y-filter", filter !== "");
  for (const size of [1, 2, 3]) root.classList.toggle(`a11y-text-${size}`, prefs.textSize === size);
  if (filter) root.style.setProperty("--a11y-filter", filter);
  else root.style.removeProperty("--a11y-filter");
  if (prefs.noMotion) {
    // CSS cannot pause videos; the QR camera preview is kept running.
    document.querySelectorAll<HTMLVideoElement>("video:not([data-a11y-keep])").forEach((video) => video.pause());
  }
  window.dispatchEvent(new Event(A11Y_CHANGE_EVENT));
}

/** True while the visitor asked to stop animations; timers check it before moving content. */
export function isMotionStopped(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("a11y-no-motion");
}

const BLOCK_SELECTOR = "p,li,h1,h2,h3,h4,h5,h6,a,button,label,td,th,dt,dd,summary,figcaption,blockquote";

/** Collects the visible page text in reading order, split into short pieces for the speech engine. */
export function collectReadableText(root: HTMLElement): string[] {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const lines: string[] = [];
  let lastBlock: Element | null = null;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent?.replace(/\s+/g, " ").trim();
    const parent = node.parentElement;
    if (!text || !parent) continue;
    if (parent.closest("[data-a11y-ui],script,style,noscript,[aria-hidden='true']")) continue;
    if (typeof parent.checkVisibility === "function" && !parent.checkVisibility({ visibilityProperty: true })) continue;
    const block = parent.closest(BLOCK_SELECTOR) ?? parent;
    const last = lines.length - 1;
    if (block === lastBlock && last >= 0) lines[last] = `${lines[last]} ${text}`;
    else lines.push(text);
    lastBlock = block;
  }
  // Long utterances get cut off by some browsers, so keep each piece short.
  const chunks: string[] = [];
  for (const line of lines) {
    let rest = line;
    while (rest.length > 220) {
      const cut = rest.lastIndexOf(" ", 220);
      const at = cut > 60 ? cut : 220;
      chunks.push(rest.slice(0, at));
      rest = rest.slice(at).trim();
    }
    if (rest) chunks.push(rest);
  }
  return chunks;
}
