import { useLocation } from "react-router-dom";
import Hero from "../components/profile/Hero";
import FloatingAuthBar from "../components/profile/FloatingAuthBar";
import ReadingList from "../components/books/ReadingList";
import RecommendedBooks from "../components/books/RecommendedBooks";

function ProfilePage() {

    const location = useLocation();
    const message = location.state?.message ?? "";
   
    return (
        <div className="min-h-screen bg-background text-foreground">

            <FloatingAuthBar />
           
            {message && <p role="status" className="pt-20 text-center text-sm">
                {message}
            </p>}

            <div className="mx-auto max-w-5xl px-6">
                <Hero />
            </div>
            <ReadingList />

            <RecommendedBooks />
        </div>
    );
}

export default ProfilePage;