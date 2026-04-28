import React from 'react';

const StatCard = ({ icon, value, label, valueColor = '#2F2FE4' }) => {
  return (
    <div className="card-custom h-100 d-flex flex-column justify-content-between py-4">
      <div className="mb-4 text-muted">
        {icon}
      </div>
      <div>
        <h2 className="fw-bold mb-1" style={{ color: valueColor, letterSpacing: '-1px' }}>{value}</h2>
        <p className="text-uppercase text-muted fw-bold mb-0" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>
          {label}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
