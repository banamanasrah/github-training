import { useState } from "react";
import Shelf from "./Shelf.jsx";
import BookDetailsModal from "./BookDetailsModal.jsx";

function ReadingList({ arrayOfBooks = [], loading = false, error = "",onRemove,onStatusChange }) {
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [selectedBook, setSelectedBook] = useState(null);

  const filteredBooks = arrayOfBooks.filter((book) => {
    if (selectedFilter === "ALL") {
      return true;
    }

    return selectedFilter === book.status;
  });

   return (
    <section className="w-full">
     <div className="w-full pl-6 pr-3 pt-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="heading-display not-italic text-5xl font-semibold">
    My Reading List
</h2>     
          <div className="flex flex-wrap gap-3">
            {["ALL", "WANT_TO_READ", "READING", "READ"].map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                data-active={selectedFilter === filter}
                className="chip px-5 py-2.5 text-xs"
              >
                {filter.replaceAll("_", " ")}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <p className="py-8 text-center text-muted-foreground">
            Loading your reading list...
          </p>
        )}

        {!loading && error && (
          <p role="alert" className="py-8 text-center text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && filteredBooks.length === 0 && (
          <p className="py-8 text-center text-muted-foreground">
            Your reading list is empty.
          </p>
        )}
      </div>

      {/* Shelf is outside the max-width container, so it uses the full page width */}
      {!loading && !error && filteredBooks.length > 0 && (
        <div className="w-full px-6 pb-12">
          <Shelf
            books={filteredBooks}
            onBookClick={setSelectedBook}
          />
        </div>
      )}

      <BookDetailsModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
        onRemove={onRemove}
        onStatusChange={onStatusChange}
      />
    </section>
  );
}

export default ReadingList;