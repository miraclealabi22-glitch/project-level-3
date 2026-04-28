import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Loader from '../components/ui/Loader';

const ProcessingVote = () => {
  return (
    <DashboardLayout>
      <div className="d-flex align-items-center justify-content-center" style={{ height: '70vh' }}>
        <div className="card-custom border-0 bg-white text-center py-5 px-4" style={{ width: '100%', maxWidth: '400px' }}>
          <Loader text="Processing your vote..." />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProcessingVote;
