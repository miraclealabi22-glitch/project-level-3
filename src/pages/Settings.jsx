import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import InputField from '../components/ui/InputField';
import Button from '../components/ui/Button';

const Settings = () => {
  return (
    <DashboardLayout>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          
          <h4 className="fw-bold mb-4">Account Settings</h4>

          {/* Profile Settings */}
          <div className="card-custom border-0 bg-white mb-4">
            <h5 className="fw-bold border-bottom pb-3 mb-4">Profile Information</h5>
            
            <div className="d-flex align-items-center gap-4 mb-4">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                alt="Profile" 
                className="rounded-circle border"
                width="80" 
                height="80" 
              />
              <div>
                <Button variant="outline-primary" className="btn-sm px-3 mb-2 me-2">Change Avatar</Button>
                <button className="btn btn-sm btn-link text-danger text-decoration-none px-0">Remove</button>
              </div>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              <div className="row g-3 mb-3">
                <div className="col-12 col-md-6">
                  <InputField label="Full Name" defaultValue="Felix Developer" />
                </div>
                <div className="col-12 col-md-6">
                  <InputField label="Username" defaultValue="felixdev" />
                </div>
              </div>
              
              <div className="mb-3">
                <label className="form-label fw-medium text-muted">Bio</label>
                <textarea 
                  className="form-control p-3 rounded-3 bg-light border-0" 
                  rows="3" 
                  defaultValue="Software engineer passionate about web technologies and user interfaces."
                ></textarea>
              </div>
              
              <div className="d-flex justify-content-end">
                <Button>Save Changes</Button>
              </div>
            </form>
          </div>

          {/* Password Settings */}
          <div className="card-custom border-0 bg-white mb-4">
            <h5 className="fw-bold border-bottom pb-3 mb-4">Change Password</h5>
            
            <form onSubmit={(e) => e.preventDefault()}>
              <InputField label="Current Password" type="password" />
              <div className="row g-3 mb-3">
                <div className="col-12 col-md-6">
                  <InputField label="New Password" type="password" />
                </div>
                <div className="col-12 col-md-6">
                  <InputField label="Confirm New Password" type="password" />
                </div>
              </div>
              
              <div className="d-flex justify-content-end">
                <Button>Update Password</Button>
              </div>
            </form>
          </div>

          {/* Notification Settings */}
          <div className="card-custom border-0 bg-white">
            <h5 className="fw-bold border-bottom pb-3 mb-4">Notification Preferences</h5>
            
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h6 className="fw-medium mb-1">Email Notifications</h6>
                <p className="text-muted small mb-0">Receive emails when someone votes on your polls.</p>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" defaultChecked />
              </div>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h6 className="fw-medium mb-1">Push Notifications</h6>
                <p className="text-muted small mb-0">Receive push notifications for comments and likes.</p>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" defaultChecked />
              </div>
            </div>

            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="fw-medium mb-1">Weekly Digest</h6>
                <p className="text-muted small mb-0">A weekly summary of your poll activity.</p>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" />
              </div>
            </div>

          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
