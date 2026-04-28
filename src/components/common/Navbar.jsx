import React from 'react';
import { Search, Bell, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg border-bottom bg-white py-3 sticky-top">
      <div className="container-fluid px-4">
        {/* Logo/Brand */}
        <Link to="/" className="navbar-brand fw-bold fs-4 text-primary-custom" style={{ letterSpacing: '-0.5px' }}>
          Pollify
        </Link>
        
        {/* Toggle Button for Mobile */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Main Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-4 gap-3">
            <li className="nav-item">
              <Link className="nav-link fw-medium text-muted" to="/home">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium text-muted" to="/explore">Explore</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium text-muted" to="/my-polls">My Polls</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium text-muted" to="/profile">Profile</Link>
            </li>
          </ul>

          {/* Right Section */}
          <div className="d-flex align-items-center gap-4 ms-auto mt-3 mt-lg-0">
            
            {/* Search Bar */}
            <div className="position-relative d-none d-md-block">
              <Search className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={18} />
              <input 
                type="text" 
                className="form-control rounded-pill ps-5" 
                placeholder="Search polls..." 
                style={{ backgroundColor: 'var(--bg-light)', border: 'none' }}
              />
            </div>

            <div className="d-flex gap-3 text-muted">
              <Link to="/notifications" className="btn btn-link p-0 text-muted position-relative">
                <Bell size={20} />
                <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle">
                  <span className="visually-hidden">New alerts</span>
                </span>
              </Link>
            </div>
            
            <Link to="/create-poll" className="btn btn-primary-custom px-4 rounded-pill text-decoration-none">
              Create Poll
            </Link>
            
            <div className="dropdown">
              <button className="btn btn-link p-0 dropdown-toggle d-flex align-items-center text-decoration-none" data-bs-toggle="dropdown" aria-expanded="false">
                <div className="bg-light rounded-circle p-1 overflow-hidden" style={{ width: '40px', height: '40px' }}>
                  <img 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                    alt="User profile" 
                    className="img-fluid"
                  />
                </div>
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-2">
                <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
                <li><Link className="dropdown-item" to="/settings">Settings</Link></li>
                <li><hr className="dropdown-divider" /></li>
                <li><Link className="dropdown-item text-danger" to="/login">Logout</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
