import { useState } from "react";
import { createPortal } from "react-dom";

const TOOLTIP_WIDTH = 288;

function Shelf({ books, onBookClick }) {
  const [tip, setTip] = useState(null);

  const showTip = (book, element) => {
    const rect = element.getBoundingClientRect();
    const half = TOOLTIP_WIDTH / 2 + 8;


    const left = Math.min(
      Math.max(rect.left + rect.width / 2, half),
      window.innerWidth - half
    );

   
    const below = rect.top < 280;

    setTip({
      book,
      left,
      top: below ? rect.bottom + 8 : rect.top - 8,
      below,
    });
  };

  const hideTip = () => setTip(null);

  return (
    <section className="w-full">
      <div
        className="books-row no-scrollbar flex w-full items-end justify-center gap-2 overflow-x-auto overflow-y-hidden pt-10 pb-2"
        onScroll={hideTip}
      >

        {books.map((book) => (
          <div
            key={book.id}
            className="book-slot group relative shrink-0"
            onMouseEnter={(event) => showTip(book, event.currentTarget)}
            onMouseLeave={hideTip}
            onFocus={(event) => showTip(book, event.currentTarget)}
            onBlur={hideTip}
          >
          
            <div
                className={`book-3d spine ${book.font} flex items-center justify-center overflow-hidden`}
                data-tone={book.tone}
                tabIndex={0}
                role="button"
                aria-haspopup="dialog"
                aria-label={`View details for ${book.title}`}
                onClick={() => onBookClick(book)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onBookClick(book);
                  }
                }}
                aria-describedby={
                  tip?.book.id === book.id ? `book-tooltip-${book.id}` : undefined
                }
                style={{
                  width: `${book.width}px`,
                  height: `${book.height}px`,
                  backgroundImage: book.coverUrl
                    ? `url(${book.coverUrl})`
                    : undefined,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
              <span
                className="spine-text overflow-hidden text-ellipsis"
                style={{
                  fontSize: `${Math.round(book.width * 0.28)}px`,
                  maxHeight: "92%",
                  lineHeight: 1.1,
                  textShadow: book.coverUrl
                    ? "0 1px 3px rgba(0,0,0,0.85)"
                    : undefined,
                }}
              >
                {book.title}
              </span>

             
              <div className="book-edge" />
            </div>
          </div>
        ))}

      </div>

     
      <div className="shelf-board h-8 w-full shadow-[0_8px_12px_-4px_rgba(0,0,0,0.45)]" />

   
      {tip &&
        createPortal(
          <div
            id={`book-tooltip-${tip.book.id}`}
            role="tooltip"
            className="pointer-events-none fixed z-[200] w-72 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-xl"
            style={{
              left: `${tip.left}px`,
              top: `${tip.top}px`,
              transform: tip.below ? "translateX(-50%)" : "translate(-50%, -100%)",
            }}
          >
            
            <h3 className="mb-3 font-serif text-xl font-semibold leading-snug">
              {tip.book.title}
            </h3>

          
            {tip.book.genres?.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {tip.book.genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-border bg-muted px-3 py-1 font-mono text-[10px] text-muted-foreground"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}

                       
            {tip.book.status && (
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Status:{" "}
                <span className="text-foreground">
                  {tip.book.status}
                </span>
              </p>
            )}

            
            {tip.book.recommenderName && (
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                From:{" "}
                <span className="text-foreground">
                  {tip.book.recommenderName}
                </span>
              </p>
            )}

            
            {typeof tip.book.rating === "number" && (
              <p className="font-mono text-sm text-foreground">
                <span className="mr-1">★</span>
                {tip.book.rating} / 5
              </p>
            )}

           
            {typeof tip.book.ratingsCount === "number" && (
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {new Intl.NumberFormat("en", {
                  notation: "compact",
                }).format(tip.book.ratingsCount)}{" "}
                ratings
              </p>
            )}
          </div>,
          document.body
        )}
    </section>
  );
}

export default Shelf;