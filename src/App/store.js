import { legacy_createStore as createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk"; 
import { composeWithDevTools } from "@redux-devtools/extension"; 
import userReducer from "../features/authSlice";

export const store = createStore(
    userReducer,
    composeWithDevTools(applyMiddleware(thunk))
);