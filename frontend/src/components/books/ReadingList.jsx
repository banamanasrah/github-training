
import Shelf from "./Shelf.jsx";
import { books as myBooks} from "./booksData.js";


function ReadingList() {
  return (
   <section className="w-full px-6 pt-8 pb-16">
      {/* Heading */}
      <div className="mb-8 text-center">
        <h2 className="heading-display text-3xl md:text-4xl">
          My Reading List
        </h2>

        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Your personal collection
        </p>
      </div>
    {/* Filters */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
        <button className="pill px-5 py-2 text-sm" type="button">
          All
        </button>

        <button
          className="pill px-5 py-2 text-sm"
          type="button"
        >
          Want to Read
        </button>

        <button
          className="pill px-5 py-2 text-sm"
          type="button"
        >
          Reading
        </button>

        <button
          className="pill px-5 py-2 text-sm"
          type="button"
        >
          Read
        </button>
      </div>

      {/* Bookshelf */}
      <Shelf books={myBooks} />
    </section>
  );
}

export default ReadingList;