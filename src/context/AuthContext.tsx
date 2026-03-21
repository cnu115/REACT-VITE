import { createContext, useContext, useEffect, useState } from "react";
import type { AuthContextType, Props } from "../types";

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: Props) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsAuthenticated(true);
        }
    }, []);

    const clearToken = () =>{
        localStorage.removeItem('token');
        // setIsAuthenticated(false);
    }
    const logOut = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
    }

    const value = {
        isAuthenticated, 
        setIsAuthenticated,
        clearToken,
        logOut
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if(!context){
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
}