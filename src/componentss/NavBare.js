import {Link, link} from "react-router-dom"
import { lougout } from "../features/authSlice"
import { useDispatch,useSelector } from "react-redux"


export default function NavBare(){
    const dispatch = useDispatch()
    const user = useSelector(state => state.user)
    return(<>
        <nav>
            <ul>
                {!user && <div>
                <li><Link to="/"><img src="/logo/logo.png" alt="Logo" style={{ width: "100px" }} /></Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/service">service</Link></li>
                <li><Link to="/pricing">pricing</Link></li>
                <li><Link to="/help">help</Link></li>
                <li><Link to="/singup">Sing up</Link></li>
                <li><Link to="/login">login</Link></li>
                
                </div>}
                {user && <div>
                    {user.role==="admin"  && <div>
                    <li><Link to="/dashbord">Dashbord</Link> </li>
                    <li><Link to="/"><img src="logo.png"/></Link></li>
                    
                    </div>}

                     {user.role==="client"  && <div>
                    <li><Link to="/"><img src="logo.png"/></Link></li>
                    <li><Link to="/neworder">NewOrder</Link> </li>
                    <li><Link to="/profil">Profil</Link> </li>
                    <li><Link to="/clientDachboard">ClientDachboard</Link> </li>
                     
                    </div>}

                     {user.role==="staff"  && <div>
                    <li><Link to="/"><img src="logo.png"/></Link></li>
                    <li><Link to="/orderMng">OrderManagement</Link> </li>
                    <li><Link to="/orderDtai">OrderDetail</Link> </li>
                  
                    </div>}
                     <li><button className="btn btn-secondary" onClick={() => dispatch(lougout())}>deconnecter</button></li>
                </div>}
            </ul>
        </nav>
        
        </>
    )

}