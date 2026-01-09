import { Navigate } from "react-router-dom";
export default function ProtectedRoute(props){
     console.log(props.user)
   if (props.user){
    return( props.children)
   }
   else{
    return (<Navigate to="/"/>)
   }
}
