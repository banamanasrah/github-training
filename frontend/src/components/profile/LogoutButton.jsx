
import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.js";

function LogoutButton() {
    const { isAuthenticated, logoutUser } = useContext(AuthContext);
    const { pathname } = useLocation();
    const navigate = useNavigate();

    if (!isAuthenticated || pathname !== "/profile") {
        return null;
    }

    const handleLogout = () => {
        logoutUser();
        navigate("/login", { replace: true });
    };

    return (
        <button
            type="button"
            onClick={handleLogout}
            className="fixed left-6 top-2 z-50 pill px-6 py-3 text-sm shadow-lg"
        >
            Log out
        </button>
    );
}

export default LogoutButton;
