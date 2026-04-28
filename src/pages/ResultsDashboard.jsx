import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Trophy, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const data = [
  { name: 'React', votes: 450, color: '#2F2FE4' },
  { name: 'Vue', votes: 120, color: '#162E93' },
  { name: 'Angular', votes: 80, color: '#1A1953' },
  { name: 'Svelte', votes: 200, color: '#6B7280' },
];

const ResultsDashboard = () => {
  return (
    <DashboardLayout>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          
          <div className="mb-4 d-flex justify-content-between align-items-center">
            <div>
              <h4 className="fw-bold mb-1">Poll Results</h4>
              <p className="text-muted mb-0">What's the best JavaScript framework in 2024?</p>
            </div>
            <Link to="/my-polls" className="btn btn-outline-secondary bg-white">Back</Link>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-12 col-md-4">
              <div className="card-custom border-0 bg-white">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-primary text-white p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ backgroundColor: 'var(--primary-color) !important' }}>
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="text-muted mb-0 small">Total Votes</p>
                    <h4 className="fw-bold mb-0">850</h4>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="card-custom border-0 bg-white">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-warning text-white p-3 rounded-circle d-flex align-items-center justify-content-center">
                    <Trophy size={24} />
                  </div>
                  <div>
                    <p className="text-muted mb-0 small">Leading Option</p>
                    <h4 className="fw-bold mb-0">React</h4>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="card-custom border-0 bg-white">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-info text-white p-3 rounded-circle d-flex align-items-center justify-content-center">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-muted mb-0 small">Time Remaining</p>
                    <h4 className="fw-bold mb-0">Closed</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card-custom border-0 bg-white mb-4">
            <h5 className="fw-bold mb-4">Vote Distribution</h5>
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                  <Bar dataKey="votes" radius={[4, 4, 0, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-custom border-0 bg-white">
            <h5 className="fw-bold mb-4">Winner Highlight</h5>
            <div className="d-flex align-items-center gap-4 bg-light p-4 rounded-3 border border-primary-subtle">
              <div className="bg-primary text-white p-4 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px', backgroundColor: 'var(--primary-color) !important' }}>
                <Trophy size={40} />
              </div>
              <div>
                <h3 className="fw-bold text-primary-custom mb-1">React</h3>
                <p className="text-muted mb-0">Won with 450 votes (52.9% of total votes)</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default ResultsDashboard;
