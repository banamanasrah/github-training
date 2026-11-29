
function Shelf({ books }) {
  return (
    <section className="w-full">
      <div className="flex w-full items-end justify-center gap-2 overflow-x-auto pb-2">
        {books.map((book) => (
          <div
            key={book.id}
            className={`spine ${book.font} shrink-0`}
            data-tone={book.tone}
            style={{
              width: `${book.width}px`,
              height: `${book.height}px`,
            }}
          >
            <span className="spine-text">
              {book.title}
            </span>
          </div>
        ))}
      </div>

      <div className="shelf-board h-8 w-full" />
    </section>
  );
}

export default Shelf;

