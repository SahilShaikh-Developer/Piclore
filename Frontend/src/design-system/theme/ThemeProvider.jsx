import { useCallback, useEffect, useMemo, useState } from "react";
import { DEFAULT_THEME, THEMES, ThemeContext } from "./themeContext";
import { readStoredTheme, writeStoredTheme } from "./themeStorage";

function getInitialTheme() {
  if (typeof document !== "undefined") {
    const rootTheme = document.documentElement.dataset.theme;
    if (THEMES.includes(rootTheme)) {
      return rootTheme;
    }
  }

  return readStoredTheme() ?? DEFAULT_THEME;
}

const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(getInitialTheme);

  const setTheme = useCallback((next) => {
    if (!THEMES.includes(next)) {
      return;
    }

    setThemeState(next);
    writeStoredTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next = current === "dark" ? "light" : "dark";
      writeStoredTheme(next);
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const bg = getComputedStyle(document.documentElement)
      .getPropertyValue("--ds-color-bg")
      .trim();

    if (bg) {
      const metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (metaThemeColor) {
        metaThemeColor.setAttribute("content", bg);
      }
    }
  }, [theme]);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;
