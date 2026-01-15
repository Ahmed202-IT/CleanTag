import axios from "axios"
import { useEffect, useState } from "react"

export default function Pricin() {
    const [servise, setServise] = useState([])
    const [prix, setPrix] = useState([])
    const [article, setArticle] = useState([])
    const [activeId, setActiveId] = useState(null)

    useEffect(() => {
        axios.get("http://localhost:3500/services").then(res => setServise(res.data))
        axios.get("http://localhost:3500/l_prix").then(res => setPrix(res.data))
        axios.get("http://localhost:3500/articles").then(res => setArticle(res.data))
    }, [])

    const handlinfo = (id) => {
        setActiveId(activeId === id ? null : id)
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4 text-center">Pricing de CleanTag</h2>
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

                    {/* المنطق ديال إظهار الأثمنة والارتيكلات */}
                    {activeId === obj.id && (
                        <div className="card-footer bg-white border-top-0">
                            <ul className="list-group list-group-flush">
                                {prix
                                    .filter(p => p.service_id === obj.id) // كنجبدو غير الأثمنة ديال هاد الخدمة
                                    .map((p_item, index) => {
                                        // هنا كنجبدو السمية ديال الارتيكل باستعمال الـ article_id
                                        const artObj = article.find(a => a.id === p_item.article_id);
                                        return (
                                            <li key={index} className="list-group-item d-flex justify-content-between">
                                                <span>{artObj ? artObj.nom : "Article inconnu"}</span>
                                                <strong className="text-success">{p_item.prix} DH</strong>
                                            </li>
                                        );
                                    })
                                }
                            </ul>
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}




// Pricin