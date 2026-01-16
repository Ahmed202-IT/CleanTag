import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { updateProfile } from '../features/authSlice'; // تأكدي من المسار الصحيح للملف


export default function Profile() {
    const user = useSelector(state => state.userReducer.user);
    const dispatch = useDispatch();
    
    // حالة التعديل (واش كنشوفو ولا كنعدلو)
    const [isEditing, setIsEditing] = useState(false);
    
    // بيانات الفورم (كتاخد الداتا اللي ديجا كاينة ف ريدوكس)
    const [formData, setFormData] = useState({
        name: user?.name || '',
        pw: user?.pw || ''
    });

    if (!user) return <div className="container mt-5 text-center"><h3>Veuillez vous connecter...</h3></div>;

    const handleSave = async () => {
        try {
            // 1. نوجدو الكائن الجديد
            const updatedUser = { 
                ...user, 
                name: formData.name, 
                pw: formData.pw 
            };

            // 2. نصيفطو التعديل لـ json-server
            await axios.put(`http://localhost:3500/users/${user.id}`, updatedUser);

            // 3. نحدثو Redux باش السيت كامل يعرف باللي السمية تبدلات
            dispatch(updateProfile(updatedUser));

            alert("Modifications enregistrées ! ✅");
            setIsEditing(false);
        } catch (err) {
            console.error(err);
            alert("Erreur lors de la mise à jour");
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow-lg border-0">
                        <div className="card-header bg-primary text-white text-center py-4 rounded-top">
                            <div className="profile-icon bg-white text-primary rounded-circle mx-auto mb-2 d-flex align-items-center justify-content-center" style={{width:'70px', height:'70px', fontSize:'2rem', fontWeight:'bold'}}>
                                {formData.name.charAt(0).toUpperCase()}
                            </div>
                            <h4 className="mb-0">{isEditing ? "Mode Édition" : user.name}</h4>
                            <small className="text-light">{user.role}</small>
                        </div>

                        <div className="card-body p-4">
                            {/* حقل الاسم */}
                            <div className="mb-3">
                                <label className="form-label text-muted small fw-bold">NOM COMPLET</label>
                                {isEditing ? (
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    />
                                ) : (
                                    <p className="h5 border-bottom pb-2">{user.name}</p>
                                )}
                            </div>

                            {/* حقل الإيميل (ممنوع التعديل عليه غالبا) */}
                            <div className="mb-3">
                                <label className="form-label text-muted small fw-bold">EMAIL</label>
                                <p className="h5 border-bottom pb-2 text-muted">{user.email}</p>
                            </div>

                            {/* حقل كلمة السر */}
                            <div className="mb-4">
                                <label className="form-label text-muted small fw-bold">MOT DE PASSE</label>
                                {isEditing ? (
                                    <input 
                                        type="password" 
                                        className="form-control" 
                                        value={formData.pw}
                                        onChange={(e) => setFormData({...formData, pw: e.target.value})}
                                    />
                                ) : (
                                    <p className="h5 border-bottom pb-2">********</p>
                                )}
                            </div>

                            <div className="d-grid gap-2">
                                {isEditing ? (
                                    <>
                                        <button className="btn btn-success py-2 fw-bold" onClick={handleSave}>
                                            Sauvegarder
                                        </button>
                                        <button className="btn btn-outline-secondary py-2" onClick={() => setIsEditing(false)}>
                                            Annuler
                                        </button>
                                    </>
                                ) : (
                                    <button className="btn btn-outline-primary py-2 fw-bold" onClick={() => setIsEditing(true)}>
                                        Modifier mon Profil
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}