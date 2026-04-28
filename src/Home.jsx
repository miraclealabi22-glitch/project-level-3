import React from 'react';
import MainLayout from './components/layout/MainLayout';
import StatCard from './components/dashboard/StatCard';
import ParticipationChart from './components/dashboard/ParticipationChart';
import AuthorityAccess from './components/dashboard/AuthorityAccess';
import SecurityStatus from './components/dashboard/SecurityStatus';
import ElectionsTable from './components/dashboard/ElectionsTable';
import Footer from './components/common/Footer';
import { Download, Users, Inbox, BarChart, ShieldCheck } from 'lucide-react';

const Home = () => {
  return (
    <MainLayout>
      <div className="d-flex flex-column gap-5">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-end">
          <div>
            <small className="text-uppercase text-muted fw-bold" style={{ fontSize: '11px', letterSpacing: '1px' }}>System Overview</small>
            <h1 className="fw-bold mb-0" style={{ fontSize: '2.5rem', color: '#1A1953', marginTop: '4px' }}>Command Center</h1>
          </div>
          <button className="btn btn-light border py-2 px-4 fw-bold shadow-sm d-flex align-items-center gap-2" 
            style={{ backgroundColor: '#F3F4F6', color: '#1A1953', borderRadius: '10px' }}>
            <Download size={18} />
            Export System Report
          </button>
        </div>

        {/* Stats Grid */}
        <div className="row g-4">
          <div className="col-md-3">
            <StatCard 
              icon={<Users size={24} />} 
              value="1.2M" 
              label="Total Registered Voters" 
            />
          </div>
          <div className="col-md-3">
            <StatCard 
              icon={<Inbox size={24} />} 
              value="5" 
              label="Ongoing Elections" 
            />
          </div>
          <div className="col-md-3">
            <StatCard 
              icon={<BarChart size={24} />} 
              value="45.2K" 
              label="Total Votes Today" 
            />
          </div>
          <div className="col-md-3">
            <StatCard 
              icon={<ShieldCheck size={24} />} 
              value="Optimal" 
              label="System Health" 
              valueColor="#162E93"
            />
          </div>
        </div>

        {/* Charts and Status Grid */}
        <div className="row g-4">
          <div className="col-lg-8">
            <ParticipationChart />
          </div>
          <div className="col-lg-4 d-flex flex-column gap-4">
            <AuthorityAccess />
            <SecurityStatus />
          </div>
        </div>

        {/* Elections Table */}
        <ElectionsTable />

        <Footer />
      </div>
    </MainLayout>
  );
};

export default Home;