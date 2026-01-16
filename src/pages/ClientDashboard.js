import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import axios from 'axios';

// Import CSS
import '../style/ClientDashboard.css';

export default function ClientDachboard() {
    // 1. استخراج بيانات المستخدم من Redux
    const user = useSelector(state => state.userReducer.user);

    // 2. حالات الصفحة (States)
    const [myOrders, setMyOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // 3. جلب الطلبات من السيرفر عند تحميل الصفحة
    useEffect(() => {
        if (user?.id) {
            axios.get(`http://localhost:3500/commands?client_id=${user.id}`)
                .then(res => {
                    setMyOrders(res.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Erreur lors du chargement des commandes:", err);
                    setLoading(false);
                });
        }
    }, [user]);

    return (
        <div className="container mt-5 dashboard-container">
            
            {/* --- Header: Welcome & Quick Actions --- */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
                <h2 className="fw-bold text-dark">
                    Bienvenue, {user?.name || 'Client'} 👋
                </h2>
                <div className="header-actions mt-3 mt-md-0">
                    <Link to="/profile" className="btn btn-outline-primary me-md-2 shadow-sm">
                        Mon Profil
                    </Link>
                    <Link to="/new-order" className="btn btn-success shadow-sm">
                        + Nouvelle Commande
                    </Link>
                </div>
            </div>

            {/* --- Main Content: Orders Table --- */}
            <div className="card order-card p-3 p-md-4 shadow-sm border-0">
                <h4 className="mb-4 text-secondary">Mes Commandes (طلباتي)</h4>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status"></div>
                        <p className="mt-2">Chargement de vos commandes...</p>
                    </div>
                ) : myOrders.length === 0 ? (
                    <div className="alert alert-info border-0 shadow-sm">
                        <i className="bi bi-info-circle me-2"></i>
                        Vous n'avez pas encore passé de commande.
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>N° Order</th>
                                    <th>Date</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th className="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {myOrders.map(order => (
                                    <tr key={order.id}>
                                        <td className="fw-bold text-primary">
                                            #{order.id.toString().slice(-6)}
                                        </td>
                                        <td>{order.date_depot}</td>
                                        <td>
                                            <span className="fw-bold">{order.total_prix} DH</span>
                                        </td>
                                        <td>
                                            <span className={`badge shadow-sm ${
                                                order.status === 'en_cours' ? 'bg-warning text-dark' : 
                                                order.status === 'pret' ? 'bg-success' : 'bg-secondary'
                                            }`}>
                                                {order.status === 'en_cours' ? '⏳ En cours' : 
                                                 order.status === 'pret' ? '✅ Prêt' : order.status}
                                            </span>
                                        </td>
                                        <td className="text-center">
                                            <Link 
                                                to={`/order-details/${order.id}`} 
                                                className="btn btn-sm btn-outline-info px-3 rounded-pill"
                                            >
                                                <i className="bi bi-eye-fill me-1"></i> Voir Détails
                                            </Link>
                                        </td>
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