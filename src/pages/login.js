import axios from "axios"
import { use, useEffect, useState } from "react"
import { fetchUser } from "../features/authSlice"
import { useDispatch } from "react-redux"
import { Link, useNavigate } from "react-router-dom"

export default function Login() {
    const navigate=useNavigate()
    const [email, setEmail] = useState("")
    const [pw, setPw] = useState("")
    const dispatch = useDispatch()

    function handleSubmit(ev) {
        ev.preventDefault()
        dispatch(fetchUser(email, pw))
        setEmail("")
         setPw("")
         
         setTimeout(() => {
                    navigate("/"); 
                }, 1300);
                
          
    }

    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100">
            <div className="card p-4 shadow-sm" style={{ width: "100%", maxWidth: "400px", borderRadius: "15px" }}>
                <div className="card-body">
                    <h3 className="card-title text-center mb-4 fw-bold text-primary">Connexion</h3>
                    
                    <form onSubmit={(ev) => handleSubmit(ev)}>
                        <div className="mb-3">
                            <label htmlFor="exampleInputEmail1" className="form-label fw-semibold">Email address</label>
                            <input 
                                type="email" 
                                className="form-control" 
                                id="exampleInputEmail1" 
                                placeholder="name@example.com"
                                value={email}
                                onChange={(ev) => setEmail(ev.target.value)} 
                            />
                            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="exampleInputPassword1" className="form-label fw-semibold">Password</label>
                            <input 
                                type="password" 
                                className="form-control" 
                                id="exampleInputPassword1" 
                                placeholder="••••••••"
                                value={pw}
                                onChange={(ev) => setPw(ev.target.value)} 
                            />
                        </div>

                        <div className="mb-3 form-check">
                            <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                            <label className="form-check-label small" htmlFor="exampleCheck1">Check me out</label>
                        </div>

                        <button type="submit" className="btn btn-primary w-100 fw-bold py-2" style={{ borderRadius: "8px" }}>
                            Submit
                        </button>
                        <h6><Link to="/singup">Don’t have an account yet? <b>Sign up</b></Link></h6>
                            <span className="bg-slate-100 px-2 py-1 rounded">rami@gmail.com/password1</span>
                             <span className="bg-slate-100 px-2 py-1 rounded">fatihi@gmail.com/password1</span>
                             <span className="bg-slate-100 px-2 py-1 rounded">ahmed@gmail.com"/12345678</span>
                    </form>
                </div>
            </div>
        </div>
    )
}
