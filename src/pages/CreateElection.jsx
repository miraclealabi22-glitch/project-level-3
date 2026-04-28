import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { ArrowLeft, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import bannerImg from '../assets/encrypted_protocols_banner.png';

const CreateElection = () => {
  return (
    <MainLayout>
      <Navbar />
      
      <div className="py-5">
        <Link to="/" className="text-primary-custom d-flex align-items-center gap-2 mb-3 text-decoration-none fw-bold small">
          <ArrowLeft size={16} />
          BACK TO DASHBOARD
        </Link>
        
        <h1 className="fw-bold mb-2" style={{ color: '#1A1953', fontSize: '2.5rem' }}>Create New Election</h1>
        <p className="text-muted mb-5" style={{ maxWidth: '700px', lineHeight: '1.6' }}>
          Initialize a new sovereign voting event. Ensure all parameters align with constitutional mandates and regional security protocols.
        </p>

        <div className="card-custom bg-light-section border-0 p-5 mb-5" style={{ borderRadius: '24px' }}>
          <form>
            {/* Election Identity */}
            <div className="row mb-5">
              <div className="col-md-4">
                <h5 className="fw-bold mb-2">Election Identity</h5>
                <p className="text-muted small">
                  The official designation and description as it will appear on all public documents and ballots.
                </p>
              </div>
              <div className="col-md-8">
                <div className="mb-4">
                  <label className="form-label fw-bold small text-muted text-uppercase">Election Title</label>
                  <input type="text" className="form-control" placeholder="e.g. 2024 Presidential General Election" 
                    style={{ borderRadius: '10px', padding: '12px', border: '1px solid #E5E7EB' }} />
                </div>
                <div>
                  <label className="form-label fw-bold small text-muted text-uppercase">Description</label>
                  <textarea className="form-control" rows="4" placeholder="Detailed objective and legal framework for this election..."
                    style={{ borderRadius: '10px', padding: '12px', border: '1px solid #E5E7EB' }}></textarea>
                </div>
              </div>
            </div>

            <hr className="mb-5" />

            {/* Timing & Classification */}
            <div className="row mb-5">
              <div className="col-md-4">
                <h5 className="fw-bold mb-2">Timing & Classification</h5>
                <p className="text-muted small">
                  Define the temporal boundaries and the jurisdictional level of the voting event.
                </p>
              </div>
              <div className="col-md-8">
                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label fw-bold small text-muted text-uppercase">Election Type</label>
                    <select className="form-select" style={{ borderRadius: '10px', padding: '12px', border: '1px solid #E5E7EB' }}>
                      <option>General</option>
                      <option>Primary</option>
                      <option>Referendum</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold small text-muted text-uppercase">Region</label>
                    <input type="text" className="form-control" placeholder="National / District 4"
                      style={{ borderRadius: '10px', padding: '12px', border: '1px solid #E5E7EB' }} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold small text-muted text-uppercase">Start Date</label>
                    <input type="date" className="form-control"
                      style={{ borderRadius: '10px', padding: '12px', border: '1px solid #E5E7EB' }} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold small text-muted text-uppercase">End Date</label>
                    <input type="date" className="form-control"
                      style={{ borderRadius: '10px', padding: '12px', border: '1px solid #E5E7EB' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-5">
              <div className="rounded-4 overflow-hidden shadow-sm" style={{ height: '240px' }}>
                <img 
                  src={bannerImg} 
                  alt="Security Protocols" 
                  className="w-100 h-100" 
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="d-flex justify-content-end align-items-center gap-4 mt-5">
              <button type="button" className="btn btn-link text-dark fw-bold text-decoration-none">Save Draft</button>
              <button type="submit" className="btn btn-primary-custom px-5 py-3 d-flex align-items-center gap-2">
                Initialize Election
              </button>
            </div>
          </form>
        </div>
        
        <Footer />
      </div>
    </MainLayout>
  );
};

export default CreateElection;
