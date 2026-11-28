//communication with your Spring Boot API.
//remember bnbun em al bun that :services/
/*Handles communication with external services, such as sending API requests to my backend.*/


import axios from "axios";


const API_URL = "http://localhost:8080/api/v1/auth";

export const register = async (userData) => {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
};


export const login = async (credentials) => {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
};


export const forgotPassword = async (email) => {
    const response = await axios.post(`${API_URL}/forgot-password`, { email });
    return response.data;
};

export const resetPassword = async (token, newPassword) => {
    const response = await axios.post(`${API_URL}/reset-password`, {
        token,
        newPassword
    });
    return response.data;
};

//remember bana that we most export the functions so i can use it in other folders that will need them.
/*Q: What does Axios return?**

->Axios returns a response object that contains the HTTP response information, including:

- `response.data`: The actual response body (usually JSON).
- `response.status`: The HTTP status code.
- `response.headers`: The response headers.

We use `return response.data` because we only need the data returned in the response body, not the entire response object. */