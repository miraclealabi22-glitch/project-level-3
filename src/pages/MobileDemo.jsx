import React, { useState } from 'react';
import { 
  Home, Search, Compass, Play, MessageCircle, Heart, PlusSquare, 
  Menu, MoreHorizontal, Send, Bookmark, User, Bell, Plus, Circle, CheckCircle
} from 'lucide-react';
import '../styles/PollifyDesktop.css';
import catImage from '../images/cat-poll.png';
import carImage from '../images/car-poll.png';

const Sidebar = () => (
  <div className="desktop-sidebar">
    <div className="sidebar-logo">Pollify</div>
    <div className="nav-links">
      <div className="nav-link"><Home /> <span>Home</span></div>
      <div className="nav-link"><Search /> <span>Search</span></div>
      <div className="nav-link"><Compass /> <span>Explore</span></div>
      <div className="nav-link"><Play /> <span>Reels</span></div>
      <div className="nav-link"><MessageCircle /> <span>Messages</span></div>
      <div className="nav-link"><Heart /> <span>Notifications</span></div>
      <div className="nav-link"><PlusSquare /> <span>Create</span></div>
      <div className="nav-link"><User /> <span>Profile</span></div>
    </div>
    <div className="nav-link" style={{ marginTop: 'auto' }}><Menu /> <span>More</span></div>
  </div>
);

const MobileHeader = () => (
  <div className="mobile-top-header">
    <div className="sidebar-logo" style={{ marginBottom: 0, paddingLeft: 0, fontSize: 22 }}>Pollify</div>
    <div style={{ display: 'flex', gap: 20 }}>
       <Heart size={24} />
       <MessageCircle size={24} />
    </div>
  </div>
);

const MobileTabBar = () => {
  const [active, setActive] = useState('home');
  return (
    <div className="mobile-tab-bar">
      <div className={`tab-item ${active === 'home' ? 'active' : ''}`} onClick={() => setActive('home')}>
        <Home size={26} strokeWidth={active === 'home' ? 2.5 : 2} />
      </div>
      <div className={`tab-item ${active === 'search' ? 'active' : ''}`} onClick={() => setActive('search')}>
        <Search size={26} strokeWidth={active === 'search' ? 2.5 : 2} />
      </div>
      <div className={`tab-item ${active === 'create' ? 'active' : ''}`} onClick={() => setActive('create')}>
        <PlusSquare size={26} strokeWidth={active === 'create' ? 2.5 : 2} />
      </div>
      <div className={`tab-item ${active === 'reels' ? 'active' : ''}`} onClick={() => setActive('reels')}>
        <Play size={26} strokeWidth={active === 'reels' ? 2.5 : 2} />
      </div>
      <div className={`tab-item ${active === 'profile' ? 'active' : ''}`} onClick={() => setActive('profile')}>
        <User size={26} strokeWidth={active === 'profile' ? 2.5 : 2} />
      </div>
    </div>
  );
};

const StoriesBar = () => {
  const users = ['momon', 'faza', 'nola', 'zhofran', 'miracle', 'tech_guru', 'cat_lover'];
  return (
    <div className="stories-bar">
      {users.map(user => (
        <div key={user} className="story-item">
          <div className="story-avatar-ring">
            <div className="story-avatar-inner"></div>
          </div>
          <span className="story-name">{user}</span>
        </div>
      ))}
    </div>
  );
};

