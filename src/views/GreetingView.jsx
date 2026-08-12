import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function GreetingView() {
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false); // Modal dikhane ke liye state
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Agar user pehle se logged in hai, toh seedha Home par bhej do
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/home');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    const endpoint = isLogin ? '/login' : '/register';
    
    try {
      const response = await fetch(`https://aaradhya-backend-6e1e.onrender.com/api/auth${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      if (isLogin) {
        // Login Successful -> Save Token & Redirect to Home
        localStorage.setItem('token', data.token);
        localStorage.setItem('userName', data.user.name);
        window.location.href = '/home'; 
      } else {
        // Signup Successful -> Switch to Login
        alert('Registration Successful! Please login to continue.');
        setIsLogin(true);
        setFormData({ ...formData, password: '' }); // Clear password for security
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gray-900 overflow-hidden font-sans">
      
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=1920" 
          alt="Temple Background" 
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 via-amber-900/40 to-gray-900/80"></div>
      </div>

      {/* 👈 CORNER LOGIN NAVIGATION */}
      <div className="absolute top-0 right-0 w-full p-6 flex justify-end z-20">
        <button 
          onClick={() => { setShowAuthModal(true); setIsLogin(true); setError(''); }} 
          className="bg-amber-600/90 hover:bg-amber-500 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-lg hover:shadow-[0_0_20px_rgba(245,158,11,0.5)] flex items-center gap-2 backdrop-blur-sm border border-amber-500/50"
        >
          <span>🔒</span> Login
        </button>
      </div>

      {/* FULL PAGE NAMASTE GREETING */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <span className="text-8xl md:text-9xl mb-4 block drop-shadow-[0_0_30px_rgba(245,158,11,0.3)] transform transition-transform hover:scale-110 duration-500">🙏</span>
        <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight text-white drop-shadow-2xl">
          Namaste
        </h1>
        <p className="text-xl md:text-2xl font-light text-amber-100 max-w-2xl mx-auto drop-shadow-md leading-relaxed">
          Welcome to <strong className="font-bold text-white text-3xl mx-1">Aaradhya</strong>. <br/> 
          <span className="text-lg mt-3 block opacity-90">Your digital gateway to the divine heritage and spiritual sanctuaries of India.</span>
        </p>
      </div>

      {/* 👈 AUTHENTICATION MODAL (POPUP) */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity">
          
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden relative animate-fade-in-up border border-gray-200">
            
            {/* Close Button */}
            <button 
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors z-10"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>

            <div className="p-8">
              <div className="text-center mb-8">
                <span className="text-4xl mb-2 block">🛕</span>
                <h2 className="text-3xl font-extrabold text-gray-900">
                  {isLogin ? 'Welcome Back' : 'Begin Journey'}
                </h2>
                <p className="mt-2 text-gray-500 text-sm">
                  {isLogin ? 'Sign in to access your spiritual itinerary.' : 'Register to save your favorite temples & aartis.'}
                </p>
              </div>

              {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-5 text-center font-medium border border-red-100">{error}</div>}

              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                    <input type="text" name="name" required={!isLogin} value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none" placeholder="Aarav Sharma" />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                  <input type="password" name="password" required value={formData.password} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none" placeholder="••••••••" />
                </div>
                
                <button type="submit" disabled={loading} className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex justify-center items-center mt-2">
                  {loading ? '⏳ Processing...' : isLogin ? 'Sign In' : 'Create Account'}
                </button>
              </form>

              <div className="mt-8 text-center pt-6 border-t border-gray-100">
                <p className="text-gray-600 text-sm">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                  <button onClick={() => { setIsLogin(!isLogin); setError(''); }} type="button" className="text-amber-600 hover:text-amber-700 font-bold ml-1 transition-colors">
                    {isLogin ? "Sign up here" : "Sign in here"}
                  </button>
                </p>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}