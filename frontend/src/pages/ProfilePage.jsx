import { useLocation } from "react-router-dom";

function ProfilePage() {

    const location = useLocation();
    const message = location.state?.message ?? "";

    return (
        <>
            <h1>Profile Page FOR NOW</h1>

            {message && <p role="status">{message}</p>}
        </>
    );
}

export default ProfilePage;