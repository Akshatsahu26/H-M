import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../feauters/AuthSlice";

export const store = configureStore({
    reducer : {
        auth: authReducer,
    }
})
