
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import Hero from "../components/profile/Hero";
import FloatingAuthBar from "../components/profile/FloatingAuthBar";
import LogoutButton from "../components/profile/LogoutButton";
import ReadingList from "../components/books/ReadingList";
import RecommendedBooks from "../components/books/RecommendedBooks";
import FeaturedBook from "../components/profile/FeaturedBook";

import {
    getReadingList,
    removeReadingListItem,
    updatingReadingList
} from "../services/bookService.js";

const BOOK_SIZE_SCALE = 1.1;

// Estimate book width using its page count.
function getBookWidth(pagesCount) {
    const pages = pagesCount ?? 300;

    return Math.min(72, Math.max(56, 54 + pages * 0.018)) * BOOK_SIZE_SCALE;
}

// Estimate book height using its page count.
function getBookHeight(pagesCount) {
    const pages = pagesCount ?? 300;

    return Math.min(305, Math.max(250, 240 + pages * 0.07)) * BOOK_SIZE_SCALE;
}

// Format a backend readinglist item for the Shelf component.
function formatBook(item, index) {
    const bookFonts = ["face-serif", "face-display", "face-grotesk"];
    const bookTones = ["ember", "bone", "moss"];

    return {
        ...item.book,
        id: item.id,
        status: item.status,
        genres: item.book.subjects ?? [],
        ratingsCount: item.book.ratingCount ?? item.book.ratingsCount,
        font: bookFonts[index % bookFonts.length],
        tone: bookTones[index % bookTones.length],
        width: getBookWidth(item.book.pagesCount),
        height: getBookHeight(item.book.pagesCount),
    };
}

function ProfilePage() {
    const location = useLocation();
    const message = location.state?.message ?? "";

    const [showMessage, setShowMessage] = useState(true);

    const [arrayOfBooks, setArrayOfBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Hide the success message after 3 seconds.
    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => {
            setShowMessage(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [message]);

   
    useEffect(() => {
        const fetchReadingList = async () => {
            try {
                setLoading(true);
                setError("");

                const readingList = await getReadingList();

                const formattedBooks = readingList.map((item, index) =>
                    formatBook(item, index)
                );

                setArrayOfBooks(formattedBooks);
            } catch (err) {
                console.error("Failed to fetch reading list:", err);
                setError("Unable to load your reading list.");
            } finally {
                setLoading(false);
            }
        };

        fetchReadingList();
    }, []);

   
    const handleBookAdded = (response) => {
        if (response.alreadyExists || !response.item) {
            return;
        }

        setArrayOfBooks((currentBooks) => [
            ...currentBooks,
            formatBook(response.item, currentBooks.length),
        ]);
    };

    const handleRemoveBook = async (itemId) => {
        try {
            await removeReadingListItem(itemId);

            setArrayOfBooks((currentBooks) =>
                currentBooks.filter((book) => book.id !== itemId)
            );

            return true;
        } catch (err) {
            console.error("Failed to remove book:", err);
            return false;
        }
    };

    const handleStatusChange = async (itemId, newStatus) => {
        try {
            await updatingReadingList(itemId, newStatus);

            setArrayOfBooks((currentBooks) =>
                currentBooks.map((book) =>
                    book.id === itemId
                        ? { ...book, status: newStatus }
                        : book
                )
            );

            return true;
        } catch (err) {
            console.error("Failed to update book status:", err);
            return false;
        }
    };

    return (
        <div className="relative min-h-screen bg-background text-foreground">
            <LogoutButton />
            <FloatingAuthBar />

            {message && showMessage && (
                <p role="status" className="pt-20 text-center text-sm">
                    {message}
                </p>
            )}

            <div className="mx-auto max-w-5xl px-6">
                <Hero
                    books={arrayOfBooks}
                    onBookAdded={handleBookAdded}
                />
            </div>

            <ReadingList
                arrayOfBooks={arrayOfBooks}
                loading={loading}
                error={error}
                onRemove={handleRemoveBook}
                onStatusChange={handleStatusChange}
            />

            <RecommendedBooks recipientId={652} />

            <div className="mx-auto max-w-7xl px-6 pb-24">
                <FeaturedBook />
            </div>
        </div>
    );
}

export default ProfilePage;
