import type React from "react";

export interface User {
    _id: string;
    name: string;
    email: string;
    age?: number
}

export interface GetAllUsers {
    getAllUsers: {
        total: number;
        page: number;
        limit: number;
        data: User[];
    };
}

export interface CreateUserVars {
    input: {
        name: string,
        email: string,
        age?: number
    }
}

export type LoginForm = {
    email: string;
    password: string;
}

// export type RegistrationForm = {
//     name: string;
//     email: string;
//     password: string;
//     age: number;
//     confirmPassword?: string;
// }

export type VariantTypes =
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "light"
    | "dark";


export type GraphQLErrors = {
    message: string;
    code: string;
}

export type AuthContextType = {
    isAuthenticated: boolean | null;
    setIsAuthenticated: (val: boolean) => void;
    clearToken: () => void;
    logOut: () => void;
}

export type Props = {
    children: React.ReactNode
}