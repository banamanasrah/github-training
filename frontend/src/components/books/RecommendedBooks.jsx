
import Shelf from "./Shelf.jsx";
import { recommendedBooks } from "./booksData.js";

function RecommendedBooks() {
  return (
    <section className="w-full px-6 pt-12 pb-16">

      {/* Heading */}
      <div className="mb-8 text-center">
        <h2 className="heading-display text-3xl md:text-4xl">
          Recommended Books
        </h2>

        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Discover your next favorite read
        </p>
      </div>

      {/* Search bar */}
      <div className="mb-10 flex justify-center">
        <input
          type="text"
          placeholder="Search for books..."
          className="w-full max-w-md rounded-full border border-border bg-background px-5 py-3 text-sm text-foreground outline-none transition focus:border-primary"
        />
      </div>

      {/* Recommended books shelf */}
      <Shelf books={recommendedBooks} />

    </section>
  );
}

export default RecommendedBooks;
