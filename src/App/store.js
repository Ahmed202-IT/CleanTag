import { legacy_createStore as createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk"; 
import { composeWithDevTools } from "@redux-devtools/extension"; 
import userReducer from "../features/authSlice";
import DachReducer from "../features/productSlice";
import { combineReducers } from "redux";
export const store = createStore(
   combineReducers({userReducer,DachReducer}) ,
    composeWithDevTools(applyMiddleware(thunk))
);