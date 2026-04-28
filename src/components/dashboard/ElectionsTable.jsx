import React from 'react';
import { Search, Filter, MoreHorizontal } from 'lucide-react';

const ElectionsTable = () => {
  const elections = [
    { 
      title: '2024 National Assembly', 
      type: 'General Election • Legislative', 
      start: 'Nov 12, 2024', 
      end: 'Nov 14, 2024', 
      status: 'SCHEDULED', 
      statusClass: 'badge-scheduled',
      action: 'Manage'
    },
    { 
      title: 'Metropolitan Council Vote', 
      type: 'Local Election • Municipal', 
      start: 'Dec 05, 2024', 
      end: 'Dec 06, 2024', 
      status: 'DRAFT', 
      statusClass: 'badge-draft',
      action: 'Edit'
    },
    { 
      title: 'Education Board Referendum', 
      type: 'Policy Vote • Educational', 
      start: 'Jan 15, 2025', 
      end: 'Jan 16, 2025', 
      status: 'SCHEDULED', 
      statusClass: 'badge-scheduled',
      action: 'Manage'
    },
  ];

  return (
    <div className="card-custom">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold mb-0">Upcoming Elections</h5>
        <div className="d-flex gap-3 text-muted">
          <Filter size={20} cursor="pointer" />
          <Search size={20} cursor="pointer" />
        </div>
      </div>
      
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr className="text-uppercase text-muted" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>
              <th className="border-0 ps-0">Election Title</th>
              <th className="border-0">Start Date</th>
              <th className="border-0">End Date</th>
              <th className="border-0">Status</th>
              <th className="border-0 text-end pe-0">Action</th>
            </tr>
          </thead>
          <tbody>
            {elections.map((election, index) => (
              <tr key={index}>
                <td className="ps-0 py-3">
                  <div className="fw-bold text-dark">{election.title}</div>
                  <small className="text-muted">{election.type}</small>
                </td>
                <td className="text-muted">{election.start}</td>
                <td className="text-muted">{election.end}</td>
                <td>
                  <span className={election.statusClass}>{election.status}</span>
                </td>
                <td className="text-end pe-0">
                  <button className="btn btn-link text-primary-custom fw-bold text-decoration-none p-0">
                    {election.action}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ElectionsTable;
