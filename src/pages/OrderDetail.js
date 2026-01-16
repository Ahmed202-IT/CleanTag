import React, { useState } from 'react';
import axios from 'axios';

export default function OrderDetail() {
    const [orderId, setOrderId] = useState('');
    const [orderInfo, setOrderInfo] = useState(null);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchOrderFullDetails = async () => {
    if (!orderId) return;
    setLoading(true);
    try {
        // 1. جلب المعلومات الأساسية (استعمال Number(orderId) لضمان مطابقة الـ ID الرقمي)
        const resOrder = await axios.get(`http://localhost:3500/commands/${Number(orderId)}`);
        
        // 2. جلب الجداول الأخرى
        const [resDetails, resArticles, resServices] = await Promise.all([
            axios.get(`http://localhost:3500/l_commands?commande_id=${Number(orderId)}`),
            axios.get('http://localhost:3500/articles'),
            axios.get('http://localhost:3500/services')
        ]);

        // 3. الربط مع تحويل كل ID لـ String عند المقارنة لتفادي أي خطأ
        const fullItems = resDetails.data.map(item => {
            const article = resArticles.data.find(a => a.id.toString() === item.article_id.toString());
            const service = resServices.data.find(s => s.id.toString() === item.service_id.toString());
            
            return {
                ...item,
                article_name: article ? article.nom : "Article non trouvé",
                service_name: service ? service.nom : "Service non trouvé"
            };
        });

        setOrderInfo(resOrder.data);
        setItems(fullItems);
    } catch (err) {
        console.error(err);
        alert("Commande introuvable ! تأكد أن الرقم صحيح والسيرفر يعمل");
        setOrderInfo(null);
    } finally {
        setLoading(false);
    }
};

    return (
        <div className="container mt-4">
            <div className="card shadow p-4 mb-4">
                <h3 className="fw-bold text-primary mb-3">🔍 Détails de la Commande (Staff)</h3>
                <div className="input-group mb-3">
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Entrez l'ID de la commande (ex: 101)" 
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                    />
                    <button className="btn btn-primary" onClick={fetchOrderFullDetails}>Chercher</button>
                </div>

                {loading && <p>Chargement des détails...</p>}

                {orderInfo && (
                    <div className="mt-4">
                        <div className="d-flex justify-content-between align-items-center bg-light p-3 rounded mb-3">
                            <span>Status: <b className={`badge bg-info`}>{orderInfo.status}</b></span>
                            <span>Total: <b>{orderInfo.total_prix} DH</b></span>
                            <span>Date: <b>{orderInfo.date_depot}</b></span>
                        </div>

                        <table className="table table-bordered mt-3">
                            <thead className="table-secondary">
                                <tr>
                                    <th>Article</th>
                                    <th>Service</th>
                                    <th>Couleur</th>
                                    <th>Quantité</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map(item => (
                                    <tr key={item.id}>
                                        <td>{item.article_name}</td>
                                        <td>{item.service_name}</td>
                                        <td>
                                            <span className="d-flex align-items-center">
                                                <div style={{
                                                    width: '20px', 
                                                    height: '20px', 
                                                    backgroundColor: item.couleur.toLowerCase(),
                                                    marginRight: '10px',
                                                    borderRadius: '50%'
                                                }}></div>
                                                {item.couleur}
                                            </span>
                                        </td>
                                        <td className="fw-bold">x{item.quantite}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}