import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const [userName, setUserName] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem('userName');
    if (user) setUserName(user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    window.location.href = '/'; 
  };

  // 🌟 SINGLE DROPDOWN: The 7 Master Categories 🌟
  const dropDownItems = [
    { name: "Panchang & Astrology", icon: "📅", link: "/panchang" },
    { name: "Scriptures & Mythology", icon: "📖", link: "/scriptures" },
    { name: "Smart Travel & Maps", icon: "🗺️", link: "/travel" },
    { name: "Divine Media & Audio", icon: "🎵", link: "/divine-media" },
    { name: "Daily Spiritual Feed", icon: "☀️", link: "/daily-feed" },
    { name: "Youth & Interactive Zone", icon: "👶", link: "/youth-zone" },
    { name: "Sacred Nature & Items", icon: "🌿", link: "/sacred-nature" }
  ];

  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo & Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl text-amber-500 group-hover:scale-110 transition-transform">🕉️</span>
          <span className="font-bold text-xl text-white tracking-tight">DarshanInfo</span>
        </Link>
        
        {/* --- DESKTOP NAVIGATION --- */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          <Link to="/" className="text-gray-300 hover:text-amber-500 font-medium transition-colors">
            Home
          </Link>
          <Link to="/temples" className="text-gray-300 hover:text-amber-500 font-medium transition-colors">
            Discover
          </Link>
          
          <Link to="/aarti" className="text-gray-300 hover:text-amber-500 font-medium transition-colors flex items-center gap-1">
            <span>🪔</span> 5D Aarti
          </Link>

          {/* 👈 SINGLE FEATURES DROPDOWN (DESKTOP) */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-gray-300 hover:text-amber-500 font-medium transition-colors py-2">
              <span>✨</span> Features
              <svg className="w-4 h-4 ml-0.5 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            
            {/* Dropdown Menu Panel */}
            <div className="absolute left-0 mt-2 w-72 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 overflow-hidden transform origin-top-left scale-95 group-hover:scale-100">
              <div className="py-2">
                {dropDownItems.map((item, idx) => (
                  <Link 
                    key={idx} 
                    to={item.link} 
                    className="flex items-center px-4 py-3 text-sm text-gray-300 hover:text-amber-400 hover:bg-gray-700 transition-colors border-b border-gray-700/50 last:border-0"
                  >
                    <span className="text-lg mr-3">{item.icon}</span> 
                    <span className="font-medium">{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/saved" className="text-gray-300 hover:text-amber-500 font-medium transition-colors">
            Saved Temples
          </Link>

          {/* User Auth Section */}
          {userName ? (
            <div className="flex items-center gap-4 border-l border-gray-700 pl-6">
              <span className="text-gray-300 font-medium">
                Hi, <span className="text-amber-500">{userName}</span>
              </span>
              <button 
                onClick={handleLogout} 
                className="bg-red-500/10 text-red-400 px-4 py-2 rounded-lg font-medium hover:bg-red-500/20 hover:text-red-300 transition-colors border border-red-500/20"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 border-l border-gray-700 pl-6">
              <Link to="/login" className="bg-amber-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-amber-700 transition-colors shadow-md">
                Login
              </Link>
            </div>
          )}
        </nav>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-300 hover:text-amber-500 focus:outline-none transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        
      </div>

      {/* --- MOBILE MENU DROPDOWN --- */}
      {isOpen && (
        <div className="lg:hidden bg-gray-900 border-t border-gray-800 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-amber-500 hover:bg-gray-800">
              Home
            </Link>
            <Link to="/temples" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-amber-500 hover:bg-gray-800">
              Discover
            </Link>
            <Link to="/aarti" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-amber-500 hover:bg-gray-800">
              🪔 5D Aarti
            </Link>

            {/* 👈 SINGLE MOBILE DROPDOWN ACCORDION */}
            <div className="pt-2">
              <button 
                onClick={() => setIsFeaturesOpen(!isFeaturesOpen)} 
                className="w-full text-left flex justify-between items-center px-3 py-2 rounded-md text-base font-medium text-amber-500 bg-gray-800/50 transition-colors"
              >
                <span>✨ Explore Features</span>
                <svg className={`w-5 h-5 transform transition-transform duration-300 ${isFeaturesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              
              {/* Mobile Sub-menu Items */}
              {isFeaturesOpen && (
                <div className="pl-6 pr-3 py-2 mt-1 space-y-1 bg-gray-800/20 border-x border-b border-gray-800 rounded-b-md">
                  {dropDownItems.map((item, idx) => (
                    <Link 
                      key={idx} 
                      to={item.link} 
                      onClick={() => {
                        if (item.link !== "#") setIsOpen(false); 
                      }}
                      className="flex items-center px-3 py-2.5 rounded-md text-sm font-medium text-gray-300 hover:text-amber-400 hover:bg-gray-700 transition-colors"
                    >
                      <span className="mr-3 text-lg">{item.icon}</span> {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/saved" onClick={() => setIsOpen(false)} className="block px-3 py-2 mt-2 rounded-md text-base font-medium text-gray-300 hover:text-amber-500 hover:bg-gray-800">
              Saved Temples
            </Link>

            <div className="mt-4 pt-4 border-t border-gray-800">
              {userName ? (
                <div className="flex flex-col gap-3 px-3 pb-2">
                  <span className="text-gray-300 font-medium text-center">Hi, <span className="text-amber-500">{userName}</span></span>
                  <button 
                    onClick={() => { handleLogout(); setIsOpen(false); }} 
                    className="w-full text-center bg-red-500/10 text-red-400 px-4 py-2 rounded-lg font-medium hover:bg-red-500/20 transition-colors border border-red-500/20"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3 px-3 pb-2">
                  <Link to="/login" onClick={() => setIsOpen(false)} className="w-full text-center bg-amber-600 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-amber-700 transition-colors shadow-md">
                    Login
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}