const InteractivePoll = ({ options }) => {
  const [votedId, setVotedId] = useState(null);

  const totalVotes = options.reduce((sum, opt) => sum + opt.votes, 0) || 1; // Prevent div by 0

  return (
    <div className="poll-interaction-mobile" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      gap: 12, 
      padding: '20px 0', 
      margin: '12px 0 0 0', 
      background: 'transparent',
      borderRadius: '12px',
      border: 'none',
      width: '100%',
      boxSizing: 'border-box',
      overflow: 'visible'
    }}>
      {options.map((option, index) => {
        const percentage = Math.round((option.votes / totalVotes) * 100);
        const isVoted = votedId !== null;
        const isSelected = votedId === option.id;

        return (
          <div 
            key={option.id}
            onClick={() => !isVoted && setVotedId(option.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              cursor: isVoted ? 'default' : 'pointer',
              padding: '12px 0',
              borderRadius: '8px',
              transition: 'all 0.3s ease',
              opacity: isVoted && !isSelected ? 0.6 : 1,
              width: '100%',
              boxSizing: 'border-box',
              overflow: 'visible'
            }}
          >
            {/* Radio Button */}
            <div>
              {isSelected ? (
                 <CheckCircle size={24} fill="#2F2FE4" color="#FFF" />
              ) : (
                 <Circle size={24} color={isVoted ? "#48484A" : "#8E8E93"} strokeWidth={1.5} />
              )}
            </div>
            
            {/* Content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 15, fontWeight: isSelected ? 700 : 500, color: '#FFF' }}>
                  {option.text}
                </span>
                {isVoted && (
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#FFF' }}>
                    {option.votes}
                  </span>
                )}
              </div>
              
              {/* Thin Progress Bar */}
              {isVoted && (
                <div style={{ width: '100%', height: 6, background: 'rgba(255, 255, 255, 0.05)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ 
                    width: `${percentage}%`, 
                    height: '100%', 
                    background: isSelected ? '#2F2FE4' : '#48484A',
                    transition: 'width 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)'
                  }} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const PollPost = ({ user, time, image, question, votes, pollOptions }) => (
  <div className="poll-post">
    <div className="post-header">
      <div className="post-user-info">
        <div className="post-avatar"></div>
        <span className="post-username">{user}</span>
        <span className="post-time">• {time}</span>
      </div>
      <MoreHorizontal size={20} className="action-icon" />
    </div>
    
    <div className="post-media">
      <img src={image} alt="Poll" />
    </div>
    
    <div className="post-actions">
      <div className="action-icons">
        <Heart size={24} className="action-icon" />
        <MessageCircle size={24} className="action-icon" />
        <Send size={24} className="action-icon" />
      </div>
      <Bookmark size={24} className="action-icon" />
    </div>
    
    <div className="post-likes">{votes} votes</div>
    
    <div className="post-caption">
      <b>{user}</b> {question}
    </div>
    
    <InteractivePoll options={pollOptions} />
    
    <div style={{ color: '#A8A8A8', fontSize: 13, marginTop: 14, cursor: 'pointer', padding: '0 16px' }}>
      View all 48 comments
    </div>
  </div>
);

const RightPanel = (
  
) => (
  
  <div className="right-panel">
    <div className="user-profile-row">
      <div className="user-profile-info">
        <div className="profile-avatar-lg"></div>
        <div>
          <div className="profile-handle">miracle_dev</div>
          <div className="profile-name">Miracle Alabi</div>
        </div>
      </div>
      <span className="switch-btn">Switch</span>
    </div>
    
    <div className="suggestions-header">
      <span className="suggestions-title">Suggested for you</span>
      <span className="see-all-btn">See All</span>
    </div>
    
    {[1, 2, 3, 4, 5].map(i => (
      <div key={i} className="suggestion-item">
        <div className="suggestion-info">
          <div className="suggestion-avatar"></div>
          <div>
            <div className="profile-handle">suggested_user_{i}</div>
            <div className="profile-name" style={{ fontSize: 12 }}>Followed by momon + {i} others</div>
          </div>
        </div>
        <span className="follow-btn">Follow</span>
      </div>
    ))}
    
    <div style={{ marginTop: 40, fontSize: 12, color: '#737373', display: 'flex', flexWrap: 'wrap', gap: '4px 8px' }}>
      <span>About</span><span>Help</span><span>Press</span><span>API</span><span>Jobs</span><span>Privacy</span><span>Terms</span>
    </div>
    <div style={{ marginTop: 20, fontSize: 12, color: '#737373' }}>
      © 2026 POLLIFY FROM META-LEVEL{c}
    </div>
  </div>
);

const MobileDemo = () => {
  return (
    <div className="pollify-app-container">
      <Sidebar />
      <MobileHeader />
      
      <main className="main-content">
        <div className="feed-container">
          <StoriesBar />
          
          <PollPost 
            user="momon"
            time="5h"
            image={catImage}
            question="Hi Faza! Do you like this incredibly fluffy Cat? 🐱✨"
            votes="1,241"
            pollOptions={[
              { id: 1, text: 'Yes!', votes: 840 },
              { id: 2, text: 'No!', votes: 160 }
            ]}
          />
          
          <PollPost 
            user="tech_guru"
            time="12h"
            image={carImage}
            question="What do we think about this vintage blue beast? 🏎️💨"
            votes="3,892"
            pollOptions={[
              { id: 1, text: 'Absolutely', votes: 2900 },
              { id: 2, text: 'Not my style', votes: 992 }
            ]}
          />
        </div>
        
        <RightPanel />
      </main>

      <MobileTabBar />
    </div>
  );
};

export default MobileDemo;
