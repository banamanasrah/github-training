
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.js";
import SearchBookModal from "./SearchBookModal.jsx";
import { ThemeContext } from "../../context/ThemeContext.jsx";

function Hero({ books, onBookAdded }) {
    const { isAuthenticated } = useContext(AuthContext);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const { theme } = useContext(ThemeContext);

    const pinkButton =
        "pill border-transparent bg-lamp px-8 py-3 text-base text-lamp-foreground hover:opacity-90";

    return (
       <section className="flex flex-col items-center justify-center gap-6 pt-28 pb-4 text-center">

            {theme === "theme-light" ? (
                <img
                    src="src/assets/the-shelf-logo.png"
                    alt="The Shelf"
                    className="pointer-events-none absolute left-1/2 top-6 hidden w-64 -translate-x-1/2 object-contain lg:block"
                />
            ) : (
                <p className="pointer-events-none absolute left-1/2 top-6 hidden -translate-x-1/2 font-serif text-3xl italic lg:block">
                    The Shelf
                </p>
            )}

<h1 className="heading-display not-italic text-6xl leading-none md:text-8xl">
    Your Book Corner
</h1>
            <p className="max-w-md font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-muted-foreground">
                Build your personal book collection,
                discover new reads, and share recommendations
                with fellow book lovers.
            </p>

            <p className="meta-volume">
                You have <span className="font-bold">{books.length}</span> books
            </p>

            {isAuthenticated ? (
                <button
                    className={pinkButton}
                    type="button"
                    onClick={() => setIsSearchOpen(true)}
                >
                    Search for a Book
                </button>
            ) : (
                <Link className="pill px-8 py-3 text-base" to="/login">
                    Log In
                </Link>
            )}

            {isSearchOpen && (
                <SearchBookModal
                    onClose={() => setIsSearchOpen(false)}
                    onBookAdded={onBookAdded}
                />
            )}
        </section>
    );
}

export default Hero;
