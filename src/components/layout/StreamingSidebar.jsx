import React from 'react';
import { Home, TrendingUp, Compass, FolderOpen, PlusCircle, User, Settings, LogOut, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const StreamingSidebar = ({ isOpen, toggleSidebar }) => {
  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: TrendingUp, label: 'Trending Polls', path: '/trending' },
    { icon: Compass, label: 'Explore Polls', path: '/explore' },
    { icon: FolderOpen, label: 'My Polls', path: '/my-polls' },
    { icon: PlusCircle, label: 'Create Poll', path: '/create-poll' },
    { icon: User, label: 'Profile', path: '/profile' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="position-fixed inset-0 bg-black opacity-50 z-1100 d-lg-none"
          style={{ top: 0, right: 0, bottom: 0, left: 0, backdropFilter: 'blur(4px)', zIndex: 1100 }}
          onClick={toggleSidebar}
        ></div>
      )}

      <aside className={`position-fixed top-0 bottom-0 bg-secondary border-end border-secondary transition-all duration-300 ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`} style={{ width: 'var(--sidebar-width)', zIndex: 1200, paddingTop: 'var(--navbar-height)' }}>
        <div className="d-flex flex-column h-100 py-4 px-3">
          <div className="d-lg-none position-absolute top-0 end-0 p-3" style={{ marginTop: '10px' }}>
            <button onClick={toggleSidebar} className="btn text-secondary p-0 border-0">
              <X size={24} />
            </button>
          </div>

          <div className="flex-grow-1 overflow-auto no-scrollbar">
            <p className="text-uppercase small fw-black text-muted px-3 mb-3" style={{ fontSize: '10px', letterSpacing: '0.1em' }}>Menu</p>
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) => `
                  d-flex align-items-center gap-3 px-3 py-2 rounded-3 mb-1 text-decoration-none transition-all
                  ${isActive ? 'bg-primary text-white shadow' : 'text-secondary hover-bg-dark hover-text-white'}
                `}
                style={({ isActive }) => isActive ? { backgroundColor: 'var(--primary-accent) !important' } : {}}
                onClick={() => {
                  if (window.innerWidth < 1024) toggleSidebar();
                }}
              >
                <item.icon size={18} />
                <span className="small fw-bold">{item.label}</span>
              </NavLink>
            ))}
          </div>

          <div className="mt-auto pt-4 border-top border-secondary">
            <button className="btn w-100 d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-secondary hover-text-danger transition-all border-0">
              <LogOut size={18} />
              <span className="small fw-bold">Logout</span>
            </button>
          </div>
        </div>
      </aside>

    </>
  );

};

export default StreamingSidebar;
