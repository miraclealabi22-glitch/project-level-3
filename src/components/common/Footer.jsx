import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-top py-5 mt-auto">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-md-6 text-center text-md-start">
            <h5 className="fw-bold text-primary-custom mb-2">Pollify</h5>
            <p className="text-muted mb-0 small">The future of decisions starts here.</p>
          </div>
          <div className="col-12 col-md-6">
            <ul className="list-inline mb-0 text-center text-md-end">
              <li className="list-inline-item me-3">
                <Link to="/about" className="text-muted text-decoration-none small">About</Link>
              </li>
              <li className="list-inline-item me-3">
                <Link to="/privacy" className="text-muted text-decoration-none small">Privacy Policy</Link>
              </li>
              <li className="list-inline-item me-3">
                <Link to="/terms" className="text-muted text-decoration-none small">Terms</Link>
              </li>
              <li className="list-inline-item">
                <Link to="/contact" className="text-muted text-decoration-none small">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="row mt-4">
          <div className="col-12 text-center">
            <p className="text-muted small mb-0">&copy; {new Date().getFullYear()} Pollify. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
