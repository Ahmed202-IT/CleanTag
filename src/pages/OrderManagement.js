import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
// استيراد الأكشن اللي قاديتي
import { updateStatus as updateStatusAction } from '../features/productSlice'; 

export default function OrderManagement() {
    const dispatch = useDispatch();
    
    // جلب الـ status من Redux (إيلا كنتي محتاجة تستعمليه فبلاصة خرى)
    const currentReduxStatus = useSelector(state => state.DachReducer.status);
    
    const [orders, setOrders] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    const statusOptions = ['en_cours', 'en_nettoyage', 'pret', 'livre'];

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const [resOrders, resUsers] = await Promise.all([
                axios.get('http://localhost:3500/commands'),
                axios.get('http://localhost:3500/users')
            ]);

            const detailedOrders = resOrders.data.map(order => ({
                ...order,
                client_name: resUsers.data.find(u => u.id === order.client_id)?.name || "Inconnu"
            }));

            setOrders(detailedOrders.reverse());
            setLoading(false);
        } catch (err) {
            console.error("Erreur:", err);
            setLoading(false);
        }
    };

 const handleStatusChange = async (id, newStatus) => {
  try {
    // 1. تحويل الـ id لـ Number حيت فـ db.json عندك أرقام
    // استعملنا BigInt حيت الأرقام عندك كبار بزاف، ولكن json-server كيقبل Number عادي
    const numericId = Number(id);

    // 2. كنجربو نخدمو بـ PATCH حيت أخف وأحسن
    // جربي تصيفطي numericId (بلا "")
    await axios.patch(`http://localhost:3500/commands/${numericId}`, {
      status: newStatus
    });

    // 3. إيلا نجحات، كنهنيو الـ Redux والـ State
    dispatch(updateStatusAction(newStatus)); 
    setOrders(prev => prev.map(o => o.id.toString() === id.toString() ? { ...o, status: newStatus } : o));

    alert("Statut mis à jour ! ✅");

  } catch (err) {
    console.warn("Retrying with String ID...");
    try {
      // محاولة أخيرة بـ String إيلا كان السيرفر معكس
      await axios.patch(`http://localhost:3500/commands/${id.toString()}`, {
        status: newStatus
      });
      alert("Statut mis à jour ! ✅");
      window.location.reload();
    } catch (finalErr) {
      console.error(finalErr);
      alert("Erreur: ID " + id + " introuvable. تأكدي أن السيرفر خدام.");
    }
  }
};
    const filteredOrders = orders.filter(order => 
        order.id.toString().includes(searchTerm) || 
        order.client_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="text-center mt-5"><h3>Chargement...</h3></div>;

    return (
        <div className="container mt-4">
            <div className="card shadow-sm p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="fw-bold">🛠️ Gestion des Commandes (Staff)</h2>
                    <input 
                        type="text" 
                        className="form-control w-25" 
                        placeholder="Rechercher ID ou Client..." 
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="table-responsive">
                    <table className="table table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>N° Commande</th>
                                <th>Client</th>
                                <th>Date</th>
                                <th>Statut Actuel</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map(order => (
                                <tr key={order.id}>
                                    <td>#{order.id.toString().slice(-6)}</td>
                                    <td>{order.client_name}</td>
                                    <td>{order.date_depot}</td>
                                    <td>
                                        <span className={`badge rounded-pill status-${order.status}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td>
                                        <select 
                                            className="form-select form-select-sm"
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                        >
                                            {statusOptions.map(opt => (
                                                <option key={opt} value={opt}>{opt}</option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}