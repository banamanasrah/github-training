import { useContext, useEffect } from "react";
import { ThemeContext } from "../../context/ThemeContext.jsx";
import ThemesSwitcher from "./ThemesSwitcher.jsx";

function ThemeLayout({ children }) {
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove(
      "theme-classic",
      "theme-rose",
      "theme-light"
    );

    root.classList.add(theme);
  }, [theme]);

  return (
    <>
      <ThemesSwitcher />
      {children}
    </>
  );
}

export default ThemeLayout;