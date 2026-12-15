import { Moon, Sun } from "../icons";
import IconButton from "../primitives/IconButton";
import { useTheme } from "./useTheme";

const ThemeToggle = ({ size = "md" }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <IconButton
      variant="ghost"
      size={size}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggleTheme}
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </IconButton>
  );
};

export default ThemeToggle;
