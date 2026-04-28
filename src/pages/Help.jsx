import React from 'react';
import MainLayout from '../components/layout/MainLayout';

const Help = () => (
  <MainLayout>
    <div className="py-5">
      <h1 className="fw-bold mb-4" style={{ color: '#1A1953' }}>Help Center</h1>
      <div className="card-custom">
        <p className="text-muted mb-0">Frequently asked questions and technical support for the Polling Authority.</p>
      </div>
    </div>
  </MainLayout>
);

export default Help;
