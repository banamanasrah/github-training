import { useEffect, useState } from "react";
import Shelf from "./Shelf.jsx";
import RecommendBookModal from "./RecommendBookModal.jsx";
import RecommendedBookDetailsModal from "./RecommendedBookDetailsModal.jsx";
import SearchBar from "../profile/SearchBar.jsx";
import {
  searchBooks,
  recommendBook,
  getRecommendations,
} from "../../services/bookService.js";


const BOOK_SIZE_SCALE = 1.1;

function getBookWidth(pagesCount) {
  const pages = pagesCount ?? 300;

  return Math.min(72, Math.max(56, 54 + pages * 0.018)) * BOOK_SIZE_SCALE;
}

function getBookHeight(pagesCount) {
  const pages = pagesCount ?? 300;

  return Math.min(305, Math.max(250, 240 + pages * 0.07)) * BOOK_SIZE_SCALE;
}


function formatRecommendation(item, index) {
  const bookFonts = ["face-serif", "face-display", "face-grotesk"];
  const bookTones = ["ember", "bone", "moss"];
  const book = item.book ?? {};

  return {
    ...book,
    id: item.id,
    recommenderName: item.recommenderName ?? item.senderName ?? "",
    message: item.message ?? "",
    genres: book.subjects ?? [],
    ratingsCount: book.ratingCount ?? book.ratingsCount,
    font: bookFonts[index % bookFonts.length],
    tone: bookTones[index % bookTones.length],
    width: getBookWidth(book.pagesCount),
    height: getBookHeight(book.pagesCount),
  };
}

function RecommendedBooks({ recipientId }) {
  const [recommendations, setRecommendations] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [bookToRecommend, setBookToRecommend] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const data = await getRecommendations();

        setRecommendations(
          data.map((item, index) => formatRecommendation(item, index))
        );
      } catch (err) {
     
        console.error("Failed to fetch recommendations:", err);
      }
    };

    fetchRecommendations();
  }, []);

  // Search Open Library through the backend.
  useEffect(() => {
    const query = searchQuery.trim();

    if (!query) {
      setSearchResults([]);
      setIsLoading(false);
      setHasSearched(false);
      setError("");
      return;
    }

    let active = true;

    setSearchResults([]);

    const timer = setTimeout(async () => {
      try {
        setIsLoading(true);
        setError("");

        const results = await searchBooks(query);

        if (active) {
          setSearchResults(results);
          setHasSearched(true);
        }
      } catch {
        if (active) {
          setError("Unable to search for books. Please try again.");
          setSearchResults([]);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }, 400);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  
  const handleRecommend = async ({ name, message }) => {
    const response = await recommendBook(
      recipientId,
      name,
      message,
      bookToRecommend
    );

    const saved = response && typeof response === "object" ? response : {};

    const item = {
      id: saved.id ?? `local-${Date.now()}`,
      recommenderName: saved.recommenderName ?? name,
      message: saved.message ?? message,
      book: saved.book ?? bookToRecommend,
    };

    setRecommendations((current) => [
      ...current,
      formatRecommendation(item, current.length),
    ]);

    setBookToRecommend(null);
    setSearchQuery("");
  };

  return (
    <section className="w-full px-6 pt-12 pb-16">
      <div className="mb-8 text-center">
      <h2 className="heading-display not-italic text-5xl font-semibold">
  Recommended Books Shelf
</h2>

        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Recommend a book to me and share the love of reading
        </p>
      </div>

      <div className="mb-6 flex justify-center">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      {searchQuery.trim() && (
        <div className="mx-auto mb-10 max-w-xl">
          {isLoading && (
            <p className="meta-label text-center text-muted-foreground">
              Searching...
            </p>
          )}

          {error && (
            <p role="alert" className="auth-message auth-error text-center">
              {error}
            </p>
          )}

          {!isLoading && !error && hasSearched && searchResults.length === 0 && (
            <p className="meta-label text-center text-muted-foreground">
              No books found
            </p>
          )}

          {!isLoading && !error && searchResults.length > 0 && (
            <ul
              className="shelf-scroll max-h-[45vh] space-y-1 overflow-y-auto rounded-2xl border bg-[var(--search-field)] border-[var(--search-field-border)] p-2"
              aria-label="Search results"
            >
              {searchResults.map((book) => (
                <li key={book.openLibraryKey}>
                  <button
                    type="button"
                    onClick={() => setBookToRecommend(book)}
                    className="flex w-full cursor-pointer items-center gap-4 rounded-xl p-2 text-left transition hover:bg-accent"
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
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {recommendations.length > 0 ? (
        <Shelf books={recommendations} onBookClick={setSelectedBook} />
      ) : (
        <p className="py-8 text-center text-muted-foreground">
          No recommendations yet.
        </p>
      )}

      {bookToRecommend && (
        <RecommendBookModal
          book={bookToRecommend}
          onClose={() => setBookToRecommend(null)}
          onSubmit={handleRecommend}
        />
      )}

      <RecommendedBookDetailsModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </section>
  );
}

export default RecommendedBooks;