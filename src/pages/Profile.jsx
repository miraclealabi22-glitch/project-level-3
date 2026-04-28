import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import PollCard from '../components/ui/PollCard';
import { Settings, MapPin, Calendar, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('created');

  return (
    <DashboardLayout>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          
          {/* Profile Header */}
          <div className="card-custom border-0 bg-white mb-4 p-0 overflow-hidden">
            <div className="bg-primary" style={{ height: '150px', backgroundColor: 'var(--primary-color) !important' }}></div>
            <div className="px-4 px-md-5 pb-4 position-relative">
              <div className="d-flex justify-content-between align-items-end mb-3">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                  alt="Profile" 
                  className="rounded-circle border border-4 border-white bg-white"
                  style={{ width: '120px', height: '120px', marginTop: '-60px' }}
                />
                <Link to="/settings" className="btn btn-outline-secondary rounded-pill d-flex align-items-center gap-2 bg-white">
                  <Settings size={18} /> Edit Profile
                </Link>
              </div>
              
              <h3 className="fw-bold mb-1">Felix Developer</h3>
              <p className="text-muted mb-3">@felixdev</p>
              
              <p className="mb-4" style={{ maxWidth: '600px' }}>
                Software engineer passionate about web technologies and user interfaces. Building things that make a difference.
              </p>

              <div className="d-flex flex-wrap gap-4 text-muted small">
                <div className="d-flex align-items-center gap-1"><MapPin size={16} /> San Francisco, CA</div>
                <div className="d-flex align-items-center gap-1"><LinkIcon size={16} /> github.com/felix</div>
                <div className="d-flex align-items-center gap-1"><Calendar size={16} /> Joined March 2024</div>
              </div>
            </div>
          </div>

          {/* Profile Tabs */}
          <ul className="nav nav-tabs mb-4 border-bottom-0 gap-3">
            <li className="nav-item">
              <button 
                className={`nav-link fw-medium border-0 pb-3 ${activeTab === 'created' ? 'active text-primary-custom border-bottom border-primary border-3' : 'text-muted'}`}
                onClick={() => setActiveTab('created')}
                style={{ backgroundColor: 'transparent' }}
              >
                Created Polls
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link fw-medium border-0 pb-3 ${activeTab === 'voted' ? 'active text-primary-custom border-bottom border-primary border-3' : 'text-muted'}`}
                onClick={() => setActiveTab('voted')}
                style={{ backgroundColor: 'transparent' }}
              >
                Voting History
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link fw-medium border-0 pb-3 ${activeTab === 'saved' ? 'active text-primary-custom border-bottom border-primary border-3' : 'text-muted'}`}
                onClick={() => setActiveTab('saved')}
                style={{ backgroundColor: 'transparent' }}
              >
                Saved Polls
              </button>
            </li>
          </ul>

          {/* Tab Content */}
          <div className="row">
            <div className="col-12 col-md-8">
              {activeTab === 'created' && (
                <div className="d-flex flex-column gap-4">
                  <PollCard 
                    username="Felix Developer"
                    timePosted="1 day ago"
                    question="Which state management library do you prefer in React?"
                    options={[{text: "Redux"}, {text: "Zustand"}, {text: "Context API"}]}
                  />
                </div>
              )}
              {activeTab === 'voted' && (
                <div className="text-center py-5 text-muted">
                  <p>You haven't voted on any polls yet.</p>
                </div>
              )}
              {activeTab === 'saved' && (
                <div className="text-center py-5 text-muted">
                  <p>No saved polls.</p>
                </div>
              )}
            </div>
            
            <div className="col-12 col-md-4 d-none d-md-block">
              <div className="card-custom border-0 bg-white sticky-top" style={{ top: '90px' }}>
                <h6 className="fw-bold mb-3">Stats</h6>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Polls Created</span>
                  <span className="fw-bold">12</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Total Votes Received</span>
                  <span className="fw-bold">1,245</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Polls Voted In</span>
                  <span className="fw-bold">48</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
