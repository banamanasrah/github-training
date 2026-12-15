function SearchBar({ value, onChange }) {
    return (
        <input
            type="search"
            aria-label="Search for a book"
            autoComplete="off"
            spellCheck={false}
            placeholder="Search for a book title..."
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="h-12 w-full max-w-xl rounded-full border border-[var(--search-field-border)] bg-[var(--search-field)] px-5 font-title text-lg italic text-foreground outline-none transition placeholder:text-muted-foreground focus:border-lamp focus:ring-[3px] focus:ring-lamp/25"
        />
    );
}

export default SearchBar;