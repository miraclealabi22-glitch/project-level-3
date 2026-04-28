import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import PollCard from '../components/ui/PollCard';
import InputField from '../components/ui/InputField';
import { Search, Filter, TrendingUp } from 'lucide-react';

const mockPolls = [
  {
    id: 1,
    username: "Alex Johnson",
    timePosted: "2 hours ago",
    question: "What's the best JavaScript framework in 2024?",
    options: [{ text: "React" }, { text: "Vue" }, { text: "Angular" }],
  },
  {
    id: 2,
    username: "Tech Insider",
    timePosted: "5 hours ago",
    question: "Will AI replace programmers by 2030?",
    options: [{ text: "Yes" }, { text: "No" }, { text: "Partially" }],
  },
  {
    id: 3,
    username: "Design Daily",
    timePosted: "1 day ago",
    question: "Light mode or Dark mode?",
    options: [{ text: "Light Mode" }, { text: "Dark Mode" }],
  }
];

const Explore = () => {
  return (
    <MainLayout>
      <div className="bg-light-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-primary-custom">Explore Polls</h2>
            <p className="text-muted">Discover what people are voting on right now.</p>
          </div>

          <div className="row justify-content-center mb-5">
            <div className="col-12 col-md-8 col-lg-6">
              <div className="d-flex gap-2">
                <div className="flex-grow-1 position-relative">
                  <Search className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={20} />
                  <input 
                    type="text" 
                    className="form-control form-control-lg rounded-pill ps-5 border-0 shadow-sm" 
                    placeholder="Search for topics, users, or questions..." 
                  />
                </div>
                <button className="btn btn-white shadow-sm rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px', backgroundColor: 'white' }}>
                  <Filter size={20} className="text-primary-custom" />
                </button>
              </div>
            </div>
          </div>

          {/* Categories / Tags */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            <button className="btn btn-primary-custom rounded-pill px-4">All</button>
            <button className="btn btn-white rounded-pill px-4 border shadow-sm bg-white text-muted">Technology</button>
            <button className="btn btn-white rounded-pill px-4 border shadow-sm bg-white text-muted">Entertainment</button>
            <button className="btn btn-white rounded-pill px-4 border shadow-sm bg-white text-muted">Politics</button>
            <button className="btn btn-white rounded-pill px-4 border shadow-sm bg-white text-muted">Sports</button>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="d-flex align-items-center gap-2 mb-4">
          <TrendingUp className="text-primary-custom" size={24} />
          <h4 className="fw-bold mb-0">Trending Right Now</h4>
        </div>

        <div className="row g-4">
          {mockPolls.map(poll => (
            <div className="col-12 col-md-6 col-lg-4" key={poll.id}>
              <PollCard {...poll} />
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Explore;
