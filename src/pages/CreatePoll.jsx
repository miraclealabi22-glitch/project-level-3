import React, { useState } from 'react';
import { 
  Home, Search, Compass, Play, MessageCircle, Heart, PlusSquare, 
  Menu, MoreHorizontal, Send, Bookmark, User, Plus, X, Image as ImageIcon, 
  Settings, ChevronRight, Globe, Lock, Clock
} from 'lucide-react';
import '../styles/PollifyDesktop.css';
import '../styles/CreatePoll.css';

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
      <div className="nav-link active"><PlusSquare /> <span>Create</span></div>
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
  const [active, setActive] = useState('create');
  return (
    <div className="mobile-tab-bar">
      <div className={`tab-item ${active === 'home' ? 'active' : ''}`} onClick={() => setActive('home')}>
        <Home size={26} />
      </div>
      <div className={`tab-item ${active === 'search' ? 'active' : ''}`} onClick={() => setActive('search')}>
        <Search size={26} />
      </div>
      <div className={`tab-item ${active === 'create' ? 'active' : ''}`} onClick={() => setActive('create')}>
        <PlusSquare size={26} strokeWidth={2.5} />
      </div>
      <div className={`tab-item ${active === 'reels' ? 'active' : ''}`} onClick={() => setActive('reels')}>
        <Play size={26} />
      </div>
      <div className={`tab-item ${active === 'profile' ? 'active' : ''}`} onClick={() => setActive('profile')}>
        <User size={26} />
      </div>
    </div>
  );
};

const CreatePoll = () => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [isPrivate, setIsPrivate] = useState(false);

  const addOption = () => {
    if (options.length < 5) {
      setOptions([...options, '']);
    }
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      const newOptions = [...options];
      newOptions.splice(index, 1);
      setOptions(newOptions);
    }
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  return (
    <div className="pollify-app-container">
      <Sidebar />
      <MobileHeader />
      
      <main className="main-content" style={{ alignItems: 'flex-start' }}>
        <div className="create-poll-container">
          {/* Left Side: Media Preview */}
          <div className="create-poll-media">
             <div className="media-placeholder">
                <ImageIcon size={64} strokeWidth={1} />
                <p>Polls look better with photos</p>
              
                <input type="file" className="share-btn" style={{ background: 'var(--primary)', color: 'white', borderRadius: '4px', padding: '8px 16px' }} />
         
             </div>
          </div>

          {/* Right Side: Form */}
          <div className="create-poll-form">
            <div className="create-poll-header">
               <h2>Create new poll</h2>
               <button className="share-btn">Share</button>
            </div>

            <div className="create-poll-body">``
               <div className="user-creation-info">
                  <div className="avatar"></div>
                  <span className="username">miracle_dev</span>
               </div>

               <div className="poll-input-area">
                  <textarea 
                    className="poll-textarea"
                    placeholder="Ask a question..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                  />
               </div>

               <div className="options-container">
                  {options.map((option, index) => (
                    <div key={index} className="option-input-wrapper">
                       <input 
                         type="text" 
                         className="option-input"
                         placeholder={`Option ${index + 1}`}
                         value={option}
                         onChange={(e) => handleOptionChange(index, e.target.value)}
                       />
                       {options.length > 2 && (
                         <button className="remove-option-btn" onClick={() => removeOption(index)}>
                            <X size={16} />
                         </button>
                       )}
                    </div>
                  ))}

                  {options.length < 5 && (
                    <button className="add-option-btn" onClick={addOption}>
                       <Plus size={18} />
                       <span>Add another option</span>
                    </button>
                  )}
               </div>

               <div className="advanced-settings">
                  <div className="setting-item">
                    <div className="setting-info">
                       <span className="setting-label">Poll Duration</span>
                       <span className="setting-desc">How long the poll will remain active</span>
                    </div>
                    <div className="setting-action d-flex align-items-center gap-1">
                       <Clock size={16} />
                       <span style={{ fontSize: 13 }}>24 Hours</span>
                       <ChevronRight size={16} />
                    </div>
                  </div>

                  <div className="setting-item" onClick={() => setIsPrivate(!isPrivate)}>
                    <div className="setting-info">
                       <span className="setting-label">Audience</span>
                       <span className="setting-desc">Who can see and vote on this poll</span>
                    </div>
                    <div className="setting-action d-flex align-items-center gap-1">
                       {isPrivate ? <Lock size={16} /> : <Globe size={16} />}
                       <span style={{ fontSize: 13 }}>{isPrivate ? 'Private' : 'Everyone'}</span>
                       <ChevronRight size={16} />
                    </div>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                       <span className="setting-label">Hide Results</span>
                       <span className="setting-desc">Keep votes hidden until poll ends</span>
                    </div>
                    <div className="setting-action">
                       <div className="form-check form-switch p-0 m-0">
                          <input className="form-check-input" type="checkbox" style={{ cursor: 'pointer' }} />
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </main>

      <MobileTabBar />
    </div>
  );
};

export default CreatePoll;

