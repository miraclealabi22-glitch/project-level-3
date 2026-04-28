import React from 'react';
import { ShieldCheck, RefreshCw } from 'lucide-react';

const AuthorityAccess = () => {
  return (
    <div className="card-custom h-100 border-0" style={{ backgroundColor: '#1A1953', color: 'white' }}>
      <h6 className="fw-medium mb-4 opacity-75">Authority Access</h6>
      
      <div className="d-flex align-items-center gap-3 mb-4">
        <div className="bg-white rounded-circle p-1 overflow-hidden" style={{ width: '56px', height: '56px' }}>
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marc" 
            alt="Director" 
            className="img-fluid"
          />
        </div>
        <div>
          <h5 className="mb-0 fw-bold">Director Marc-André</h5>
          <p className="mb-0 opacity-50" style={{ fontSize: '12px' }}>Senior Admin • Level 9</p>
        </div>
      </div>
      
      <button className="btn w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2" 
        style={{ backgroundColor: '#2F2FE4', color: 'white', border: 'none', borderRadius: '12px' }}>
        <RefreshCw size={18} />
        REFRESH CREDENTIALS
      </button>
    </div>
  );
};

export default AuthorityAccess;
