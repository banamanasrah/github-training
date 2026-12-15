

import { useState } from "react";
import { ThemeContext } from "./AuthContext.js";

export { ThemeContext };

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("theme-light-classic");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
