'use client';

import { createContext, useContext } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ user, profile, children }) {
    return (
        <AuthContext.Provider value={{ user, profile }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth debe utilizarse dentro de AuthProvider'
        );
    }

    return context;
}