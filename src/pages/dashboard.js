import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
// استيراد الأكشنز اللي قاديتي
import { updatePrix, updateProfile } from '../features/productSlice'; 

export default function Dashboard() {
    const dispatch = useDispatch();
    const [stats, setStats] = useState({ revenue: 0, orders: 0, clients: 0 });
    const [users, setUsers] = useState([]);
    const [prices, setPrices] = useState([]);

    useEffect(() => {
        fetchAdminData();
    }, []);

   const fetchAdminData = async () => {
    try {
        // 1. جلب جميع الجداول في دقة واحدة
        const [resOrders, resUsers, resPrices, resArticles, resServices] = await Promise.all([
            axios.get('http://localhost:3500/commands'),
            axios.get('http://localhost:3500/users'),
            axios.get('http://localhost:3500/l_prix'),
            axios.get('http://localhost:3500/articles'),
            axios.get('http://localhost:3500/services')
        ]);

        // 2. حساب الإحصائيات
        const totalRevenue = resOrders.data.reduce((acc, curr) => acc + (Number(curr.total_prix) || 0), 0);
        setStats({ 
            revenue: totalRevenue, 
            orders: resOrders.data.length, 
            clients: resUsers.data.filter(u => u.role === 'client').length 
            });

        setUsers(resUsers.data);

        // 3. الربط السحري (هنا فين كان المشكل):
        // كنتمشاو على كل سطر في l_prix وكنقلبو على سميتو في الجداول الأخرى
        const detailedPrices = resPrices.data.map(priceItem => {
            const foundArticle = resArticles.data.find(a => a.id.toString() === priceItem.article_id.toString());
            const foundService = resServices.data.find(s => s.id.toString() === priceItem.service_id.toString());
            
            return {
                ...priceItem,
                article_name: foundArticle ? foundArticle.nom : "Inconnu",
                service_name: foundService ? foundService.nom : "Inconnu"
            };
        });

        setPrices(detailedPrices);

    } catch (err) { 
        console.error("Erreur de chargement des données Admin:", err); 
    }
};
    // --- دالة تغيير الثمن (UPDATE_PRIX) ---
    const handleUpdatePrice = async (priceId) => {
        const newPrice = prompt("Entrez le nouveau prix (DH):");
        if (!newPrice || isNaN(newPrice)) return;

        try {
            const res = await axios.patch(`http://localhost:3500/l_prix/${priceId}`, { 
                prix: Number(newPrice) 
            });
            
            // تحديث Redux
            dispatch(updatePrix(res.data));
            
            // تحديث الواجهة المحلية
            setPrices(prices.map(p => p.id === priceId ? { ...p, prix: Number(newPrice) } : p));
            alert("Prix mis à jour ! ✅");
        } catch (err) { alert("Erreur lors de la mise à jour"); }
    };

    // --- دالة تغيير الـ Role (UPDATE_PROFILE) ---
    const handleChangeRole = async (userId, currentRole) => {
        const newRole = currentRole === 'client' ? 'staff' : 'client';
        if (!window.confirm(`Changer le rôle vers ${newRole} ?`)) return;

        try {
            const res = await axios.patch(`http://localhost:3500/users/${userId}`, { 
                role: newRole 
            });
            
            // تحديث Redux (إذا كان هذا هو بروفايل الأدمن الحالي مثلاً)
            dispatch(updateProfile(res.data));
            
            // تحديث قائمة المستخدمين في الواجهة
            setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
        } catch (err) { alert("Erreur"); }
    };

    return (
        <div className="container mt-4">
            <h2 className="fw-bold mb-4">📊 Dashboard Admin</h2>

            {/* الإحصائيات (Stat Cards) */}
            <div className="row g-3 mb-5">
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 p-3 bg-primary text-white">
                        <h6>Total Revenu</h6>
                        <h3>{stats.revenue} DH</h3>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 p-3 bg-success text-white">
                        <h6>Commandes</h6>
                        <h3>{stats.orders}</h3>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 p-3 bg-info text-white">
                        <h6>Clients</h6>
                        <h3>{stats.clients}</h3>
                    </div>
                </div>
            </div>

            {/* جدول الأثمنة */}
            <div className="card shadow-sm mb-5">
                <div className="card-header bg-dark text-white">💰 Gestion des Tarifs</div>
                <table className="table table-hover mb-0">
                    <thead>
                        <tr>
                            <th>Article</th>
                            <th>Service</th>
                            <th>Prix</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {prices.map(p => (
                            <tr key={p.id}>
                                <td>{p.article_name}</td>
                                <td>{p.service_name}</td>
                                <td className="fw-bold text-primary">{p.prix} DH</td>
                                <td>
                                    <button className="btn btn-sm btn-warning" onClick={() => handleUpdatePrice(p.id)}>
                                        Modifier
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* جدول المستخدمين */}
            <div className="card shadow-sm">
                <div className="card-header bg-secondary text-white">👥 Gestion des Utilisateurs</div>
                <table className="table table-hover mb-0">
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Email</th>
                            <th>Rôle</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>
                                    <span className={`badge bg-${u.role === 'staff' ? 'warning' : u.role === 'admin' ? 'danger' : 'info'}`}>
                                        {u.role}
                                    </span>
                                </td>
                                <td>
                                    {u.role !== 'admin' && (
                                        <button className="btn btn-sm btn-outline-dark" onClick={() => handleChangeRole(u.id, u.role)}>
                                            Switch to {u.role === 'client' ? 'Staff' : 'Client'}
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}