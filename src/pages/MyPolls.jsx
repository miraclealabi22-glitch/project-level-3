import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Edit2, Trash2, BarChart2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const myPollsData = [
  {
    id: 1,
    question: "Which state management library do you prefer in React?",
    votes: 342,
    status: "Active",
    date: "Oct 24, 2024"
  },
  {
    id: 2,
    question: "What time should the team meeting be?",
    votes: 12,
    status: "Closed",
    date: "Oct 20, 2024"
  }
];

const MyPolls = () => {
  return (
    <DashboardLayout>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0">My Polls</h4>
            <Link to="/create-poll" className="btn btn-primary-custom px-4">Create New</Link>
          </div>

          <div className="card-custom border-0 bg-white p-0 overflow-hidden">
            <div className="table-responsive">
              <table className="table table-hover mb-0 align-middle">
                <thead className="table-light">
                  <tr>
                    <th className="px-4 py-3 text-muted fw-medium border-0">Poll Question</th>
                    <th className="px-4 py-3 text-muted fw-medium border-0">Status</th>
                    <th className="px-4 py-3 text-muted fw-medium border-0">Votes</th>
                    <th className="px-4 py-3 text-muted fw-medium border-0">Date</th>
                    <th className="px-4 py-3 text-muted fw-medium border-0 text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {myPollsData.map(poll => (
                    <tr key={poll.id}>
                      <td className="px-4 py-4 fw-medium">
                        <Link to="/poll-details" className="text-decoration-none text-dark">{poll.question}</Link>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`badge ${poll.status === 'Active' ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'} rounded-pill px-3`}>
                          {poll.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-muted">{poll.votes}</td>
                      <td className="px-4 py-4 text-muted">{poll.date}</td>
                      <td className="px-4 py-4 text-end">
                        <div className="d-flex gap-2 justify-content-end">
                          <Link to="/results-dashboard" className="btn btn-light btn-sm rounded-circle d-flex align-items-center justify-content-center text-primary-custom" style={{ width: '36px', height: '36px' }} title="View Results">
                            <BarChart2 size={16} />
                          </Link>
                          <button className="btn btn-light btn-sm rounded-circle d-flex align-items-center justify-content-center text-muted" style={{ width: '36px', height: '36px' }} title="Edit Poll">
                            <Edit2 size={16} />
                          </button>
                          <button className="btn btn-light btn-sm rounded-circle d-flex align-items-center justify-content-center text-danger" style={{ width: '36px', height: '36px' }} title="Delete Poll">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyPolls;
