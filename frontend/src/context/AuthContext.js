// AuthContext is the context object that we'll use to share authentication
// information across components.
// Kept in its own file so Vite's Fast Refresh can hot-reload AuthProvider.jsx
import { createContext } from "react";

export const AuthContext = createContext();
export const ThemeContext = createContext();
export default AuthContext;
