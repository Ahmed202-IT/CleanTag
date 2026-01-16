import { HashRouter,Route,Routes} from "react-router-dom"
import Login from "./pages/login"
import NavBare from "./componentss/NavBare"
import Dashbord from "./pages/dashboard"
import ClientDachboard from "./pages/ClientDashboard"
import About from "./pages/About"
import Help from "./pages/help"
import Home from "./pages/home"
import Singup from "./pages/singup"
import Service from "./pages/services"
import NewOrder from "./pages/NewOrder"
import Pricing from "./pages/pricing"
import Profil from "./pages/Profile"
import OrderManagement from "./pages/OrderManagement"
import OrderDetail from "./pages/OrderDetail"
import ProtectedRoute from "./componentss/ProtectedRoute"
import Footer from "./componentss/Footer"
import { LOGIN } from "./features/authSlice"
import { useEffect, useState } from "react"
import axios from "axios"
import OrderDetails from "./pages/OrderDetails"
export default function App(){
    
    
    return(
        <> 
        <HashRouter>
        <NavBare/>
        <Routes>
        <Route path="/about"  element={<About/>}/>
        <Route path="/"  element={<Home/>}/>
        <Route path="/service"  element={<Service/>}/>
        <Route path="/pricing"  element={<Pricing/>}/>
        <Route path="/help"  element={<Help/>}/>
        <Route path="/login"  element={<Login/>}/>  
        <Route path="/singup"  element={<Singup/>}/>
        <Route path="/dashbord"  element={<ProtectedRoute role={"admin"}><Dashbord/></ProtectedRoute>}/>
        <Route path="/orderMng"  element={<ProtectedRoute role={"staff"}><OrderManagement/></ProtectedRoute>}/>
        <Route path="/orderDtai"  element={<ProtectedRoute role={"staff"}><OrderDetail/></ProtectedRoute> }/>
         <Route path="/neworder"  element={<ProtectedRoute role={"client"}><NewOrder/></ProtectedRoute> }/>
        <Route path="/profil"  element={<ProtectedRoute role={"client"}><Profil/></ProtectedRoute> }/>
        <Route path="/order-details/:orderId" element={<ProtectedRoute role={"client"}><OrderDetails /></ProtectedRoute>} />
        <Route path="/clientDachboard"  element={<ProtectedRoute role={"client"}><ClientDachboard/></ProtectedRoute> }/>


      </Routes>
        <Footer/>
        </HashRouter>
        </>
    )

    
}