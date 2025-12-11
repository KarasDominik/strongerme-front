import React, {createContext, useState, useContext, useEffect} from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUser({
                    username: decoded.sub,
                    role: decoded.role
                });
            } catch (error) {
                console.error('Błąd dekodowania tokenu:', error);
                localStorage.removeItem('token');
            }
        }
    }, []);

    const login = (token) => {
        localStorage.setItem('token', token);
        const decoded = jwtDecode(token);
        setUser({
            username: decoded.sub,
            role: decoded.role
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    const getToken = () => {
        return localStorage.getItem('token');
    };

    return (
            <AuthContext.Provider value={{ user, login, logout, getToken }}>
                {children}
            </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);