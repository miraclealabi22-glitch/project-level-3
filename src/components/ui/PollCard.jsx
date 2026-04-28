import React from 'react';
import { ThumbsUp, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';

const PollCard = ({ 
  userAvatar, 
  username, 
  timePosted, 
  question, 
  options = [], 
  hasVoted = false,
  totalVotes = 0
}) => {
  return (
    <div className="card-custom mb-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex align-items-center gap-3">
          <img src={userAvatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=default"} alt="User" className="rounded-circle" width="40" height="40" />
          <div>
            <h6 className="mb-0 fw-bold">{username}</h6>
            <small className="text-muted">{timePosted}</small>
          </div>
        </div>
        <button className="btn btn-link text-muted p-0"><MoreHorizontal size={20}/></button>
      </div>

      {/* Question */}
      <h5 className="fw-bold mb-3">{question}</h5>

      {/* Options */}
      <div className="d-flex flex-column gap-2 mb-4">
        {options.map((option, index) => {
          const percentage = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
          return (
            <div key={index} className="position-relative">
              {hasVoted ? (
                <div className="border rounded p-2 position-relative overflow-hidden" style={{ borderColor: 'var(--border-color)' }}>
                  <div 
                    className="position-absolute top-0 start-0 h-100" 
                    style={{ 
                      width: `${percentage}%`, 
                      backgroundColor: 'var(--primary-color)', 
                      opacity: '0.1',
                      transition: 'width 0.5s ease'
                    }} 
                  />
                  <div className="d-flex justify-content-between position-relative z-1">
                    <span className="fw-medium">{option.text}</span>
                    <span className="fw-bold text-primary-custom">{percentage}%</span>
                  </div>
                </div>
              ) : (
                <label className="border rounded p-2 d-flex align-items-center gap-2 cursor-pointer" style={{ cursor: 'pointer' }}>
                  <input type="radio" name={`poll-${question}`} className="form-check-input mt-0" />
                  <span>{option.text}</span>
                </label>
              )}
            </div>
          );
        })}
      </div>

      {!hasVoted && (
        <button className="btn btn-primary-custom w-100 mb-4">Vote Now</button>
      )}

      {/* Footer Actions */}
      <div className="d-flex justify-content-between align-items-center border-top pt-3 text-muted">
        <button className="btn btn-link text-muted p-0 text-decoration-none d-flex align-items-center gap-2">
          <ThumbsUp size={18} /> <small>Like</small>
        </button>
        <button className="btn btn-link text-muted p-0 text-decoration-none d-flex align-items-center gap-2">
          <MessageCircle size={18} /> <small>Comment</small>
        </button>
        <button className="btn btn-link text-muted p-0 text-decoration-none d-flex align-items-center gap-2">
          <Share2 size={18} /> <small>Share</small>
        </button>
      </div>
    </div>
  );
};

export default PollCard;
