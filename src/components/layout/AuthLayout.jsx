import React from 'react';

const AuthLayout = ({ children }) => {
  return (
    <div className="d-flex min-vh-100 align-items-center justify-content-center bg-light-section">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6 col-xl-5">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
