import React from 'react';
import '../style/Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className="container my-5 px-0">
      <div className="row g-0 shadow-lg rounded-4 overflow-hidden">
        
        {/* الجهة اليسرى (الخضراء) */}
        <div className="col-md-4 footer-green-section p-5 d-flex flex-column justify-content-center align-items-center text-center">
          <h2 className="fw-bold mb-3">CleanTag</h2>
          <h4 className="fw-normal mb-1">Lessive. Simplifiée.</h4>
          <p className="small mb-4">Maroc — Laayoune — Marsa</p>
          
          <div className="mt-2">
            <h6 className="fw-bold mb-1">Contact Us</h6>
            <p className="mb-0">Support@CleanTag.com</p>
            <p>+212525809010</p>
          </div>
        </div>

        {/* الجهة اليمنى (الزرقاء) */}
        <div className="col-md-8 footer-blue-section p-5">
          <div className="row">
            {/* القائمة 1: Services */}
            <div className="col-6 col-md-4">
              <h6 className="footer-header">Services</h6>
              <ul className="list-unstyled">
                <li><a href="#" className="footer-link">Lavage simples</a></li>
                <li><a href="#" className="footer-link">Repassage</a></li>
                <li><a href="#" className="footer-link">Teinture</a></li>
                <li><a href="#" className="footer-link">Full Service</a></li>
                {/* <li><a href="#" className="footer-link">BagCare</a></li>
                <li><a href="#" className="footer-link">Press Only</a></li> */}
              </ul>
            </div>

            {/* القائمة 2: Company */}
            <div className="col-6 col-md-4">
              <h6 className="footer-header">Company</h6>
              <ul className="list-unstyled">
                <li><Link to="/about" className="footer-link">About</Link></li>
                <li><Link to="/service" className="footer-link">Service Areas</Link></li>
                <li><Link to="/" className="footer-link">Our Stores</Link></li>
                <li><Link to="/pricing" className="footer-link">Pricing</Link></li>
                <li><Link to ="/help" className="footer-link">Help Center</Link></li>
              </ul>
            </div>
          </div>

          {/* الجزء السفلي (Icons & Legal) */}
          <div className="mt-5 pt-4 border-top border-secondary d-flex flex-wrap justify-content-between align-items-center">
            {/* Social Media & Payment Icons */}
            <div className="d-flex gap-3 mb-3 mb-md-0">
              <i className="bi bi-instagram fs-4"></i>
              <i className="bi bi-whatsapp fs-4"></i>
              <div className="ms-4 d-flex gap-2">
                <i className="bi bi-apple fs-4"></i>
                <i className="bi bi-credit-card fs-4"></i>
              </div>
            </div>

            {/* Legal Links & Copyright */}
            <div className="d-flex flex-column align-items-md-end">
              <div className="small mb-2">
                <a href="#" className="footer-link me-3">Privacy Policy</a>
                <a href="#" className="footer-link">Terms of Service</a>
              </div>
              <p className="small text-secondary mb-0">© 2026 CleanTag. All rights reserved.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Footer;