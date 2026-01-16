
    import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function NewOrder(){
    const user=useSelector(state=>state.userReducer.user)
    const [articles, setArticles] = useState([]);
    const [services, setServices] = useState([]);
    const [prices, setPrices] = useState([]);
    
  
    const [selectedArticle, setSelectedArticle] = useState('');
    const [selectedService, setSelectedService] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [color, setColor] = useState('Noir');
    
    
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();

    
    useEffect(() => {
        const fetchData = async () => {
            const resArticles = await axios.get('http://localhost:3500/articles');
            const resServices = await axios.get('http://localhost:3500/services');
            const resPrices = await axios.get('http://localhost:3500/l_prix');
            setArticles(resArticles.data);
            setServices(resServices.data);
            setPrices(resPrices.data);
        };
        fetchData();
    }, []);

    
    const addToCart = () => {
        if (!selectedArticle || !selectedService) return alert("selecct article et servise");

       
        const priceObj = prices.find(p => 
            p.article_id === parseInt(selectedArticle) && 
            p.service_id === parseInt(selectedService)
        );

        if (!priceObj) return alert("هاد الخدمة ما متوفراش لهاد النوع");

        const lineTotal = priceObj.prix * quantity;

        const newItem = {
            id: Date.now(),
            article_id: parseInt(selectedArticle),
            article_name: articles.find(a => a.id === parseInt(selectedArticle)).nom,
            service_id: parseInt(selectedService),
            service_name: services.find(s => s.id === parseInt(selectedService)).nom,
            quantite: quantity,
            couleur: color,
            prix_unitaire: lineTotal 
        };

        setCart([...cart, newItem]);
    };

    // 
    const handleSubmit = async () => {
        if (cart.length === 0) return alert("cart vide");

        const totalOrderPrix = cart.reduce((acc, item) => acc + item.prix_unitaire, 0);
        const orderId = Date.now(); 

        // أ- تسجيل في جدول commands
        const orderObj = {
            id: orderId,
            client_id: user.id, 
            total_prix: totalOrderPrix,
            status: "en_cours",
            date_depot: new Date().toLocaleDateString('fr-FR')
        };

        await axios.post('http://localhost:3500/commands', orderObj);

        
        for (const item of cart) {
            const lineCmd = {
                commande_id: orderId,
                article_id: item.article_id,
                service_id: item.service_id,
                couleur: item.couleur,
                quantite: item.quantite,
                prix_unitaire: item.prix_unitaire
            };
            await axios.post('http://localhost:3500/l_commands', lineCmd);
        }

        alert("تم تسجيل الطلب بنجاح!");
        navigate('/dashboard'); 
    };

    return (
        <div className="container mt-5">
            <h2>Nouveau Order</h2>
            <div className="row bg-light p-4 rounded shadow-sm">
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
                    <input type="number" className="form-control" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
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
                <thead>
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
                            <td>{item.prix_unitaire} DH</td>
                            <td><button className="btn btn-danger btn-sm" onClick={() => setCart(cart.filter(i => i.id !== item.id))}>X</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {cart.length > 0 && (
                <div className="text-end">
                    <h4>Total: {cart.reduce((acc, item) => acc + item.prix_unitaire, 0)} DH</h4>
                    <button className="btn btn-success btn-lg" onClick={handleSubmit}>Valider la Commande</button>
                </div>
            )}
        </div>
    );
};

