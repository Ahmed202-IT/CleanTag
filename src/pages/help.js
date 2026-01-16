import React from 'react';
import { Link } from 'react-router-dom';
import '../style/Help.css';

export default function Help() {
    return (
        <div className="help-page">
            {/* Header Section */}
            <section className="help-hero text-center text-white d-flex align-items-center">
                <div className="container">
                    <h1 className="display-4 fw-bold mb-3">Support Clean & Tag</h1>
                    <p className="lead mb-5">À l’image de nos services, notre support est disponible à la demande.
                         Qu'il s'agisse de vous accompagner lors de vos débuts, de livrer vos articles ou d'assurer le suivi,
                          nos agents qualifiés sont à votre disposition tous les jours de 9h00 à 23h30. Vous pouvez nous contacter par e-mail, WhatsApp, 
                          via le chat intégré à l'application ou par téléphone.
                    </p>
                    
                    <div className="row g-4 justify-content-center">
                        <div className="col-md-4">
                            <div className="contact-card p-4 shadow-sm bg-white rounded-5 text-navy">
                                <i className="bi bi-envelope-fill fs-2 text-primary"></i>
                                <h5 className="fw-bold mt-2">Email</h5>
                                <p className="small mb-0"><a href="mailto:youpu90@gmail.com?subject=Contact&body=J%27ai%20probl%C3%A8me " style={{textDecoration: 'none', color: 'black'}}>cleantag.support@gmail.com</a></p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="contact-card p-4 shadow-sm bg-white rounded-5 text-navy">
                                <i className="bi bi-whatsapp fs-2 text-success"></i>
                                <h5 className="fw-bold mt-2">WhatsApp</h5>
                                <p className="small mb-0"><a href="https://wa.me/212695596275?text=Contactez-nous " style={{textDecoration: 'none', color: 'black'}}>0695596275</a></p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="contact-card p-4 shadow-sm bg-white rounded-5 text-navy">
                                <i className="bi bi-telephone-fill fs-2 text-primary"></i>
                                <h5 className="fw-bold mt-2">Call Us</h5>
                                <p className="small mb-0"><a href="tel:0695596275 " style={{textDecoration: 'none', color: 'black'}}>0695596275</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            
            <section className="py-5 bg-light">
                <div className="container py-5">
                    <h2 className="text-center fw-bold text-navy mb-5">Questions Fréquemment Posées (FAQ)</h2>
                    <div className="mx-auto shadow-sm rounded-5 overflow-hidden" style={{maxWidth: '800px', backgroundColor: '#fff'}}>
  
  {/* السؤال 1 */}
  <details className="border-bottom p-3 cursor-pointer" open>
    <summary className="fw-bold list-unstyled d-flex justify-content-between align-items-center" style={{cursor: 'pointer'}}>
      Comment passer ma première commande ?
      <span className="text-primary">▾</span>
    </summary>
    <div className="mt-2 text-muted px-2">
      C'est simple ! Créez un compte, choisissez votre service, et programmez une collecte. Nos agents s'occupent du reste.
    </div>
  </details>

  {/* السؤال 2 */}
  <details className="border-bottom p-3">
    <summary className="fw-bold list-unstyled d-flex justify-content-between align-items-center" style={{cursor: 'pointer'}}>
      Quels sont les délais de livraison ?
      <span className="text-primary">▾</span>
    </summary>
    <div className="mt-2 text-muted px-2">
      Le délai standard est de 24 heures. Nous proposons également un service express pour les urgences.
    </div>
  </details>

  {/* السؤال 3 */}
  <details className="border-bottom p-3">
    <summary className="fw-bold list-unstyled d-flex justify-content-between align-items-center" style={{cursor: 'pointer'}}>
      Où livrez-vous ?
      <span className="text-primary">▾</span>
    </summary>
    <div className="mt-2 text-muted px-2">
      Nous couvrons actuellement toute la ville de Laayoune et ses environs proches.
    </div>
  </details>

  {/* السؤال 4 */}
  <details className="p-3">
    <summary className="fw-bold list-unstyled d-flex justify-content-between align-items-center" style={{cursor: 'pointer'}}>
      Comment contacter le support ?
      <span className="text-primary">▾</span>
    </summary>
    <div className="mt-2 text-muted px-2">
      Notre support est disponible de 9h00 à 23h30 via WhatsApp, E-mail ou téléphone pour vous accompagner à chaque étape.
    </div>
  </details>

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