import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.js";

const linkClass = "px-3 hover:underline";
const pinkButton =
    "pill border-transparent bg-lamp px-6 py-3 text-xs text-lamp-foreground hover:opacity-90";

function FloatingAuthBar() {
    const { isAuthenticated } = useContext(AuthContext);

    return (
        <nav
            aria-label="Account"
            className="floating-pill floating-pill--top gap-4 px-3 py-2 text-xs"
        >
            {isAuthenticated ? (
                <>
                    <Link to="/profile" className={linkClass}>My profile</Link>
                    <Link to="/settings" className={pinkButton}>Settings</Link>
                </>
            ) : (
                <>
                    <Link to="/login" className={linkClass}>Sign in</Link>
                    <Link to="/register" className={pinkButton}>Create your own library</Link>
                </>
            )}
        </nav>
    );
}

export default FloatingAuthBar;