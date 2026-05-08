import React from 'react';
import { Play, Info, User } from 'lucide-react';

const PollPosterCard = ({ poll }) => {
  return (
    <div className="flex-shrink-0 group cursor-pointer" style={{ width: '200px' }}>
      <div className="position-relative rounded-3 overflow-hidden mb-2 transition-all duration-500 hover-scale-poster poster-shadow" style={{ aspectRatio: '2/3' }}>
        {/* Thumbnail */}
        <img 
          src={poll.thumbnail || `https://images.unsplash.com/photo-1593642532400-2682810df593?q=80&w=800&auto=format&fit=crop`} 
          alt={poll.title} 
          className="w-100 h-100 object-fit-cover transition-transform duration-700"
        />
        
        {/* Gradient Overlay */}
        <div className="position-absolute inset-0 bg-gradient-dark-overlay transition-opacity"></div>
        
        {/* Hover Overlay Details */}
        <div className="position-absolute bottom-0 start-0 end-0 p-3 translate-y-3 opacity-0 hover-reveal transition-all duration-300">
          <div className="d-flex gap-2 mb-2">
            <button className="btn btn-primary btn-sm flex-grow-1 fw-bold d-flex align-items-center justify-content-center gap-2 border-0" style={{ backgroundColor: 'var(--primary-accent)' }}>
              <Play size={14} fill="currentColor" />
              Vote
            </button>
            <button className="btn btn-dark btn-sm d-flex align-items-center justify-content-center border-0" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
              <Info size={16} />
            </button>
          </div>
          <p className="text-secondary small mb-0 line-clamp-2" style={{ fontSize: '10px' }}>{poll.description || 'Join the discussion and cast your vote on this trending topic.'}</p>
        </div>

        {/* Badge */}
        {poll.isTrending && (
          <div className="position-absolute top-0 start-0 m-2 text-white fw-black px-2 py-1 rounded small d-flex align-items-center gap-1" style={{ fontSize: '9px', backgroundColor: '#3B82F6' }}>
            <div className="rounded-circle bg-black animate-pulse" style={{ width: '4px', height: '4px' }}></div>
            TRENDING
          </div>
        )}

      </div>

      <div className="px-1">
        <h3 className="text-white fw-bold small mb-1 text-truncate transition-colors hover-text-primary">{poll.title}</h3>
        <div className="d-flex align-items-center gap-2 text-secondary">
          <div className="rounded-circle bg-dark d-flex align-items-center justify-content-center" style={{ width: '16px', height: '16px' }}>
            <User size={10} />
          </div>
          <span className="fw-medium" style={{ fontSize: '10px' }}>{poll.creator || 'Anonymous'}</span>
        </div>
      </div>
    </div>
  );

};

export default PollPosterCard;
