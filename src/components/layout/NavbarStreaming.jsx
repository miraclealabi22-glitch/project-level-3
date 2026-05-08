import React, { useState, useEffect } from 'react';
import { Search, Bell, Plus, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import './NavbarStreaming.css';

const NavbarStreaming = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchActive, setSearchActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar-streaming fixed-top w-100 z-1000 ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-content">
        {/* Brand Logo */}
        <Link to="/" className="navbar-logo">
          POLLIFY
        </Link>

        {/* Search Bar (Center) */}
        <div className="search-container d-none d-md-flex">
          <div className="search-wrapper">
            <Search className="search-icon" size={16} />
            <input
              type="text"
              className="search-input"
              placeholder="Search polls, categories, creators..."
              onFocus={() => setSearchActive(true)}
              onBlur={() => setSearchActive(false)}
            />
          </div>
        </div>

        {/* Actions (Right) */}
        <div className="navbar-actions">
          <button className="btn-create-poll d-none d-sm-flex">
            <Plus size={18} />
            <span>Create Poll</span>
          </button>

          <button className="btn-notification">
            <Bell size={20} />
            <span className="notification-badge"></span>
          </button>

          <div className="user-avatar">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
              alt="User Avatar"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarStreaming;
