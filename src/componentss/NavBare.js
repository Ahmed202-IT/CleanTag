import { Link } from "react-router-dom";
import { lougout } from "../features/authSlice";

import { useDispatch, useSelector } from "react-redux";
import "../style/NavBare.css"; 

export default function NavBare() {
    const dispatch = useDispatch();
    const user = useSelector(state => state.userReducer.user);

    return (
        <nav className="custom-nav shadow-sm sticky-top">
            <div className="container">
                <ul className="nav-list">
                    
                    {!user && (
                        <div className="nav-container-flex">
                            <li><Link to="/"><img src="/logo/logo.png" alt="Logo" style={{ width: "170px" }} /></Link></li>
                            <div className="d-flex align-items-center gap-4">
                                <li><Link className="nav-link-custom" to="/about">About</Link></li>
                                <li><Link className="nav-link-custom" to="/service">Service</Link></li>
                                <li><Link className="nav-link-custom" to="/pricing">Pricing</Link></li>
                                <li><Link className="nav-link-custom" to="/help">Help</Link></li>
                                <li><Link className="nav-link-custom" to="/login">Login</Link></li>
                                <li><Link className="nav-link-custom btn-signup-style" to="/singup">Sign up</Link></li>
                            </div>
                        </div>
                    )}

                    {user && (
                        <div className="nav-container-flex">
                            {/* Admin */}
                            {user.role === "admin" && (
                                <div className="d-flex align-items-center gap-4">
                                    <li><Link to="/"><img src="/logo/logo.png" style={{ width: "90px" }} /></Link></li>
                                    <li><Link className="nav-link-custom fw-bold text-danger" to="/dashbord">Dashboard</Link></li>
                                </div>
                            )}

                           
                            {user.role === "client" && (
                                <div className="d-flex align-items-center gap-4">
                                    <li><Link to="/"><img src="/logo/logo.png" style={{ width: "90px" }} /></Link></li>
                                    <li><Link className="nav-link-custom" to="/neworder">New Order</Link></li>
                                    <li><Link className="nav-link-custom" to="/profil">Profile</Link></li>
                                    <li><Link className="nav-link-custom text-primary" to="/clientDachboard">My Dashboard</Link></li>
                                </div>
                            )}

                            
                            {user.role === "staff" && (
                                <div className="d-flex align-items-center gap-4">
                                    <li><Link to="/"><img src="/logo/logo.png" style={{ width: "90px" }} /></Link></li>
                                    <li><Link className="nav-link-custom" to="/orderMng">Orders</Link></li>
                                    <li><Link className="nav-link-custom" to="/orderDtai">Details</Link></li>
                                </div>
                            )}

                            
                            <li>
                                <button className="btn-logout-style" onClick={() => dispatch(lougout())}>
                                    Deconnecter
                                </button>
                            </li>
                        </div>
                    )}
                </ul>
            </div>
        </nav>
    );
}