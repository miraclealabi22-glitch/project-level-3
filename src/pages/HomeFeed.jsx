import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import PollCard from '../components/ui/PollCard';
import { TrendingUp } from 'lucide-react';

const mockPolls = [
  {
    id: 1,
    username: "Alex Johnson",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    timePosted: "2 hours ago",
    question: "What's the best JavaScript framework in 2024?",
    options: [
      { text: "React", votes: 450 },
      { text: "Vue", votes: 120 },
      { text: "Angular", votes: 80 },
      { text: "Svelte", votes: 200 }
    ],
    totalVotes: 850,
    hasVoted: true
  },
  {
    id: 2,
    username: "Sarah Smith",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    timePosted: "5 hours ago",
    question: "Should remote work be the standard for tech companies?",
    options: [
      { text: "Yes, absolutely", votes: 0 },
      { text: "No, hybrid is better", votes: 0 },
      { text: "No, office only", votes: 0 }
    ],
    totalVotes: 0,
    hasVoted: false
  }
];

const HomeFeed = () => {
  return (
    <DashboardLayout>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          
          {/* Trending Section */}
          <div className="card-custom mb-4 border-0 bg-white">
            <div className="d-flex align-items-center gap-2 mb-3">
              <TrendingUp className="text-primary-custom" size={24} />
              <h5 className="fw-bold mb-0">Trending Topics</h5>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <span className="badge rounded-pill bg-light text-primary-custom px-3 py-2 border">#TechTrends</span>
              <span className="badge rounded-pill bg-light text-primary-custom px-3 py-2 border">#RemoteWork</span>
              <span className="badge rounded-pill bg-light text-primary-custom px-3 py-2 border">#AI2024</span>
              <span className="badge rounded-pill bg-light text-primary-custom px-3 py-2 border">#WebDev</span>
            </div>
          </div>

          {/* Feed */}
          <div className="d-flex flex-column gap-4">
            {mockPolls.map(poll => (
              <PollCard key={poll.id} {...poll} />
            ))}
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default HomeFeed;
