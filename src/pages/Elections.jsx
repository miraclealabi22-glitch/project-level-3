import React from 'react';
import MainLayout from '../components/layout/MainLayout';

const Elections = () => {
  return (
    <MainLayout>
      <div className="py-5">
        <h1 className="fw-bold mb-4" style={{ color: '#1A1953' }}>Elections Management</h1>
        <div className="card-custom">
          <p className="text-muted mb-0">This section allows you to manage all active and upcoming elections.</p>
        </div>
      </div>
    </MainLayout>
  );
};

export default Elections;
