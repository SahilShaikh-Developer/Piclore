import { createContext } from "react";

export const THEME_STORAGE_KEY = "piclore-theme";
export const THEMES = ["dark", "light"];
export const DEFAULT_THEME = "dark";

export const ThemeContext = createContext(null);
