import axios from "axios"
import { useEffect, useState } from "react"
import { fetchUser } from "../features/authSlice"
import { useDispatch } from "react-redux"

export default function Login() {
    const [email, setEmail] = useState("")
    const [pw, setPw] = useState("")
    const dispatch = useDispatch()

    function handleSubmit(ev) {
        ev.preventDefault()
        dispatch(fetchUser(email, pw))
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
                    </form>
                </div>
            </div>
        </div>
    )
}