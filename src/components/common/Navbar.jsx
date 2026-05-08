import React from 'react';
import { Search, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-card-dark py-3 sticky-top" style={{ borderBottom: '1px solid var(--border-light)' }}>
      <div className="container-fluid px-4">
        {/* Logo/Brand */}
        <Link to="/" className="navbar-brand fw-bold fs-4 text-primary-custom" style={{ letterSpacing: '-0.5px' }}>
          Pollify
        </Link>
        
        {/* Toggle Button for Mobile */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
        </button>

        {/* Main Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-4 gap-3">
            <li className="nav-item">
              <Link className="nav-link fw-medium text-secondary hover-glow" to="/home">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium text-secondary hover-glow" to="/explore">Explore</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium text-secondary hover-glow" to="/my-polls">My Polls</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium text-secondary hover-glow" to="/profile">Profile</Link>
            </li>
          </ul>

          {/* Right Section */}
          <div className="d-flex align-items-center gap-4 ms-auto mt-3 mt-lg-0">
            
            {/* Search Bar */}
            <div className="position-relative d-none d-md-block">
              <Search className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary" size={18} />
              <input 
                type="text" 
                className="form-control form-control-dark rounded-pill ps-5" 
                placeholder="Search polls..." 
              />
            </div>

            <div className="d-flex gap-3 text-secondary">
              <Link to="/notifications" className="btn btn-link p-0 text-secondary position-relative hover-glow">
                <Bell size={20} />
                <span className="position-absolute top-0 start-100 translate-middle p-1 bg-highlight border border-dark rounded-circle">
                  <span className="visually-hidden">New alerts</span>
                </span>
              </Link>
            </div>
            
            <Link to="/create-poll" className="btn btn-highlight px-4 rounded-pill text-decoration-none">
              Create Poll
            </Link>
            
            <div className="dropdown">
              <button className="btn btn-link p-0 dropdown-toggle d-flex align-items-center text-decoration-none border-0" data-bs-toggle="dropdown" aria-expanded="false">
                <div className="bg-secondary-dark rounded-circle p-1 overflow-hidden" style={{ width: '40px', height: '40px', border: '1px solid var(--highlight-accent)' }}>
                  <img 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                    alt="User profile" 
                    className="img-fluid"
                  />
                </div>
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 mt-2 bg-card-dark">
                <li><Link className="dropdown-item text-secondary hover-glow" to="/profile">Profile</Link></li>
                <li><Link className="dropdown-item text-secondary hover-glow" to="/settings">Settings</Link></li>
                <li><hr className="dropdown-divider" style={{ borderColor: 'var(--border-light)' }} /></li>
                <li><Link className="dropdown-item text-danger hover-glow" to="/login">Logout</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
