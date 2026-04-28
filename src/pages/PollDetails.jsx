import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import PollCard from '../components/ui/PollCard';
import Button from '../components/ui/Button';
import InputField from '../components/ui/InputField';

const pollData = {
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
};

const PollDetails = () => {
  return (
    <MainLayout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <PollCard {...pollData} />

            {/* Comments Section */}
            <div className="card-custom border-0 bg-white mt-4">
              <h5 className="fw-bold mb-4">Comments (24)</h5>
              
              <div className="d-flex gap-3 mb-4">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="rounded-circle" width="40" height="40" />
                <div className="flex-grow-1">
                  <InputField placeholder="Write a comment..." className="mb-2" />
                  <div className="d-flex justify-content-end">
                    <Button>Post Comment</Button>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-4">
                {/* Single Comment */}
                <div className="d-flex gap-3">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jane" alt="User" className="rounded-circle" width="40" height="40" />
                  <div>
                    <div className="bg-light p-3 rounded-3">
                      <h6 className="fw-bold mb-1">Jane Doe</h6>
                      <p className="mb-0 text-muted small">React's ecosystem is just too large to ignore right now.</p>
                    </div>
                    <div className="d-flex gap-3 mt-1 ms-2">
                      <button className="btn btn-link p-0 text-muted text-decoration-none small">Like</button>
                      <button className="btn btn-link p-0 text-muted text-decoration-none small">Reply</button>
                      <small className="text-muted">1 hour ago</small>
                    </div>
                  </div>
                </div>

                {/* Single Comment */}
                <div className="d-flex gap-3">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mike" alt="User" className="rounded-circle" width="40" height="40" />
                  <div>
                    <div className="bg-light p-3 rounded-3">
                      <h6 className="fw-bold mb-1">Mike Smith</h6>
                      <p className="mb-0 text-muted small">Svelte is definitely the future. The developer experience is unmatched.</p>
                    </div>
                    <div className="d-flex gap-3 mt-1 ms-2">
                      <button className="btn btn-link p-0 text-muted text-decoration-none small">Like (5)</button>
                      <button className="btn btn-link p-0 text-muted text-decoration-none small">Reply</button>
                      <small className="text-muted">30 mins ago</small>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default PollDetails;
