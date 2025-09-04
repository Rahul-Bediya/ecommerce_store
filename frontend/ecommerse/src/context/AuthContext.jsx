import React, { createContext, useContext, useState } from 'react';
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);
export default function AuthProvider({ children }) {
    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem('user') || 'null'));
    const login = (u, token) => {
        setUser(u);
        localStorage.setItem('user', JSON.stringify(u));
        localStorage.setItem('token', token);
    };
    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');

    };
    return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
    
}