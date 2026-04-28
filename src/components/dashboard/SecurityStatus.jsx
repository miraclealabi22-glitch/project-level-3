import React from 'react';

const SecurityStatus = () => {
  const statusItems = [
    { label: 'Encryption', value: 'AES-256', color: '#4338CA' },
    { label: 'Uptime', value: '99.998%', color: '#2F2FE4' },
    { label: 'Nodes Active', value: '12/12', color: '#162E93' },
  ];

  return (
    <div className="card-custom h-100 px-4">
      <h6 className="fw-bold mb-4 text-muted">Security Status</h6>
      <div className="d-flex flex-column gap-3">
        {statusItems.map((item) => (
          <div key={item.label} className="d-flex justify-content-between align-items-center py-2 border-bottom">
            <span className="text-uppercase fw-bold text-muted" style={{ fontSize: '11px' }}>{item.label}</span>
            <span className="badge-scheduled" style={{ backgroundColor: '#EEF2FF', color: item.color }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityStatus;
