import React from 'react';
import { Link } from 'react-router-dom';
import '../style/Home.css';

export default function Home() {
    return (
        <div className="home-page">
            {/* 1. Hero Section - الواجهة الأساسية */}
            <section className="hero-section text-center text-white">
                <div className="container">
                    <div className="trust-badge mb-4">
                        <span className="text-green">★ 4.9</span>
                        <span className="small">Noté par +2000 clients à Laayoune</span>
                    </div>
                    <h1 className="display-2 fw-bold mb-3">Laverie #1 au Maroc <br/> <span className="text-green">Clean & Care</span></h1>
                    <p className="lead mb-5 px-lg-5 opacity-75">
                        Simplifiez votre vie. Nous collectons, nettoyons et livrons vos vêtements <br/> 
                        en moins de 24h avec une qualité pressing garantie.
                    </p>
                    <div className="d-flex justify-content-center gap-3">
                        <Link to="/singup" className="btn btn-green btn-lg shadow-lg">Passer une commande</Link>
                        <a href="#how-it-works" className="btn btn-outline-light btn-lg rounded-pill">Comment ça marche?</a>
                    </div>
                </div>
            </section>

            {/* 2. Stats Section - أرقام كبنيو الثقة */}
            <section className="py-5 bg-white shadow-sm">
                <div className="container">
                    <div className="row text-center">
                        <div className="col-md-3 stat-card p-3">
                            <h3 className="fw-bold text-navy">25 min</h3>
                            <p className="text-muted small">Ramassage rapide</p>
                        </div>
                        <div className="col-md-3 stat-card p-3">
                            <h3 className="fw-bold text-navy">Expert</h3>
                            <p className="text-muted small">Traitement des taches</p>
                        </div>
                        <div className="col-md-3 stat-card p-3">
                            <h3 className="fw-bold text-navy">24h</h3>
                            <p className="text-muted small">Livraison Express</p>
                        </div>
                        <div className="col-md-3 stat-card p-3">
                            <h3 className="fw-bold text-navy">Éco</h3>
                            <p className="text-muted small">Produits écologiques</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Section: Nos Services - الخدمات الأربعة بالصور */}
            <section className="py-5 bg-light">
                <div className="container py-5">
                    <div className="text-center mb-5">
                        <h6 className="text-primary fw-bold text-uppercase">Nos Spécialités</h6>
                        <h2 className="display-5 fw-bold text-navy">Services de Nettoyage Professionnel</h2>
                    </div>

                    <div className="row g-4">
                        {/* 1. Lavage Simple */}
                        <div className="col-md-6 col-lg-3">
                            <div className="card h-100 service-card-home border-0 shadow-sm">
                                <div className="service-img-wrapper">
                                    <img src="/photoHoe/pexels-photo-5591581.jpeg" alt="Lavage simple" />
                                </div>
                                <div className="card-body text-center">
                                    <div className="icon-circle mb-3 mx-auto bg-soft-blue">
                                        <i className="bi bi-water text-primary"></i>
                                    </div>
                                    <h5 className="fw-bold">Lavage Simple</h5>
                                    <p className="small text-muted">Nettoyage efficace à l'eau pour votre linge quotidien.</p>
                                    <Link to="/service" className="btn btn-link text-decoration-none p-0 text-primary fw-bold">Détails <i className="bi bi-arrow-right"></i></Link>
                                </div>
                            </div>
                        </div>

                        {/* 2. Repassage */}
                        <div className="col-md-6 col-lg-3">
                            <div className="card h-100 service-card-home border-0 shadow-sm">
                                <div className="service-img-wrapper">
                                    <img src="/photoHoe/photo-1489274495757-95c7c837b101.jpg" alt="Repassage" />
                                </div>
                                <div className="card-body text-center">
                                    <div className="icon-circle mb-3 mx-auto bg-soft-blue">
                                        <i className="bi bi-thermometer-high text-primary"></i>
                                    </div>
                                    <h5 className="fw-bold">Repassage</h5>
                                    <p className="small text-muted">Un fini impeccable sans plis, prêt à être porté.</p>
                                    <Link to="/service" className="btn btn-link text-decoration-none p-0 text-primary fw-bold">Détails <i className="bi bi-arrow-right"></i></Link>
                                </div>
                            </div>
                        </div>

                        {/* 3. Teinture */}
                        <div className="col-md-6 col-lg-3">
                            <div className="card h-100 service-card-home border-0 shadow-sm">
                                <div className="service-img-wrapper">
                                    <img src="/photoHoe/photo-1523381210434-271e8be1f52b.jpg" alt="Teinture" />
                                </div>
                                <div className="card-body text-center">
                                    <div className="icon-circle mb-3 mx-auto bg-soft-blue">
                                        <i className="bi bi-palette text-primary"></i>
                                    </div>
                                    <h5 className="fw-bold">Teinture</h5>
                                    <p className="small text-muted">Redonnez de l'éclat et de la couleur à vos textiles.</p>
                                    <Link to="/service" className="btn btn-link text-decoration-none p-0 text-primary fw-bold">Détails <i className="bi bi-arrow-right"></i></Link>
                                </div>
                            </div>
                        </div>

                        {/* 4. Full Service */}
                        <div className="col-md-6 col-lg-3">
                            <div className="card h-100 service-card-home border-0 shadow-sm highlight-service">
                                <div className="service-img-wrapper">
                                    <img src="/photoHoe/photo-1517677208171-0bc6725a3e60.jpg" alt="Full Service" />
                                </div>
                                <div className="card-body text-center">
                                    <div className="icon-circle mb-3 mx-auto bg-green">
                                        <i className="bi bi-gem text-navy"></i>
                                    </div>
                                    <h5 className="fw-bold">Full Service</h5>
                                    <p className="small text-muted">Lavage, repassage et finition luxe complète.</p>
                                    <Link to="/service" className="btn btn-link text-decoration-none p-0 text-navy fw-bold">Détails <i className="bi bi-arrow-right"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Steps Section - كيفاش الخدمة كتم */}
            <section id="how-it-works" className="py-5 bg-soft-blue">
                <div className="container py-5">
                    <div className="row align-items-center">
                        <div className="col-lg-5">
                            <h2 className="display-5 fw-bold text-navy mb-4">Le jour de la lessive simplifié.</h2>
                            <p className="text-muted mb-5">Quatre étapes simples et vous avez terminé. Profitez de votre temps libre, on s'occupe du reste.</p>
                            
                            <div className="mb-4 d-flex gap-3 align-items-start text-start">
                                <div className="step-number">1</div>
                                <div>
                                    <h5 className="fw-bold text-navy">Commandez en ligne</h5>
                                    <p className="small text-muted">Choisissez vos services via notre plateforme.</p>
                                </div>
                            </div>
                            <div className="mb-4 d-flex gap-3 align-items-start text-start">
                                <div className="step-number">2</div>
                                <div>
                                    <h5 className="fw-bold text-navy">Nous collectons</h5>
                                    <p className="small text-muted">Notre équipe récupère votre linge à votre porte.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <img src="/photoHoe/photo-1510127034890-ba27508e9f1c.avif" 
                                 className="img-fluid rounded-5 shadow-lg" alt="Laveuse en action" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Testimonial - الشهادة */}
            <section className="py-5 bg-white">
                <div className="container text-center">
                    <div className="card border-0 bg-soft-blue p-5 rounded-5 mx-auto" style={{maxWidth: '800px'}}>
                        <i className="bi bi-quote fs-1 text-primary opacity-25"></i>
                        <p className="fs-4 italic mb-4">"Rien n'est comparable au sentiment de recevoir ses draps parfaitement repassés. Un service impeccable à chaque fois !"</p>
                        <h6 className="fw-bold mb-0">Rami Ahmed</h6>
                        <span className="small text-muted">Client fidèle depuis 2024</span>
                    </div>
                </div>
            </section>
        </div>
    );
}