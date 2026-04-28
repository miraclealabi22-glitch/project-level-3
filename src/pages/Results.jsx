import React from 'react';
import MainLayout from '../components/layout/MainLayout';

const Results = () => (
  <MainLayout>
    <div className="py-5">
      <h1 className="fw-bold mb-4" style={{ color: '#1A1953' }}>Election Results</h1>
      <div className="card-custom">
        <p className="text-muted mb-0">Detailed analysis and real-time visualization of election outcomes.</p>
      </div>
    </div>
  </MainLayout>
);

export default Results;
