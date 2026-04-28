import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './signup.css';

const SignUp = () => {
    return (
        <div className="auth-container container-fluid p-0">
            <div className="row g-0 auth-main-row">
                {/* Left Side - Hero Section */}
                <div className="col-lg-6 auth-side-panel d-none d-lg-flex">
                    <div className="logo-text">POLLIFO</div>
                    
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Your Voice,<br />
                            Digitally Sovereign.
                        </h1>
                        <p className="hero-subtitle col-lg-10">
                            Join the next generation of verified voting and
                            democratic participation. Secure, transparent, and
                            immutable.
                        </p>
                    </div>

                    <div className="identity-badge">
                        <div className="badge-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#BDBFFF'}}>
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                <rect x="9" y="11" width="6" height="5" rx="1"></rect>
                                <path d="M12 11V9"></path>
                            </svg>
                        </div>
                        <div>
                            <p className="badge-title">Encrypted Identity</p>
                            <p className="badge-desc">Military-grade encryption for every digital ballot cast.</p>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form Section */}
                <div className="col-lg-6 auth-form-panel">
                    <div className="logo-text d-block d-lg-none mb-4" style={{color: 'var(--primary-blue)'}}>POLLIFO</div>
                    
                    <div className="form-container mx-auto" style={{maxWidth: '480px', width: '100%'}}>
                        <div className="form-header">
                            <h2>Create Account</h2>
                            <p>Enter your details to register as a verified user.</p>
                        </div>

                        <form>
                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input 
                                    type="text" 
                                    className="form-control-custom" 
                                    placeholder="Johnathan Doe"
                                    autoComplete="name"
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Email Address</label>
                                <input 
                                    type="email" 
                                    className="form-control-custom" 
                                    placeholder="name@organization.gov"
                                    autoComplete="email"
                                />
                            </div>

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Create Password</label>
                                    <input 
                                        type="password" 
                                        className="form-control-custom" 
                                        placeholder="········"
                                        autoComplete="new-password"
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Confirm Password</label>
                                    <input 
                                        type="password" 
                                        className="form-control-custom" 
                                        placeholder="········"
                                        autoComplete="new-password"
                                    />
                                </div>
                            </div>

                            <div className="form-check mb-4">
                                <input className="form-check-input" type="checkbox" id="termsCheck" />
                                <label className="form-check-label small" htmlFor="termsCheck">
                                    I agree to the <span className="text-primary fw-bold">Terms and Conditions</span> and the <span className="text-primary fw-bold">Privacy Policy</span> of the Sovereign System.
                                </label>
                            </div>

                            <button type="submit" className="btn-primary-custom">
                                Create Account 
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </button>
                        </form>

                        <p className="text-center mt-4 text-muted small">
                            Already have an account? <Link to="/login" className="text-primary fw-bold text-decoration-none">Login</Link>
                        </p>

                        <div className="legal-info">
                            <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> End-to-end Encryption</span>
                            <span>•</span>
                            <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg> Legal Compliant</span>
                        </div>
                    </div>

                    <div className="auth-footer-links d-none d-lg-flex">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Security Audit</a>
                    </div>
                    
                    <div className="mt-4 text-center mobile-only-logo small text-muted">
                        © 2024 POLLIFO DIGITAL SOVEREIGN. ALL RIGHTS RESERVED.
                    </div>
                </div>
            </div>
            
            <div className="container-fluid d-none d-lg-block">
                <div className="footer-bottom px-5 py-3">
                    <div className="text-muted small">© 2024 POLLIFO DIGITAL SOVEREIGN. ALL RIGHTS RESERVED.</div>
                    <div className="auth-footer-links m-0">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Security Audit</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;