export interface User{
    id: string;
    name: string;
    email: string;
    age?: number
}

export interface CreateUserVars{
    input: {
        name: string,
        email: string,
        age?: number
    }
}