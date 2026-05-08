import React, { useState, useEffect } from 'react';
import { Search, Bell, Plus, User, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const StreamingNavbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed-top transition-all duration-300 px-4 py-3 d-flex align-items-center justify-content-between ${scrolled ? 'glass' : 'bg-transparent'}`} style={{ zIndex: 1000 }}>
      <div className="d-flex align-items-center gap-3">
        <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
          <div className="rounded-3 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', backgroundColor: '#2F2FE4' }}>
            <span className="text-white fw-black fs-5">P</span>
          </div>
          <span className="text-white fw-black fs-4 tracking-tighter">Pollify</span>
        </Link>
      </div>


      <div className="flex-grow-1 mx-lg-5 d-none d-md-block" style={{ maxWidth: '600px' }}>
        <div className="position-relative">
          <Search className="position-absolute translate-middle-y text-secondary" style={{ left: '1rem', top: '50%' }} size={18} />
          <input 
            type="text" 
            placeholder="Search polls, creators, categories..."
            className="form-control bg-dark border-secondary rounded-pill py-2 text-white ps-5"
            style={{ backgroundColor: 'rgba(31, 41, 55, 0.5) !important' }}
          />
        </div>
      </div>

      <div className="d-flex align-items-center gap-3 gap-sm-4">
        <Link to="/create-poll" className="btn btn-primary d-none d-sm-flex align-items-center gap-2 fw-bold px-4 py-2 rounded-3 border-0" style={{ backgroundColor: 'var(--primary-accent)' }}>
          <Plus size={18} />
          <span>Create Poll</span>
        </Link>
        
        <button className="btn position-relative text-secondary p-0 border-0 hover-white">
          <Bell size={22} />
          <span className="position-absolute top-0 start-100 translate-middle p-1 bg-success border border-dark rounded-circle"></span>
        </button>

        <div className="d-flex align-items-center gap-2 cursor-pointer">
          <div className="rounded-circle border border-secondary overflow-hidden" style={{ width: '40px', height: '40px' }}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-100 h-100 object-fit-cover" />
          </div>
          <span className="text-white fw-bold d-none d-lg-block small">John Doe</span>
        </div>
      </div>
    </nav>
  );

};

export default StreamingNavbar;
