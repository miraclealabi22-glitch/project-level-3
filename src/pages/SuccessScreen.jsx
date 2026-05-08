import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const SuccessScreen = () => {
  return (
    <DashboardLayout>
      <div className="d-flex align-items-center justify-content-center" style={{ height: '70vh' }}>
        <div className="card-custom border-0 bg-white text-center py-5 px-4" style={{ width: '100%', maxWidth: '400px' }}>
          <div className="d-inline-flex bg-success bg-opacity-10 p-4 rounded-circle mb-4 text-success">
            <CheckCircle2 size={48} />
          </div>
          <h4 className="fw-bold mb-3">Vote submitted successfully!</h4>
          <p className="text-muted mb-4">Your opinion has been recorded.</p>
          <div className="d-flex flex-column gap-2">
            <Link to="/results-dashboard" className="btn btn-primary-custom w-100">View Results</Link>
            <Link to="/home" className="btn btn-light w-100">Back to Feed</Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SuccessScreen;
