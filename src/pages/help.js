import React from 'react';
import { Link } from 'react-router-dom';
import '../style/Help.css';

export default function Help() {
    return (
        <div className="help-page">
            {/* Header Section */}
            <section className="help-hero text-center text-white d-flex align-items-center">
                <div className="container">
                    <h1 className="display-4 fw-bold mb-3">Support Clean & Care</h1>
                    <p className="lead mb-5">Amhi tumchya madati sathi ithe ahot. Tumche prashna ani samparka khali dila ahe.</p>
                    
                    <div className="row g-4 justify-content-center">
                        <div className="col-md-4">
                            <div className="contact-card p-4 shadow-sm bg-white rounded-5 text-navy">
                                <i className="bi bi-envelope-fill fs-2 text-primary"></i>
                                <h5 className="fw-bold mt-2">Email</h5>
                                <p className="small mb-0">cleantag.support@gmail.com</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="contact-card p-4 shadow-sm bg-white rounded-5 text-navy">
                                <i className="bi bi-whatsapp fs-2 text-success"></i>
                                <h5 className="fw-bold mt-2">WhatsApp</h5>
                                <p className="small mb-0">0695596275</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="contact-card p-4 shadow-sm bg-white rounded-5 text-navy">
                                <i className="bi bi-telephone-fill fs-2 text-primary"></i>
                                <h5 className="fw-bold mt-2">Call Us</h5>
                                <p className="small mb-0">0695596275</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-5 bg-light">
                <div className="container py-5">
                    <h2 className="text-center fw-bold text-navy mb-5">Questions Fréquemment Posées (FAQ)</h2>
                    <div className="accordion accordion-flush mx-auto shadow-sm rounded-5 overflow-hidden" id="faqAccordion" style={{maxWidth: '800px'}}>
                        
                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
                                    Comment passer ma première commande ?
                                </button>
                            </h2>
                            <div id="q1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                                <div className="accordion-body text-muted">
                                    C'est simple ! Créez un compte, choisissez votre service, et programmez une collecte. Nos agents s'occupent du reste.
                                </div>
                            </div>
                        </div>

                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
                                    Quels sont les délais de livraison ?
                                </button>
                            </h2>
                            <div id="q2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body text-muted">
                                    Le délai standard est de 24 heures. Nous proposons également un service express pour les urgences.
                                </div>
                            </div>
                        </div>

                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q3">
                                    Où livrez-vous ?
                                </button>
                            </h2>
                            <div id="q3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body text-muted">
                                    Nous couvrons actuellement toute la ville de Laayoune et ses environs proches.
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-5 bg-navy text-white text-center">
                <div className="container">
                    <h3 className="fw-bold mb-4">Prêt à commencer ?</h3>
                    <Link to="/singup" className="btn btn-green btn-lg px-5 py-3 rounded-pill fw-bold">Créer mon compte</Link>
                </div>
            </section>
        </div>
    );
}