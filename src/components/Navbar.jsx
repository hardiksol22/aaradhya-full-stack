import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem('userName');
    if (user) setUserName(user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    window.location.href = '/'; // Logout hone par wapas Namaste/Login page par
  };

  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo & Brand */}
        <Link to="/home" className="flex items-center gap-2 group">
          <span className="text-2xl text-amber-500 group-hover:scale-110 transition-transform">🕉️</span>
          <span className="font-bold text-xl text-white tracking-tight">Aaradhya</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/home" className="text-gray-300 hover:text-amber-500 font-medium transition-colors">
            Home
          </Link>
          <Link to="/temples" className="text-gray-300 hover:text-amber-500 font-medium transition-colors">
            Discover
          </Link>
          <Link to="/aarti" className="text-gray-300 hover:text-amber-500 font-medium transition-colors flex items-center gap-1">
            <span>🪔</span> 5D Aarti
          </Link>
          <Link to="/saved" className="text-gray-300 hover:text-amber-500 font-medium transition-colors">
            Saved Temples
          </Link>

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
              <Link to="/" className="bg-amber-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-amber-700 transition-colors shadow-md">
                Login
              </Link>
            </div>
          )}
        </nav>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300 hover:text-amber-500 focus:outline-none transition-colors"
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

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800 shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <Link to="/home" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-amber-500 hover:bg-gray-800">
              Home
            </Link>
            <Link to="/temples" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-amber-500 hover:bg-gray-800">
              Discover
            </Link>
            <Link to="/aarti" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-amber-500 hover:bg-gray-800">
              🪔 5D Aarti Experience
            </Link>
            <Link to="/saved" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-amber-500 hover:bg-gray-800">
              Saved Temples
            </Link>

            <div className="mt-4 pt-4 border-t border-gray-800">
              {userName ? (
                <div className="flex flex-col gap-3 px-3 pb-2">
                  <span className="text-gray-300 font-medium">Hi, <span className="text-amber-500">{userName}</span></span>
                  <button 
                    onClick={() => { handleLogout(); setIsOpen(false); }} 
                    className="w-full text-left bg-red-500/10 text-red-400 px-4 py-2 rounded-lg font-medium hover:bg-red-500/20 transition-colors border border-red-500/20"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3 px-3 pb-2">
                  <Link to="/" onClick={() => setIsOpen(false)} className="w-full text-center bg-amber-600 text-white px-5 py-2 rounded-lg font-bold hover:bg-amber-700 transition-colors shadow-md">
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