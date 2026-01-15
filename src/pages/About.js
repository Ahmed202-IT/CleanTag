import React from 'react';
import { Link } from 'react-router-dom';
import '../style/About.css'; 

export default function About() {
    return (
        <div className="about-page">
            {/* 1. Hero Section - واجهة الصفحة */}
            <section className="about-hero text-center text-white d-flex align-items-center">
                <div className="container">
                    <h1 className="display-2 fw-bold mb-4">L'Art du Nettoyage <br/> <span className="text-green">Réinventé</span></h1>
                    <p className="lead opacity-75 mx-auto mb-5" style={{maxWidth: '750px'}}>
                        Nous combinons expertise artisanale et technologie de pointe pour offrir à vos vêtements le soin qu'ils méritent. 
                        Qualité pressing garantie à Laayoune.
                    </p>
                    <Link to="/singup" className="btn btn-green btn-lg px-5 py-3 shadow-lg fw-bold">Commander Maintenant</Link>
                </div>
            </section>

            {/* 2. Section: Notre Installation (The Facility) */}
            <section className="py-5 bg-white">
                <div className="container py-5">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-4 mb-lg-0">
                            <h6 className="text-primary fw-bold text-uppercase mb-3">Notre Installation</h6>
                            <h2 className="display-5 fw-bold text-navy mb-4">Un centre de 2000 m² à la pointe du progrès</h2>
                            <p className="text-muted mb-4">
                                Contrairement aux laveries traditionnelles, nous ne sous-traitons jamais. Chaque pièce est traitée dans notre propre centre d'excellence équipé des dernières technologies **Miele**.
                            </p>
                            <div className="facility-features">
                                <div className="d-flex align-items-center mb-3">
                                    <i className="bi bi-cpu text-green fs-3 me-3"></i>
                                    <span className="fw-bold text-navy">Traçabilité RFID intégrale</span>
                                </div>
                                <div className="d-flex align-items-center mb-3">
                                    <i className="bi bi-droplets text-green fs-3 me-3"></i>
                                    <span className="fw-bold text-navy">Purification d'eau par osmose inverse</span>
                                </div>
                                <div className="d-flex align-items-center">
                                    <i className="bi bi-wind text-green fs-3 me-3"></i>
                                    <span className="fw-bold text-navy">Séchage à température contrôlée</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="img-stack">
                                <img src="/photoHome/action_laundry.jpg" className="img-fluid rounded-5 shadow-lg" alt="Notre usine" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Section: Processus en Action (The Action) */}
            <section className="py-5 bg-light">
                <div className="container py-5">
                    <div className="text-center mb-5">
                        <h2 className="display-6 fw-bold text-navy">Savoir-faire Professionnel</h2>
                        <div className="divider-green mx-auto"></div>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="action-card position-relative overflow-hidden rounded-5 shadow-sm">
                                <img src="https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg?auto=compress&w=800" className="img-fluid w-100" alt="Tri" />
                                <div className="action-overlay p-4">
                                    <h4 className="fw-bold">1. Inspection & Tri</h4>
                                    <p className="small mb-0">Chaque vêtement est examiné pour traiter les taches spécifiques avant le lavage.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="action-card position-relative overflow-hidden rounded-5 shadow-sm">
                                <img src="https://images.pexels.com/photos/5212667/pexels-photo-5212667.jpeg?auto=compress&w=800" className="img-fluid w-100" alt="Repassage" />
                                <div className="action-overlay p-4">
                                    <h4 className="fw-bold">2. Pressage & Finition</h4>
                                    <p className="small mb-0">Utilisation de la vapeur haute pression pour un fini soyeux et une désinfection totale.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Section: Valeurs (Eco-Friendly) */}
            <section className="py-5 bg-navy text-white">
                <div className="container py-5 text-center">
                    <h2 className="fw-bold mb-5">Pourquoi choisir Clean & Care ?</h2>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <i className="bi bi-leaf text-green display-3 mb-3"></i>
                            <h4 className="fw-bold">100% Écologique</h4>
                            <p className="opacity-75">Produits biodégradables sans solvants chimiques agressifs.</p>
                        </div>
                        <div className="col-md-4">
                            <i className="bi bi-shield-check text-green display-3 mb-3"></i>
                            <h4 className="fw-bold">Qualité Pressing</h4>
                            <p className="opacity-75">3 points de contrôle qualité avant chaque livraison.</p>
                        </div>
                        <div className="col-md-4">
                            <i className="bi bi-truck text-green display-3 mb-3"></i>
                            <h4 className="fw-bold">Livraison Express</h4>
                            <p className="opacity-75">Collecte et remise de votre linge en moins de 24 heures.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Section Call to Action (CTA) */}
            <section className="py-5 text-center bg-soft-blue">
                <div className="container py-5">
                    <h2 className="display-5 fw-bold text-navy mb-4">Prêt à simplifier votre vie ?</h2>
                    <p className="mb-5 text-muted lead">Rejoignez la révolution de la blanchisserie moderne dès aujourd'hui.</p>
                    <Link to="/singup" className="btn btn-navy btn-lg px-5 py-3 rounded-pill fw-bold shadow">
                        Créer mon compte gratuitement
                    </Link>
                </div>
            </section>
        </div>
    );
}