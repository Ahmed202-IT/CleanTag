import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";


export default function ProtectedRole(props){
  const navigate=useNavigate()
const user=useSelector(state=>state.user)
if(!user || user.role!==props.role){
    return navigate("/")}
else{
return props.children}

}