import React from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  React.useEffect(() => {
    // Simulate logout
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  }, [navigate]);

  return (
    <div className="vh-100 d-flex flex-column align-items-center justify-content-center bg-light">
      <h2 className="fw-bold mb-3" style={{ color: '#1A1953' }}>Logging out...</h2>
      <p className="text-muted">You are being securely logged out of the system.</p>
    </div>
  );
};

export default Logout;
