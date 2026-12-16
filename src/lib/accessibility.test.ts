import { describe, expect, it } from "vitest";
import { DEFAULT_A11Y_PREFS, A11Y_STORAGE_KEY, applyA11yPrefs, loadA11yPrefs, saveA11yPrefs, isMotionStopped, a11yFilter, hasActiveA11yPrefs, parseA11yPrefs } from "./accessibility";

describe("accessibility preferences", () => {
  it("falls back to everything off for missing or broken saved data", () => {
    expect(parseA11yPrefs(null)).toEqual(DEFAULT_A11Y_PREFS);
    expect(parseA11yPrefs("{not json")).toEqual(DEFAULT_A11Y_PREFS);
    expect(parseA11yPrefs('{"contrast":9,"textSize":-1,"links":"yes"}')).toEqual(DEFAULT_A11Y_PREFS);
  });

  it("restores saved choices", () => {
    const saved = { ...DEFAULT_A11Y_PREFS, dyslexia: true, contrast: 2 as const, textSize: 3 as const };
    expect(parseA11yPrefs(JSON.stringify(saved))).toEqual(saved);
    expect(hasActiveA11yPrefs(saved)).toBe(true);
    expect(hasActiveA11yPrefs(DEFAULT_A11Y_PREFS)).toBe(false);
  });

  it("combines contrast and colour options into one filter", () => {
    expect(a11yFilter(DEFAULT_A11Y_PREFS)).toBe("");
    expect(a11yFilter({ ...DEFAULT_A11Y_PREFS, contrast: 1, colorBlind: true })).toBe("contrast(1.35) saturate(1.5)");
    expect(a11yFilter({ ...DEFAULT_A11Y_PREFS, contrast: 2 })).toBe("contrast(1.35) grayscale(1)");
  });

  it("persists preferences for future visits and clears them on reset", () => {
    const prefs = { ...DEFAULT_A11Y_PREFS, textSize: 3 as const };
    saveA11yPrefs(prefs);
    expect(loadA11yPrefs().textSize).toBe(3);
    saveA11yPrefs(DEFAULT_A11Y_PREFS);
    expect(localStorage.getItem(A11Y_STORAGE_KEY)).toBeNull();
  });

  it("stops timed movement until the preference is reset", () => {
    applyA11yPrefs({ ...DEFAULT_A11Y_PREFS, noMotion: true });
    expect(isMotionStopped()).toBe(true);
    applyA11yPrefs(DEFAULT_A11Y_PREFS);
    expect(isMotionStopped()).toBe(false);
  });
});
