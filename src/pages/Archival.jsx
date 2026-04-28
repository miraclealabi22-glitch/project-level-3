import React from 'react';
import MainLayout from '../components/layout/MainLayout';

const Archival = () => (
  <MainLayout>
    <div className="py-5">
      <h1 className="fw-bold mb-4" style={{ color: '#1A1953' }}>Election Archival</h1>
      <div className="card-custom">
        <p className="text-muted mb-0">Historical records and audit trails of past voting events.</p>
      </div>
    </div>
  </MainLayout>
);

export default Archival;
