import axios from "axios"

export const LOGIN="LOGIN"
export const LOUGOUT="LOUGOUT"
export const FAILURE="FAILURE"
export const UPDATE_PROFILE="UPDATE_PROFILE"

export function login(user){
 return {type:LOGIN,payload:user}
}

export function lougout(){
    return{type:LOUGOUT}
}

export function updateProfile(updatedUser){
    return {type: UPDATE_PROFILE, payload: updatedUser}
}

export function fetchUser(email,pw){
    return function(dispatch,getState){
        axios.get("http://localhost:3500/users").
        then(res=>{const user =res.data.find(user => user.email===email && user.pw===pw)
             dispatch(login(user))
        }).catch(err=> dispatch({type:FAILURE,payload:err.message}))
    }
}


const initstate={user:null,erreur:""}
export default function userReducer(state=initstate,action){
    switch(action.type){
        case LOGIN :
            return {...state,user:action.payload,erreur:""}
        case LOUGOUT: 
            return {...state,user:null,erreur:""}
        case FAILURE:
            return{...state,user:null,erreur:action.payload}  
        case UPDATE_PROFILE:
            return {...state, user: action.payload, erreur: ""}      
        default:
            return state        
    }
}
