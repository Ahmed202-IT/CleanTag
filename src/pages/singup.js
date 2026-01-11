import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
    const navigate = useNavigate();
    const [information, setInformation] = useState({
        name: "",
        email: "",
        pw: "",
        role: "client"
    });

    const [confirmPw, setConfirmPw] = useState("");
    const [error, setError] = useState(""); 

    const handleSignup = (e) => {
        e.preventDefault();
        setError(""); 

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(information.email)) {
            setError("L'adresse email n'est pas valide.");
            return;
        }

       
        if (information.pw.length < 6) {
            setError("Le mot de passe doit contenir au moins 6 caractères.");
            return;
        }

       
        if (information.pw !== confirmPw) {
            setError("Les mots de passe ne sont pas identiques.");
            return;
        }

     
        axios.post("http://localhost:3500/users", information)
            .then(response => {
                alert("Compte créé avec succès !");

                setInformation({
            name: "",
            email: "",
            pw: "",
            role: "client"
        });
        setConfirmPw("");

        setTimeout(() => {
                    navigate("/login"); 
                }, 1500);
                
            })
            .catch(err => {
                setError("Erreur lors de l'inscription. Réessayez.");
            });
    };

    return (
        <div className="container mt-5 d-flex justify-content-center">
            <div className="card p-4 shadow border-0" style={{ width: "400px", borderRadius: "15px" }}>
                <h2 className="text-center mb-4 fw-bold text-primary">Créer un compte</h2>

                
                {error && <div className="alert alert-danger p-2 small text-center">{error}</div>}

                <form onSubmit={handleSignup}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Nom complet</label>
                        <input type="text" className="form-control" required value={information.name}
                            onChange={(e) => setInformation({ ...information, name: e.target.value })} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Email</label>
                        <input type="email" className="form-control" required value={information.email}
                            onChange={(e) => setInformation({ ...information, email: e.target.value })} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Mot de passe</label>
                        <input type="password" className="form-control" required value={information.pw}
                            onChange={(e) => setInformation({ ...information, pw: e.target.value })} />
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-semibold">Confirmer le mot de passe</label>
                        <input type="password" className="form-control" required  value={confirmPw}
                            onChange={(e) => setConfirmPw(e.target.value)} />
                    </div>

                    <button type="submit" className="btn btn-primary w-100 fw-bold">S'inscrire</button>
                    <h6><Link to="/login">Already have an account? <b>Log in</b></Link></h6>
                </form>
            </div>
        </div>
    );
}