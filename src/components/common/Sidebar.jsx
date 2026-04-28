import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, List, History, Bookmark, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="d-none d-lg-flex flex-column border-end bg-white" style={{ width: '260px', height: 'calc(100vh - 73px)', position: 'sticky', top: '73px' }}>
      <div className="p-4 flex-grow-1 d-flex flex-column gap-2">
        
        <NavLink to="/dashboard" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/create-poll" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <PlusCircle size={20} />
          <span>Create Poll</span>
        </NavLink>

        <NavLink to="/my-polls" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <List size={20} />
          <span>My Polls</span>
        </NavLink>

        <NavLink to="/voting-history" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <History size={20} />
          <span>Voting History</span>
        </NavLink>

        <NavLink to="/saved-polls" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
          <Bookmark size={20} />
          <span>Saved Polls</span>
        </NavLink>

        <div className="mt-auto">
          <hr className="text-muted" />
          <NavLink to="/settings" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>

          <NavLink to="/login" className="sidebar-link text-danger mt-2">
            <LogOut size={20} />
            <span>Logout</span>
          </NavLink>
        </div>

      </div>
    </div>
  );
};

export default Sidebar;
