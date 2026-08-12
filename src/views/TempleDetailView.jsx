import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function TempleDetailView() {
  const { id } = useParams(); // URL se Temple ID nikalna
  const navigate = useNavigate(); // Redirect karne ke liye
  const [temple, setTemple] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  // LocalStorage se token nikalna
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchTempleDetailsAndCheckSave = async () => {
      setLoading(true);
      try {
        // 1. Express backend ke endpoint par GET request
        const response = await fetch(`https://aaradhya-backend-6e1e.onrender.com/api/temples/${id}`);
        if (!response.ok) {
          throw new Error('Temple not found or server error');
        }
        
        const data = await response.json();
        setTemple(data);

        // 2. Agar user logged in hai, toh check karein ki kya yeh mandir pehle se saved hai
        if (token) {
          const savedRes = await fetch('https://aaradhya-backend-6e1e.onrender.com/api/users/saved', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (savedRes.ok) {
            const savedData = await savedRes.json();
            const alreadySaved = savedData.some(t => t._id === id);
            setIsSaved(alreadySaved);
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTempleDetailsAndCheckSave();
  }, [id, token]);

  // Database mein Save/Remove karne ka secure logic
  const handleSaveToggle = async () => {
    if (!token) {
      alert("Please Login or Register to save temples to your account!");
      // 👈 YAHAN CHANGE KIYA HAI: '/auth' ko '/login' kar diya
      navigate('/login'); 
      return;
    }

    setSaveLoading(true);
    try {
      const endpoint = isSaved ? '/remove' : '/save';
      const response = await fetch(`https://aaradhya-backend-6e1e.onrender.com/api/users${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ templeId: id })
      });

      if (response.ok) {
        setIsSaved(!isSaved); // UI update karein
      } else {
        const errData = await response.json();
        alert(errData.message);
      }
    } catch (err) {
      console.error("Save error:", err);
    } finally {
      setSaveLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-amber-600 text-xl font-medium flex items-center gap-2">
          <span className="animate-spin text-2xl">⏳</span> Fetching Temple Details...
        </div>
      </div>
    );
  }

  if (error || !temple) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-50 flex-col">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops!</h2>
        <p className="text-red-500 mb-4">{error || 'Failed to load temple details'}</p>
        <Link to="/temples" className="text-amber-600 hover:underline">
          &larr; Back to Discovery
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-16">
      
      {/* Hero Image Section */}
      <div className="w-full h-64 md:h-[400px] relative flex items-center justify-center bg-gray-900 overflow-hidden">
        {/* Dynamic Background Image from MongoDB */}
        <img 
          src={temple.imageUrl || 'https://placehold.co/1200x600?text=Sacred+Temple'} 
          alt={temple.name}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        
        {/* Title over image */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-3">{temple.name}</h1>
          <p className="text-amber-300 font-semibold text-lg md:text-xl drop-shadow-md flex items-center justify-center gap-2">
             <span>📍</span> {temple.city}, {temple.state}
          </p>
        </div>
        
        {/* Back Button */}
        <div className="absolute top-6 left-4 md:left-8 z-20">
          <Link to="/temples" className="bg-white/90 backdrop-blur-sm p-2 pr-4 rounded-full shadow-lg hover:bg-amber-50 hover:scale-105 transition-all flex items-center gap-2 text-sm font-bold text-gray-800">
            <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </Link>
        </div>
      </div>

      {/* Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border border-gray-100">
          
          {/* Action Row: Save Button */}
          <div className="flex justify-end items-center mb-8 border-b border-gray-100 pb-6">
            <button 
              onClick={handleSaveToggle}
              disabled={saveLoading}
              className={`px-6 py-2.5 rounded-lg font-bold transition-all border flex items-center gap-2 shadow-sm hover:shadow-md ${isSaved ? 'bg-amber-50 border-amber-300 text-amber-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'} ${saveLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {saveLoading ? '⏳ Saving...' : isSaved ? '🔖 Saved to List' : '🔖 Save Temple'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Column: Details */}
            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-amber-600">📖</span> About & History
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">{temple.history}</p>
                <div className="mt-5 inline-block bg-amber-100 text-amber-900 px-4 py-2 rounded-lg text-sm font-bold border border-amber-200">
                  Main Deity: {temple.deity}
                </div>
              </section>

              {temple.guidelines && temple.guidelines.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-amber-600">🙏</span> Visitor Guidelines
                  </h2>
                  <ul className="space-y-4 bg-gray-50 p-6 rounded-xl border border-gray-100">
                    {temple.guidelines.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-700 font-medium">
                        <span className="text-red-500 mt-0.5 text-lg">⚠️</span> {rule}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Right Column: Schedule & Facilities */}
            <div className="space-y-6">
              
              {temple.timings && temple.timings.length > 0 && (
                <div className="bg-amber-50 rounded-xl p-6 border border-amber-200 shadow-sm">
                  <h3 className="font-bold text-amber-900 text-lg mb-5 flex items-center gap-2">
                    <span className="text-xl">🕒</span> Darshan Timings
                  </h3>
                  <div className="space-y-4">
                    {temple.timings.map((timeObj, idx) => (
                      <div key={idx} className="flex flex-col border-b border-amber-200/50 pb-2 last:border-0 last:pb-0">
                        <span className="text-amber-800 text-sm font-semibold">{timeObj.event}</span>
                        <span className="text-gray-900 font-bold">{timeObj.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {temple.facilities && temple.facilities.length > 0 && (
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                    <span className="text-xl">✨</span> Available Facilities
                  </h3>
                  <ul className="space-y-3">
                    {temple.facilities.map((facility, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-center gap-3 font-medium">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                          <span className="text-green-600 text-xs">✓</span>
                        </div>
                        {facility}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}