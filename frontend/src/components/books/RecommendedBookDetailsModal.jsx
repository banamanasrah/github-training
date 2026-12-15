function RecommendedBookDetailsModal({ book, onClose }) {
    if (!book) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="recommended-modal-title"
                className="relative flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close book details"
                    className="absolute right-4 top-4 z-10 rounded-full p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                    ✕
                </button>

               
                <div className="min-h-0 flex-1 overflow-y-auto p-4 pr-12">
                    <div className="flex gap-5">
                        {book.coverUrl && (
                            <img
                                src={book.coverUrl}
                                alt={`Cover of ${book.title}`}
                                className="h-44 w-[7.5rem] flex-none rounded object-cover"
                                style={{ boxShadow: "var(--shadow-book)" }}
                            />
                        )}

                        <div className="min-w-0 flex-1">
                            <h2
                                id="recommended-modal-title"
                                className="mb-4 break-words font-serif text-2xl font-semibold"
                            >
                                {book.title}
                            </h2>

                            {book.genres?.length > 0 && (
                                <div className="mb-4 flex flex-wrap gap-2">
                                    {book.genres.map((genre) => (
                                        <span key={genre}>{genre}</span>
                                    ))}
                                </div>
                            )}

                            {typeof book.rating === "number" && (
                                <p>Rating: {book.rating} / 5</p>
                            )}

                            {typeof book.ratingsCount === "number" && (
                                <p>Ratings: {book.ratingsCount}</p>
                            )}
                        </div>
                    </div>

                   
                    <div className="mt-6 rounded-xl border border-border bg-muted p-4">
                        <p className="meta-label text-muted-foreground">
                            Recommended by
                        </p>

                        <p className="mt-1 break-words font-serif text-xl font-semibold">
                            {book.recommenderName || "Anonymous"}
                        </p>

                        {book.message && (
                            <p className="mt-3 whitespace-pre-wrap break-words">
                                {book.message}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RecommendedBookDetailsModal;