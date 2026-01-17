import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function NewOrder() {
    const user = useSelector(state => state.userReducer.user);
    const navigate = useNavigate();

    // Data from Server
    const [articles, setArticles] = useState([]);
    const [services, setServices] = useState([]);
    const [prices, setPrices] = useState([]);

    // Form State
    const [selectedArticle, setSelectedArticle] = useState('');
    const [selectedService, setSelectedService] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [color, setColor] = useState('Noir');

    // Cart State
    const [cart, setCart] = useState([]);

    // 1. Fetching Data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resArt, resServ, resPr] = await Promise.all([
                    axios.get('http://localhost:3500/articles'),
                    axios.get('http://localhost:3500/services'),
                    axios.get('http://localhost:3500/l_prix')
                ]);
                setArticles(resArt.data);
                setServices(resServ.data);
                setPrices(resPr.data);
            } catch (err) {
                console.error("Fetch error:", err);
            }
        };
        fetchData();
    }, []);

    // 2. Add to Cart Logic
    const addToCart = () => {
        if (!selectedArticle || !selectedService) return alert("Select article and service!");

        // FIX: Compare IDs as Strings
        const priceObj = prices.find(p => 
            p.article_id.toString() === selectedArticle.toString() && 
            p.service_id.toString() === selectedService.toString()
        );

        if (!priceObj) return alert("Service not available for this article");

        const qty = Number(quantity);
        const lineTotal = priceObj.prix * qty;

        const newItem = {
            id: Date.now(), // Local unique ID for the cart
            article_id: selectedArticle,
            article_name: articles.find(a => a.id.toString() === selectedArticle.toString())?.nom,
            service_id: selectedService,
            service_name: services.find(s => s.id.toString() === selectedService.toString())?.nom,
            quantite: qty,
            couleur: color,
            prix_unitaire: priceObj.prix,
            total_ligne: lineTotal
        };

        setCart([...cart, newItem]);
    };

    // 3. Submit Order to Server
    const handleSubmit = async () => {
        if (!user) return alert("Please Login first!");
        if (cart.length === 0) return alert("Cart is empty");

        const totalOrderPrix = cart.reduce((acc, item) => acc + item.total_ligne, 0);
        const orderId = Date.now().toString(); 

        try {
            // A- Create main Command
            const orderObj = {
                id: orderId,
                client_id: user.id, 
                total_prix: totalOrderPrix,
                status: "en_cours",
                date_depot: new Date().toLocaleDateString('fr-FR')
            };
            await axios.post('http://localhost:3500/commands', orderObj);

            // B- Create Command Lines (Details)
            for (const item of cart) {
                const lineCmd = {
                    id: (Math.random() * 100000).toFixed(0),
                    commande_id: orderId,
                    article_id: item.article_id,
                    service_id: item.service_id,
                    couleur: item.couleur,
                    quantite: item.quantite,
                    prix_unitaire: item.prix_unitaire
                };
                await axios.post('http://localhost:3500/l_commands', lineCmd);
            }

            alert("Order saved successfully!");
            setCart([]);
            navigate('/dashboard'); 
        } catch (err) {
            alert("Order failed!");
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Nouveau Order</h2>
            
            <div className="row bg-light p-4 rounded shadow-sm border">
                <div className="col-md-3">
                    <label>Article</label>
                    <select className="form-control" onChange={(e) => setSelectedArticle(e.target.value)}>
                        <option value="">Sélectionner</option>
                        {articles.map(a => <option key={a.id} value={a.id}>{a.nom}</option>)}
                    </select>
                </div>
                <div className="col-md-3">
                    <label>Service</label>
                    <select className="form-control" onChange={(e) => setSelectedService(e.target.value)}>
                        <option value="">Sélectionner</option>
                        {services.map(s => <option key={s.id} value={s.id}>{s.nom}</option>)}
                    </select>
                </div>
                <div className="col-md-2">
                    <label>Quantité</label>
                    <input type="number" min="1" className="form-control" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                </div>
                <div className="col-md-2">
                    <label>Couleur</label>
                    <input type="text" className="form-control" value={color} onChange={(e) => setColor(e.target.value)} />
                </div>
                <div className="col-md-2 d-flex align-items-end">
                    <button className="btn btn-primary w-100" onClick={addToCart}>Ajouter</button>
                </div>
            </div>

            <table className="table mt-4">
                <thead className="table-dark">
                    <tr>
                        <th>Article</th>
                        <th>Service</th>
                        <th>Quantité</th>
                        <th>Total Ligne</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map(item => (
                        <tr key={item.id}>
                            <td>{item.article_name}</td>
                            <td>{item.service_name}</td>
                            <td>{item.quantite}</td>
                            <td>{item.total_ligne} DH</td>
                            <td>
                                <button className="btn btn-danger btn-sm" onClick={() => setCart(cart.filter(i => i.id !== item.id))}>X</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {cart.length > 0 && (
                <div className="text-end mt-4">
                    <h4>Total Order: {cart.reduce((acc, item) => acc + item.total_ligne, 0)} DH</h4>
                    <button className="btn btn-success btn-lg px-5" onClick={handleSubmit}>Valider la Commande</button>
                </div>
            )}
        </div>
    );
}