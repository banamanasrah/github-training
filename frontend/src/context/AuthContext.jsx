

import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext.js";

import {
  login as loginRequest,
  register as registerRequest,
  resetPassword as resetPasswordRequest,
  forgotPassword as forgotPasswordRequest,
} from "../services/authService";

export const AuthProvider = ({ children }) => {

  
  const [token, setToken] = useState(() =>
    localStorage.getItem("token")
  );

  // Check whether the user is authenticated
  const isAuthenticated = Boolean(token);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

 
  const loginUser = async (credentials) => {
    const loginResponseData = await loginRequest(credentials);
    setToken(loginResponseData.token);
    return loginResponseData;
  };

 
  const logoutUser = () => {
    setToken(null);
  };


  const registerUser = async (userData) => {
    const registerResponse = await registerRequest(userData);
    setToken(registerResponse.token);
    return registerResponse;
  };

  
  const forgotPasswordUser = async (email) => {
    const response = await forgotPasswordRequest(email);
    return response;
  };

 
  const resetPasswordUser = async (resetToken, newPassword) => {
    const response = await resetPasswordRequest(resetToken, newPassword);
    return response;
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated,
        loginUser,
        registerUser,
        logoutUser,
        resetPasswordUser,
        forgotPasswordUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};




