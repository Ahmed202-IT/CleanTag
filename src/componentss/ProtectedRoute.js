import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";


export default function ProtectedRole(props){
  // const navigate=useNavigate()
const user=useSelector(state=>state.userReducer.user)
if(!user || user.role!==props.role){
    return <Navigate to="/login" replace />;}
else{
return props.children}

}