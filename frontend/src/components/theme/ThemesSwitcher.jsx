
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext.jsx";

function ThemesSwitcher() {
  const { theme, setTheme } = useContext(ThemeContext);

  const themes = [
    { value: "theme-classic", label: "Classic" },
    { value: "theme-light-classic", label: "Light Classic" },
    { value: "theme-rose", label: "Rose" },
    { value: "theme-light", label: "Light Rose" },
  ];

  return (
    <nav
      aria-label="Theme selection"
      className="fixed left-6 top-6 z-50 flex items-center gap-1 rounded-full border border-border bg-background/90 p-1 shadow-lg backdrop-blur-md"
    >
      {themes.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => setTheme(item.value)}
          aria-pressed={theme === item.value}
          className={`rounded-full px-4 py-2 text-xs transition ${
            theme === item.value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}

export default ThemesSwitcher;
