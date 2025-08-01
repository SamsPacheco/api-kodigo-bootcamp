import { createAsyncThunk } from "@reduxjs/toolkit";
import { getUserByLogin, isStartLogin, logOut } from "./loginSlice";
import { apiClient } from "../../api/apiInstance";

export const login = createAsyncThunk(
    "login",
    async(credentials:{email:string, password:string}, thunkApi) => {
        // despachamos el isStartLogin
        thunkApi.dispatch(isStartLogin());
        try {
            const response = await apiClient.post("/login", {email: credentials.email, password: credentials.password});
            // guardamos el token 
            sessionStorage.setItem("token", response.data.token);
            thunkApi.dispatch(getUserByLogin(response.data))
            
        } catch (error:any) {
            if(error.response?.status === 401){
                console.log("credenciales incorrectas", error)
                thunkApi.dispatch(logOut({hasError: "Credenciales Incorrectas"}));
            }
        }
    }
)