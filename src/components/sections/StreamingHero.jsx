import React from 'react';
import { Play, Info, BarChart2 } from 'lucide-react';

const StreamingHero = ({ featuredPoll }) => {
  return (
    <div className="position-relative w-100 overflow-hidden d-flex align-items-center" style={{ height: '85vh', minHeight: '650px', backgroundColor: '#0B0F19' }}>
      {/* Background Image */}
      <div className="position-absolute inset-0">
        <img 
          src={featuredPoll.heroImage || "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2000&auto=format&fit=crop"} 
          alt="Featured Poll"
          className="w-100 h-100 object-fit-cover"
          style={{ opacity: '0.6' }}
        />
        {/* Overlays */}
        <div className="position-absolute inset-0" style={{ background: 'linear-gradient(to right, #0B0F19 10%, rgba(11, 15, 25, 0.7) 50%, transparent)' }}></div>
        <div className="position-absolute inset-0" style={{ background: 'linear-gradient(to top, #0B0F19 5%, transparent 40%)' }}></div>
      </div>

      {/* Content */}
      <div className="position-relative z-index-20 px-4 px-lg-5 pt-5" style={{ maxWidth: '900px', marginLeft: '4%' }}>
        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="badge rounded-pill d-flex align-items-center gap-2 px-3 py-2 border-0" style={{ fontSize: '11px', backgroundColor: '#3B82F6', color: '#fff', fontWeight: '900' }}>
            <div className="rounded-circle bg-black animate-pulse" style={{ width: '6px', height: '6px' }}></div>
            FEATURED POLL
          </div>
          <span className="text-white fw-bold d-flex align-items-center gap-2" style={{ fontSize: '13px', opacity: '0.9' }}>
            <BarChart2 size={18} className="text-white" />
            {featuredPoll.voteCount || '4.2k'} Votes
          </span>
        </div>

        <h1 className="text-white fw-black display-3 display-lg-1 mb-4 tracking-tighter lh-sm shadow-text">
          {featuredPoll.title || "The future of decisions starts here."}
        </h1>

        <p className="fs-5 text-white fw-medium mb-5 max-w-2xl lh-base d-none d-md-block shadow-text" style={{ opacity: '0.9' }}>
          {featuredPoll.description || "Join the community in shaping the next generation of digital experiences. Cast your vote on our most anticipated polls and see real-time insights."}
        </p>

        <div className="d-flex flex-wrap gap-3 mt-5">
          <button className="btn btn-light btn-lg rounded-3 fw-black d-flex align-items-center justify-content-center gap-3 px-5 py-3 transition-all hover-scale border-0">
            <Play size={20} fill="black" />
            Vote Now
          </button>
          <button className="btn btn-outline-light btn-lg rounded-3 fw-black d-flex align-items-center justify-content-center gap-3 px-5 py-3 transition-all border-1" style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}>
            <Info size={24} />
            Details
          </button>
        </div>
      </div>

      {/* Bottom Fade Gradient for content row merge */}
      <div className="position-absolute bottom-0 start-0 end-0 h-25" style={{ background: 'linear-gradient(to top, #0B0F19, transparent)' }}></div>
    </div>
  );




};

export default StreamingHero;
