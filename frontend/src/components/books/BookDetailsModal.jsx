
import { useEffect, useState } from "react";

function BookDetailsModal({ book, onClose, onRemove, onStatusChange }) {
    const [showStatusOptions, setShowStatusOptions] = useState(false);

    useEffect(() => {
        setShowStatusOptions(false);
    }, [book]);

    if (!book) return null;

    const handleRemove = async () => {
        const success = await onRemove(book.id);

        if (success) {
            onClose();
        }
    };

    const handleStatusSelect = async (newStatus) => {
        const success = await onStatusChange(book.id, newStatus);

        if (success) {
            onClose();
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
                aria-labelledby="book-modal-title"
                className="relative flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-2xl"
                onClick={(event) => {
                    setShowStatusOptions(false);
                    event.stopPropagation();
                }}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close book details"
                    className="absolute right-4 top-4 z-10 rounded-full p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                    ✕
                </button>

                {/* Scrollable info area */}
                <div className="min-h-0 flex-1 overflow-y-auto p-4 pr-12">
                    <div className="flex gap-5">
                        {book.coverUrl && (
                            <img
                                src={book.coverUrl}
                                alt={`Cover of ${book.title}`}
                                className="h-44 w-30 flex-none rounded object-cover"
                                style={{ boxShadow: "var(--shadow-book)" }}
                            />
                        )}

                        <div className="min-w-0 flex-1">
                            <h2
                                id="book-modal-title"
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

                            <p>Status: {book.status}</p>

                            {typeof book.rating === "number" && (
                                <p>Rating: {book.rating} / 5</p>
                            )}

                            {typeof book.ratingsCount === "number" && (
                                <p>Ratings: {book.ratingsCount}</p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border px-4 pt-4 pb-1">

                   
                    <div
                        className="relative"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="rounded-full bg-lamp px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-lamp-foreground"
                            onClick={() => setShowStatusOptions(!showStatusOptions)}
                            aria-expanded={showStatusOptions}
                        >
                            Change status
                        </button>

                        {showStatusOptions && (
                            <div className="absolute bottom-full left-0 z-20 mb-2 w-48 overflow-hidden rounded-xl border border-border bg-card shadow-xl">
                                {["WANT_TO_READ", "READING", "READ"].map((status) => (
                                    <button
                                        key={status}
                                        type="button"
                                        onClick={() => handleStatusSelect(status)}
                                        className="block w-full px-4 py-3 text-left font-mono text-xs uppercase tracking-wider transition hover:bg-muted"
                                    >
                                        {status.replaceAll("_", " ")}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Remove book */}
                    <button
                        type="button"
                        className="rounded-full border border-destructive px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-destructive"
                        onClick={handleRemove}
                    >
                        Remove book
                    </button>

                </div>
            </div>
        </div>
    );
}

export default BookDetailsModal;
