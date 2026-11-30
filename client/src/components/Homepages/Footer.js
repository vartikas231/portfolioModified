import React from 'react';

const Footer = () => {
  return (
    <footer className="vs-footer">
      <div className="vs-footer-content">
        <div className="vs-footer-section">
          <div className="vs-footer-social-links">
            <a
              href="mailto:vartikasharma592@gmail.com"
              className="vs-footer-social-link"
              aria-label="Email"
            >
              <i className="fas fa-envelope"></i>
            </a>
            <a
              href="https://wa.me/917018753282"
              className="vs-footer-social-link"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/vartika-sharma-b41670204/"
              className="vs-footer-social-link"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="vs-footer-bottom">
        <p className="vs-footer-copyright">&copy; 2023 Vartika Sharma. All rights reserved.</p>
      </div>
      <div className="vs-footer-tech-decoration">
        <div className="vs-footer-circuit-line"></div>
        <div className="vs-footer-circuit-dot"></div>
        <div className="vs-footer-circuit-line"></div>
        <div className="vs-footer-circuit-dot"></div>
        <div className="vs-footer-circuit-line"></div>
      </div>
    </footer>
  );
};

export default Footer;