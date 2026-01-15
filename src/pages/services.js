import axios from "axios"
import { useEffect, useState } from "react"

export default function Service() {
    const [servise, setServise] = useState([])
    const [prix, setPrix] = useState([])
    const [article, setArticle] = useState([])
    const [activeId, setActiveId] = useState(null)

    useEffect(() => {
        axios.get("http://localhost:3500/services").then(res => setServise(res.data))
       
    }, [])

    const handlinfo = (id) => {
        setActiveId(activeId === id ? null : id)
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4 text-center">Servise CleanTag</h2>
            {servise.map((obj, i) => (
                <div key={i} className="card mb-3 shadow-sm">
                    <div className="card-body d-flex justify-content-between align-items-center">
                        <span className="h5 mb-0">{obj.nom}</span>
                        <button 
                            className={`btn ${activeId === obj.id ? "btn-secondary" : "btn-primary"}`} 
                            onClick={() => handlinfo(obj.id)}
                        >
                            {activeId !== obj.id ? "Learn More" : "Masquer"}
                        </button>
                    </div>

                   
                    {activeId === obj.id && (
    <div className="card-footer bg-white border-top-0 p-3 animate__animated animate__fadeIn">
        <div className="row align-items-center">
           
            <div className="col-md-5 mb-3 mb-md-0">
                <img src={obj.image} alt={obj.nom} className="img-fluid rounded shadow" style={{ maxHeight: '200px', width: '100%', objectFit: 'cover' }}
                />
            </div>
            
           
            <div className="col-md-7">
                <h6 className="fw-bold text-primary">Détails du service</h6>
                <p className="text-muted" style={{ lineHeight: '1.6' }}>
                    {obj.description}
                </p>
                <div className="mt-3">
                    <span className="badge bg-light text-dark border p-2">Qualité Premium</span>
                    <span className="badge bg-light text-dark border p-2 ms-2">Rapide</span>
                </div>
            </div>
        </div>
    </div>
)}
                </div>
            ))}
        </div>
    )
}