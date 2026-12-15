
const SAMPLE_BOOK = {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    score: "94/100",
    tags: ["november", "novel"],
    quote:
        "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    tone: "slate", 
};

const outlined =
    "bg-transparent border-feature-foreground/40 text-feature-foreground hover:bg-feature-foreground/10 hover:border-feature-foreground";
const filled =
    "border-transparent bg-feature-foreground text-feature hover:opacity-90";

function FeaturedBook({ book = SAMPLE_BOOK, onAddToLibrary }) {
    return (
        <section
            aria-labelledby="featured-title"
            className="grid items-center gap-8 rounded-[2rem] bg-feature px-6 py-10 text-feature-foreground md:grid-cols-[1fr_auto] md:gap-12 md:px-12 md:py-12"
        >
            
            <div>
                <p className="meta-label opacity-70">Sample book · Book of the month</p>

                <h2
                    id="featured-title"
                    className="heading-display not-italic mt-3 text-4xl font-black leading-[0.9] tracking-tighter md:text-6xl"
                >
                    {book.title}
                </h2>

                <p className="mt-2 text-base opacity-70">
                    {book.author} · {book.year}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                    <li className={`pill px-4 py-1.5 text-sm normal-case ${filled}`}>
                        {book.score}
                    </li>
                    {book.tags.map((tag) => (
                        <li key={tag} className={`pill px-4 py-1.5 text-sm normal-case ${outlined}`}>
                            {tag}
                        </li>
                    ))}
                </ul>

                <blockquote className="mt-4 max-w-3xl font-sans text-xl leading-snug md:text-2xl">
                    “{book.quote}”
                </blockquote>

                <div className="mt-6 flex flex-wrap gap-3">
                    <button type="button" className={`pill px-6 py-2.5 text-sm normal-case ${filled}`}>
                        Read a sample
                    </button>
                    <button
                        type="button"
                        className={`pill px-6 py-2.5 text-sm normal-case ${outlined}`}
                        onClick={onAddToLibrary}
                    >
                        + My library
                    </button>
                </div>
            </div>

          
            <div
                aria-hidden="true"
                data-tone={book.tone}
                className="book-cover relative mx-auto flex aspect-[3/4] w-40 rotate-3 flex-col justify-between rounded-2xl p-4 md:w-48"
            >
                <span className="font-sans text-xs uppercase tracking-[0.25em]">
                    {book.author}
                </span>

                <span className="heading-display not-italic text-xl leading-tight md:text-2xl">
                    {book.title}
                </span>

                <span className="flex items-end justify-between">
                    <span className="font-sans text-xs">{book.year}</span>
                    <span className="font-sans text-3xl">T</span>
                </span>
            </div>
        </section>
    );
}

export default FeaturedBook;
