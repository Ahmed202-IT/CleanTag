import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../style/OrderDetails.css'; 

export default function OrderDetails() {
    const { orderId } = useParams(); 
    const [order, setOrder] = useState(null);
    const [details, setDetails] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
    const fetchFullOrder = async () => {
        try {
            // 1. جلب كاع البيانات اللازمة
            const [resCommands, resArticles, resServices, resLCommands] = await Promise.all([
                axios.get(`http://localhost:3500/commands`),
                axios.get(`http://localhost:3500/articles`),
                axios.get(`http://localhost:3500/services`),
                axios.get(`http://localhost:3500/l_commands`) // جلب كاع الأسطر
            ]);

            // 2. قلب على الطلب
            const foundOrder = resCommands.data.find(c => c.id.toString() === orderId.toString());

            if (foundOrder) {
                setOrder(foundOrder);

                // 3. فلترة الأسطر يدوياً (Comparing as Strings to be safe)
                const relatedLines = resLCommands.data.filter(line => 
                    line.commande_id.toString() === foundOrder.id.toString()
                );

                // 4. دمج الأسماء
                const enrichedDetails = relatedLines.map(line => {
                    const articleObj = resArticles.data.find(a => a.id === line.article_id);
                    const serviceObj = resServices.data.find(s => s.id === line.service_id);
                    return {
                        ...line,
                        article_name: articleObj ? articleObj.nom : "Article inconnu",
                        service_name: serviceObj ? serviceObj.nom : "Service inconnu"
                    };
                });

                setDetails(enrichedDetails);
            }
            setLoading(false);
        } catch (err) {
            console.error("Erreur:", err);
            setLoading(false);
        }
    };
    fetchFullOrder();
}, [orderId]);

    if (loading) return <div className="container mt-5 text-center"><h3>Chargement...</h3></div>;
    if (!order) return (
        <div className="container mt-5 text-center">
            <h3>Commande introuvable</h3>
            <button className="btn btn-primary mt-3" onClick={() => navigate(-1)}>Retour</button>
        </div>
    );

    return (
        <div className="container mt-5">
            <button className="btn btn-outline-secondary mb-4" onClick={() => navigate(-1)}>
                ← Retour au Dashboard
            </button>

            <div className="card shadow border-0 p-4">
                <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                    <div>
                        <h2 className="fw-bold">Commande #{order.id.toString().slice(-6)}</h2>
                        <p className="text-muted mb-0">Date de dépôt: {order.date_depot}</p>
                    </div>
                    {/* تنسيق الـ Status */}
                    <div className={`status-banner ${order.status}`}>
                        {order.status === 'en_cours' ? '⏳ En cours' : '✅ Prêt'}
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="table table-hover mt-3">
                        <thead className="table-light">
                            <tr>
                                <th>Article</th>
                                <th>Service</th>
                                <th>Couleur</th>
                                <th>Quantité</th>
                                <th className="text-end">Prix Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {details.length > 0 ? (
                                details.map((item, index) => (
                                    <tr key={index}>
                                        <td className="fw-bold">{item.article_name}</td>
                                        <td>{item.service_name}</td>
                                        <td>
                                            <span className="badge bg-light text-dark border">
                                                {item.couleur}
                                            </span>
                                        </td>
                                        <td>{item.quantite}</td>
                                        <td className="text-end fw-bold">{item.prix_unitaire} DH</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="text-center py-4">Aucun détail trouvé pour cette commande.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 p-3 bg-light rounded d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0">Total à payer:</span>
                    <h3 className="fw-bold text-primary mb-0">{order.total_prix} DH</h3>
                </div>
            </div>
        </div>
    );
}