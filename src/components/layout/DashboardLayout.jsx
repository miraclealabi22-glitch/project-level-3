import React from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';

const DashboardLayout = ({ children }) => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light-section">
      <Navbar />
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <main className="flex-grow-1 p-4" style={{ backgroundColor: 'var(--bg-light)' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
