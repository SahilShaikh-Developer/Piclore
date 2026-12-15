import { THEME_STORAGE_KEY, THEMES } from "./themeContext";

export function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return THEMES.includes(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(theme) {
  if (!THEMES.includes(theme)) {
    return;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors (private mode, quota, disabled storage)
  }
}
