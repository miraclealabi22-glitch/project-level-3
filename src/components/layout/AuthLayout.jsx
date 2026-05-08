import React from 'react';

const AuthLayout = ({ children, title = "Vote smarter. Decide faster." }) => {
  return (
    <div className="split-auth-container">
      {/* Left Side: Cinematic Image */}
      <div className="auth-hero-side d-none d-lg-block">
        <img 
          src="/images/auth-hero.png" 
          alt="Pollify Auth" 
          className="w-100 h-100 object-fit-cover"
        />
        <div className="position-absolute inset-0 bg-gradient-dark-overlay" style={{ opacity: 0.8 }}></div>
        <div className="position-absolute bottom-0 start-0 p-5 z-index-20">
          <h1 className="text-white display-3 fw-black tracking-tighter shadow-text mb-2">Pollify</h1>
          <p className="text-white-50 fs-4 fw-medium shadow-text">{title}</p>
        </div>
      </div>

      {/* Right Side: Form Container */}
      <div className="auth-form-side">
        <div className="auth-glass-card p-4 p-md-5 animate-fade-in">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;

