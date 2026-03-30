import { USER_LOGIN, type AuthState } from "./types"

const initialState: AuthState = {
    token: localStorage.getItem('token') || "",
}

export const userReducer = (state= initialState, action: any) => {
    // console.log(action.payload)
    // debugger;
    switch (action.type) {
        case USER_LOGIN:
            return { ...state, token: action?.payload?.login?.token }
        default:
            return state;
    }
}