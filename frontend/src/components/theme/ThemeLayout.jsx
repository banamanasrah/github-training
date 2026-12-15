
import { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext.jsx";
import ThemesSwitcher from "./ThemesSwitcher.jsx";

function ThemeLayout({ children }) {
    const { theme } = useContext(ThemeContext);
    const { pathname } = useLocation();

    useEffect(() => {
        const root = document.documentElement;

        root.classList.remove(
            "theme-classic",
            "theme-light-classic",
            "theme-rose",
            "theme-light",
            "dark"
        );

        root.classList.add(theme);
    }, [theme]);

    return (
        <>
            {pathname === "/settings" && <ThemesSwitcher />}
            {children}
        </>
    );
}

export default ThemeLayout;
