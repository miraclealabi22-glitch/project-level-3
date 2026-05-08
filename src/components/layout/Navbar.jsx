import React, { useState, useEffect } from 'react';
import { Bell, Menu, Search } from 'lucide-react';

const Navbar = ({ isSidebarCollapsed, toggleMobileSidebar }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navbarStyle = {
    left: window.innerWidth > 1024 ? (isSidebarCollapsed ? '80px' : '260px') : '0',
    transition: 'all 0.3s ease',
  };

  return (
    <header 
      className={`fixed top-0 right-0 h-20 z-[100] flex items-center px-6 md:px-12 transition-all duration-300 ${isScrolled ? 'glass' : 'bg-transparent'}`}
      style={navbarStyle}
    >
      <div className="flex items-center justify-between w-full">
        {/* Mobile Toggle & Logo */}
        <div className="flex items-center gap-4">
          <button onClick={toggleMobileSidebar} className="lg-hidden text-white p-2">
            <Menu size={24} />
          </button>
          <span className="text-2xl font-black tracking-tighter text-blue">
            POLLIFY
          </span>
        </div>

        {/* Search */}
        <div className="hidden md:flex items-center glass px-4 py-2 rounded-full w-[350px] border border-white/5">
          <Search size={16} className="text-secondary" />
          <input 
            type="text" 
            placeholder="Search trends..." 
            className="bg-transparent border-none text-sm text-white px-3 w-full outline-none"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 md:gap-8">
          <button className="relative text-white p-2">
            <Bell size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-blue rounded-full border-2 border-bg-primary"></span>
          </button>
          
          <div className="w-10 h-10 rounded-full border-2 border-blue/30 p-0.5 cursor-pointer hover:border-blue transition-all">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="User" 
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
