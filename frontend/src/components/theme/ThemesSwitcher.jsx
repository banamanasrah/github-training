import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext.jsx";

function ThemesSwitcher() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <nav
      aria-label="Theme selection"
      className="fixed left-6 top-6 z-50 flex items-center gap-1 rounded-full border border-border bg-background/90 p-1 shadow-lg backdrop-blur-md"
    >
      <button
        type="button"
        onClick={() => setTheme("theme-classic")}
        className={`rounded-full px-4 py-2 text-xs transition ${
          theme === "theme-classic"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        Classic
      </button>

      <button
        type="button"
        onClick={() => setTheme("theme-rose")}
        className={`rounded-full px-4 py-2 text-xs transition ${
          theme === "theme-rose"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        Rose
      </button>

      <button
        type="button"
        onClick={() => setTheme("theme-light")}
        className={`rounded-full px-4 py-2 text-xs transition ${
          theme === "theme-light"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        Light
      </button>
    </nav>
  );
}

export default ThemesSwitcher;