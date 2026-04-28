import React from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import { BarChart3, Users, Zap } from 'lucide-react';

const LandingPage = () => {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-light-section py-5 py-lg-6 text-center">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-8">
              <h1 className="display-4 fw-bold text-primary-custom mb-4" style={{ letterSpacing: '-1px' }}>
                The future of decisions starts here.
              </h1>
              <p className="lead text-muted mb-5 px-md-5">
                Create polls, gather opinions, and make smarter decisions with Pollify. The fastest way to know what people really think.
              </p>
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                <Link to="/create-poll" className="btn btn-primary-custom btn-lg px-5 rounded-pill">
                  Create Poll
                </Link>
                <Link to="/explore" className="btn btn-outline-secondary btn-lg px-5 rounded-pill bg-white">
                  Explore Polls
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container py-5">
          <div className="row g-4 text-center">
            <div className="col-12 col-md-4">
              <div className="card-custom h-100 border-0">
                <div className="d-inline-flex bg-light p-3 rounded-circle text-primary-custom mb-4">
                  <Zap size={32} />
                </div>
                <h4 className="fw-bold mb-3">Lightning Fast</h4>
                <p className="text-muted">Create a poll in seconds and share it instantly across all your networks.</p>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="card-custom h-100 border-0">
                <div className="d-inline-flex bg-light p-3 rounded-circle text-primary-custom mb-4">
                  <Users size={32} />
                </div>
                <h4 className="fw-bold mb-3">Engage Audiences</h4>
                <p className="text-muted">Reach your audience where they are and gather meaningful insights effortlessly.</p>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="card-custom h-100 border-0">
                <div className="d-inline-flex bg-light p-3 rounded-circle text-primary-custom mb-4">
                  <BarChart3 size={32} />
                </div>
                <h4 className="fw-bold mb-3">Real-time Analytics</h4>
                <p className="text-muted">Watch the results come in live with beautiful, easy-to-understand charts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-5 bg-light-section">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold">How it Works</h2>
            <p className="text-muted">Three simple steps to better decisions.</p>
          </div>
          <div className="row align-items-center g-5">
            <div className="col-12 col-md-6 order-2 order-md-1">
              <div className="card-custom border-0 bg-white p-5 text-center">
                <img src="https://api.dicebear.com/7.x/shapes/svg?seed=pollify&backgroundColor=2F2FE4" alt="Illustration" className="img-fluid rounded" style={{ maxWidth: '300px' }} />
              </div>
            </div>
            <div className="col-12 col-md-6 order-1 order-md-2">
              <div className="d-flex mb-4">
                <div className="flex-shrink-0">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '40px', height: '40px', backgroundColor: 'var(--primary-color) !important' }}>1</div>
                </div>
                <div className="ms-3">
                  <h5 className="fw-bold mb-1">Create your poll</h5>
                  <p className="text-muted">Write your question and add options.</p>
                </div>
              </div>
              <div className="d-flex mb-4">
                <div className="flex-shrink-0">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '40px', height: '40px', backgroundColor: 'var(--primary-color) !important' }}>2</div>
                </div>
                <div className="ms-3">
                  <h5 className="fw-bold mb-1">Share with everyone</h5>
                  <p className="text-muted">Send the link to your friends, family, or followers.</p>
                </div>
              </div>
              <div className="d-flex">
                <div className="flex-shrink-0">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '40px', height: '40px', backgroundColor: 'var(--primary-color) !important' }}>3</div>
                </div>
                <div className="ms-3">
                  <h5 className="fw-bold mb-1">Analyze the results</h5>
                  <p className="text-muted">Watch the votes roll in and view detailed analytics.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 text-center">
        <div className="container py-5">
          <div className="card-custom bg-primary text-white border-0 py-5" style={{ backgroundColor: 'var(--primary-color) !important' }}>
            <h2 className="fw-bold mb-3 text-white">Ready to make a decision?</h2>
            <p className="mb-4 text-white-50">Join thousands of users who trust Pollify.</p>
            <Link to="/register" className="btn btn-light btn-lg px-5 rounded-pill fw-bold text-primary-custom">
              Get Started for Free
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default LandingPage;
