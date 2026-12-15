
import { useState, useEffect } from "react";
import {
    searchBooks,
    addBookToReadingList
} from "../../services/bookService.js";

function SearchBookModal({ onClose, onBookAdded }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [hasSearched, setHasSearched] = useState(false);
    const [addingBookKey, setAddingBookKey] = useState(null);

    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            setLoading(false);
            setError("");
            setHasSearched(false);
            return;
        }

        let active = true;

        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                setError("");

                const data = await searchBooks(query);

                if (active) {
                    setResults(data);
                    setHasSearched(true);
                }
            } catch {
                if (active) {
                    setError("Unable to search for books. Please try again.");
                    setResults([]);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }, 400);

        return () => {
            active = false;
            clearTimeout(timer);
        };
        
    }, [query]);

    const handleAddBook = async (book) => {
        try {
            setAddingBookKey(book.openLibraryKey);
            setError("");

            const response = await addBookToReadingList(
                book,
                "WANT_TO_READ"
            );

            if (response.alreadyExists) {
                setError("This book is already in your reading list.");
                return;
            }

            onBookAdded(response);
            onClose();

        } catch (err) {
            console.error("Failed to add book:", err);
            setError("Unable to add this book. Please try again.");
        } finally {
            setAddingBookKey(null);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="search-title"
                className="relative w-full max-w-xl rounded-[1.25rem] border border-hairline bg-card p-8 text-card-foreground"
                style={{ boxShadow: "var(--card-shadow)" }}
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close search"
                    className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                    ✕
                </button>

                <p className="meta-label mb-2 text-muted-foreground">
                    The Shelf
                </p>

                <h2
                    id="search-title"
                    className="heading-display mb-6 text-4xl leading-none"
                >
                    Find Your Next Read
                </h2>

                <label
                    htmlFor="book-search"
                    className="meta-label mb-2 block text-foreground"
                >
                    Title or author
                </label>

                <input
                    id="book-search"
                    name="book-search"
                    type="search"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Enter a book title..."
                    className="h-12 w-full rounded-full border bg-[var(--search-field)] border-[var(--search-field-border)] px-5 font-title text-lg italic text-foreground outline-none transition placeholder:text-muted-foreground focus:border-lamp focus:ring-[3px] focus:ring-lamp/25"
                />

                {loading && (
                    <p className="meta-label mt-4 text-muted-foreground">
                        Searching...
                    </p>
                )}

                {error && (
                    <p role="alert" className="auth-message auth-error mt-4">
                        {error}
                    </p>
                )}

                {!loading && !error && hasSearched && results.length === 0 && (
                    <p className="meta-label mt-4 text-muted-foreground">
                        No books found
                    </p>
                )}

                {results.length > 0 && (
                    <ul
                        className="shelf-scroll mt-3 max-h-[45vh] space-y-1 overflow-y-auto rounded-2xl border bg-[var(--search-field)] border-[var(--search-field-border)] p-2"
                        role="listbox"
                        aria-label="Search results"
                    >
                        {results.map((book) => (
                            <li key={book.openLibraryKey}>
                                <button
                                    type="button"
                                    disabled={addingBookKey !== null}
                                    onClick={() => handleAddBook(book)}
                                    className="flex w-full cursor-pointer items-center gap-4 rounded-xl p-2 text-left transition hover:bg-accent disabled:cursor-wait disabled:opacity-60"
                                >
                                    {book.coverUrl ? (
                                        <img
                                            src={book.coverUrl}
                                            alt={book.title}
                                            className="h-20 w-14 flex-none rounded object-cover"
                                            style={{ boxShadow: "var(--shadow-book)" }}
                                        />
                                    ) : (
                                        <div className="meta-label flex h-20 w-14 flex-none items-center justify-center rounded bg-muted text-center text-muted-foreground">
                                            No cover
                                        </div>
                                    )}

                                    <div className="min-w-0">
                                        <h3 className="truncate font-title text-lg font-semibold leading-tight">
                                            {book.title}
                                        </h3>

                                        <p className="meta-label mt-1 truncate text-muted-foreground">
                                            {book.author || "Unknown author"}
                                        </p>

                                        {addingBookKey === book.openLibraryKey && (
                                            <p className="meta-label mt-1 text-muted-foreground">
                                                Adding...
                                            </p>
                                        )}
                                    </div>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default SearchBookModal;
