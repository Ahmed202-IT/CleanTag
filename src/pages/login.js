import axios from "axios"
import { useEffect, useState } from "react"
import { fetchUser } from "../features/authSlice"
import { useDispatch } from "react-redux"
export default function Login(){
const [email,setEmail]=useState("")
const [pw,setPw]=useState("")
const [user,setUser]=useState(null)
const [erreur,setErreur]=useState("")
const dispatch=useDispatch()


    function handleSubmit(ev){
        ev.preventDefault()
        dispatch(fetchUser(email,pw))
    }

    return(<div>
      <form onSubmit={(ev)=>handleSubmit(ev)}>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
    onChange={(ev)=>setEmail(ev.target.value)}
    />
    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div className="mb-3">
    <label for="exampleInputPassword1" class="form-label">Password</label>
    <input type="password" class="form-control" id="exampleInputPassword1"
    onChange={(ev)=>setPw(ev.target.value)}
    />
  </div>
  <div className="mb-3 form-check">
    <input type="checkbox" class="form-check-input" id="exampleCheck1"/>
    <label className="form-check-label" for="exampleCheck1">Check me out</label>
  </div>
  <button type="submit" class="btn btn-primary">Submit</button>
</form>
    </div>)
}