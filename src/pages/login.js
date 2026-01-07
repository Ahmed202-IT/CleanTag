import {  useState } from "react"
import axios from "axios"
import { useDispatch,useSelector} from "react-redux"
import { login } from "../features/auth/authSlice"

export default function Login() {
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const dispatch=useDispatch()
const user=useSelector(state=>state.auth.user)



    function handeSubmit(e){
        e.preventDefault()
    //   axios.get(`http://localhost:3500/users?email=${email}&password=${password}`).
      then(res=>{

        if(res.data.length>0){
           
            dispatch(login(res.data[0]))
          
           
        }

      })  
    }

    return (<form onSubmit={(e)=>handeSubmit(e)}>
        <div><label htmlFor="email">email:</label> <input type="text" name="email" onChange={(e)=>setEmail(e.target.value)}/></div>
        <div><label htmlFor="password">mot de passe:</label> <input type="password"  name="password" onChange={(e)=>setPassword(e.target.value)}/></div>
       {!user  && <button type="submit" >connexion</button>  }  
        {user && <p>bien venu {user.nom}-{user.prenom}</p>} 
         
    </form>)
}
