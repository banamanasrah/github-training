
import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/books";
const READING_LIST_URL = "http://localhost:8080/api/v1/reading-list";

export const searchBooks = async (query) => {
    const response = await axios.get(`${API_URL}/search`, {
        params: { q: query }
    });

    return response.data;
};

export const addBookToReadingList = async (book, status) => {
    const token = localStorage.getItem("token");

    const response = await axios.post(
        READING_LIST_URL,
        {
            book,
            status
        },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};



export const removeReadingListItem = async (itemId) => {
    const token = localStorage.getItem("token");

    const response = await axios.delete(
        `${READING_LIST_URL}/${itemId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};



export const updatingReadingList = async (itemId, status) => {
    const token = localStorage.getItem("token");

    const response = await axios.patch(
        `${READING_LIST_URL}/${itemId}`,
        { status },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};


export const getReadingList = async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(READING_LIST_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};


const RECOMMENDATIONS_URL = "http://localhost:8080/api/v1/recommendations";


export const recommendBook = async (recipientId, recommenderName, message, book) => {
    const response = await axios.post(RECOMMENDATIONS_URL, {
        recipientId,
        recommenderName,
        message,
        book
    });

    return response.data;
};


export const getRecommendations = async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(RECOMMENDATIONS_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

export const getRecommendationsForUser = async (userId) => {
    const response = await axios.get(`${RECOMMENDATIONS_URL}/user/${userId}`);

    return response.data;
};

