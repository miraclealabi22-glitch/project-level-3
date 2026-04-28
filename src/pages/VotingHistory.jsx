import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const votingHistoryData = [
  {
    id: 1,
    pollQuestion: "What's the best JavaScript framework in 2024?",
    creator: "Alex Johnson",
    votedOption: "React",
    dateVoted: "2 hours ago",
    status: "Active"
  },
  {
    id: 2,
    pollQuestion: "Should remote work be the standard?",
    creator: "Sarah Smith",
    votedOption: "Yes, absolutely",
    dateVoted: "1 day ago",
    status: "Active"
  },
  {
    id: 3,
    pollQuestion: "Light mode or Dark mode?",
    creator: "Design Daily",
    votedOption: "Dark Mode",
    dateVoted: "3 days ago",
    status: "Closed"
  }
];

const VotingHistory = () => {
  return (
    <DashboardLayout>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          
          <div className="mb-4">
            <h4 className="fw-bold mb-0">Voting History</h4>
            <p className="text-muted">Polls you have participated in.</p>
          </div>

          <div className="d-flex flex-column gap-3">
            {votingHistoryData.map(item => (
              <div key={item.id} className="card-custom border-0 bg-white p-4">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                  <div>
                    <h5 className="fw-bold mb-2">
                      <Link to="/poll-details" className="text-decoration-none text-dark">{item.pollQuestion}</Link>
                    </h5>
                    <div className="d-flex align-items-center gap-2 text-muted small">
                      <span>By {item.creator}</span>
                      <span>•</span>
                      <span>Voted {item.dateVoted}</span>
                    </div>
                  </div>
                  
                  <div className="bg-light px-4 py-3 rounded-3 border border-success-subtle text-success d-flex align-items-center gap-2" style={{ minWidth: '200px' }}>
                    <CheckCircle2 size={18} />
                    <div>
                      <small className="d-block text-muted" style={{ fontSize: '11px' }}>You voted for:</small>
                      <span className="fw-bold">{item.votedOption}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default VotingHistory;
