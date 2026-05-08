import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  TrendingUp, 
  Compass, 
  LayoutDashboard, 
  Plus, 
  User, 
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ isCollapsed, setIsCollapsed, isOpen, setIsOpen, className }) => {
  const navItems = [
    { name: 'Home', icon: Home, path: '/home' },
    { name: 'Trending Polls', icon: TrendingUp, path: '/analysis' },
    { name: 'Explore Polls', icon: Compass, path: '/elections' },
    { name: 'My Polls', icon: LayoutDashboard, path: '/profile' },
    { name: 'Create Poll', icon: Plus, path: '/create-election' },
    { name: 'Profile', icon: User, path: '/profile' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  const sidebarClasses = `fixed left-0 top-0 h-screen z-100 transition-all duration-500 sidebar-responsive ${className}`;

  const sidebarStyle = {
    width: isCollapsed ? '72px' : '240px',
    backgroundColor: 'var(--bg-primary)',
    borderRight: '1px solid rgba(55, 65, 81, 0.5)',
  };

  return (
    <aside 
      className={sidebarClasses}
      style={sidebarStyle}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="h-16 flex items-center px-8">
          <span className="font-bold tracking-tighter text-white" style={{ fontSize: '1.5rem' }}>
            {!isCollapsed ? <>POLLIFY<span className="text-blue">.</span></> : <span className="text-blue">P</span>}
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-4 space-y-1" style={{ overflowY: 'auto' }}>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', borderRadius: '8px', transition: 'all 0.2s', color: 'var(--text-secondary)' }}
              className={({ isActive }) => isActive ? 'bg-secondary text-white font-bold' : 'hover-white'}
            >
              <item.icon style={{ width: '1.25rem', height: '1.25rem' }} />
              {!isCollapsed && <span style={{ fontSize: '0.875rem' }}>{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4" style={{ borderTop: '1px solid rgba(55, 65, 81, 0.3)' }}>
          <button 
            className="flex items-center gap-4 w-full p-3 bg-transparent border-none cursor-pointer text-muted hover-white"
            style={{ fontSize: '0.875rem', fontWeight: 'bold' }}
          >
            <LogOut style={{ width: '1.25rem', height: '1.25rem' }} />
            {!isCollapsed && <span>Logout</span>}
          </button>
          
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="mt-4 hidden lg-flex items-center justify-center w-full py-2 bg-transparent border-none cursor-pointer"
            style={{ color: 'var(--border-light)', display: window.innerWidth > 1024 ? 'flex' : 'none' }}
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
