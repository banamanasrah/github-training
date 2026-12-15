import { useState } from "react";

const fieldClass =
    "w-full border border-[var(--search-field-border)] bg-[var(--search-field)] px-5 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-lamp focus:ring-[3px] focus:ring-lamp/25";

function RecommendBookModal({ book, onClose, onSubmit }) {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    if (!book) return null;

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!name.trim()) {
            setError("Please enter your name.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            await onSubmit({
                name: name.trim(),
                message: message.trim(),
            });
        } catch (err) {
            console.error("Failed to send recommendation:", err);
            setError("Unable to send the recommendation. Please try again.");
        } finally {
            setSaving(false);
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
                aria-labelledby="recommend-modal-title"
                className="relative flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close recommendation"
                    className="absolute right-4 top-4 z-10 rounded-full p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                    ✕
                </button>

                <form
                    onSubmit={handleSubmit}
                    className="flex min-h-0 flex-1 flex-col"
                >
                    {/* Scrollable area */}
                    <div className="min-h-0 flex-1 overflow-y-auto p-4 pr-12">
                        <div className="mb-6 flex gap-5">
                            {book.coverUrl && (
                                <img
                                    src={book.coverUrl}
                                    alt={`Cover of ${book.title}`}
                                    className="h-36 w-[6.5rem] flex-none rounded object-cover"
                                    style={{ boxShadow: "var(--shadow-book)" }}
                                />
                            )}

                            <div className="min-w-0 flex-1">
                                <p className="meta-label mb-2 text-muted-foreground">
                                    Recommend this book
                                </p>

                                <h2
                                    id="recommend-modal-title"
                                    className="break-words font-serif text-2xl font-semibold"
                                >
                                    {book.title}
                                </h2>

                                <p className="meta-label mt-2 text-muted-foreground">
                                    {book.author || "Unknown author"}
                                </p>
                            </div>
                        </div>

                        <label
                            htmlFor="recommender-name"
                            className="meta-label mb-2 block text-foreground"
                        >
                            Your name
                        </label>

                        <input
                            id="recommender-name"
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            maxLength={60}
                            autoComplete="off"
                            placeholder="Enter your name..."
                            className={`${fieldClass} mb-5 h-12 rounded-full font-title text-lg italic`}
                        />

                        <label
                            htmlFor="recommender-message"
                            className="meta-label mb-2 block text-foreground"
                        >
                            Message (optional)
                        </label>

                        <textarea
                            id="recommender-message"
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            maxLength={500}
                            rows={4}
                            placeholder="Why do you recommend it?"
                            className={`${fieldClass} resize-none rounded-2xl py-3 font-title text-lg italic`}
                        />

                        {error && (
                            <p role="alert" className="auth-message auth-error mt-4">
                                {error}
                            </p>
                        )}
                    </div>

                    
                    <div className="flex shrink-0 justify-center border-t border-border px-4 pt-4 pb-1">
                        <button
                            type="submit"
                            disabled={saving}
                            className="rounded-full bg-lamp px-8 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-lamp-foreground transition hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
                        >
                            {saving ? "Sending..." : "Recommend"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default RecommendBookModal;