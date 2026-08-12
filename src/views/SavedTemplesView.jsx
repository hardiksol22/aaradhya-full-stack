import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TempleCard from '../components/TempleCard';

export default function SavedTemplesView() {
  const [savedTemples, setSavedTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Secure Authentication Logic
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName') || 'Pilgrim';

  useEffect(() => {
    // Agar user logged in nahi hai, toh API call mat karo
    if (!token) {
      setLoading(false);
      return;
    }

    const fetchSavedTemples = async () => {
      try {
        // Backend se secure data fetch kar rahe hain
        const response = await fetch('https://aaradhya-backend-6e1e.onrender.com/api/users/saved', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` // Token bhej rahe hain verification ke liye
          }
        });

        if (!response.ok) {
          throw new Error('Failed to fetch saved temples');
        }

        const data = await response.json();
        setSavedTemples(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedTemples();
  }, [token]);

  // Agar User Login nahi hai (YAHAN CHANGES KIYE HAIN 👇)
  if (!token) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 text-center">
        <span className="text-6xl mb-4 block">🔒</span>
        <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Account Required</h2>
        <p className="text-gray-600 mb-8 max-w-md">
          Please login or create an account to securely save and access your favorite spiritual destinations.
        </p>
        
        {/* Do Alag Buttons: Login aur Register ke liye */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            to="/login" 
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md hover:shadow-lg text-center"
          >
            Login
          </Link>
          <Link 
            to="/register" 
            className="bg-white border-2 border-amber-600 text-amber-600 hover:bg-amber-50 font-bold py-3 px-8 rounded-xl transition-all shadow-md text-center"
          >
            Create Account
          </Link>
        </div>
      </div>
    );
  }

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-amber-600 text-xl font-medium flex items-center gap-2">
          <span className="animate-spin text-2xl">⏳</span> Loading your sacred collection...
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops!</h2>
        <p className="text-red-500 font-medium text-lg">❌ {error}</p>
      </div>
    );
  }

  // Main UI
  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-10 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 flex items-center justify-center gap-3">
            <span className="text-amber-500">🔖</span> {userName}'s Pilgrimage Plan
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Your securely saved collection of sacred destinations from the MongoDB Database.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {savedTemples.length > 0 ? (
          <div>
            <p className="text-gray-600 font-medium mb-6 text-lg">
              You have {savedTemples.length} saved {savedTemples.length === 1 ? 'temple' : 'temples'} in your account.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {savedTemples.map(temple => (
                <TempleCard key={temple._id} temple={{ ...temple, id: temple._id }} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm max-w-2xl mx-auto">
            <span className="text-6xl mb-4 block drop-shadow-sm">🛕</span>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Your Journey Begins Here</h3>
            <p className="text-gray-500 mb-8 text-lg px-4">
              You haven't saved any temples to your account yet. Explore our directory and start building your spiritual itinerary.
            </p>
            <Link 
              to="/temples" 
              className="inline-block px-8 py-3 bg-amber-600 text-white font-bold rounded-lg shadow-md hover:bg-amber-700 hover:shadow-lg transition-all"
            >
              Explore Temples &rarr;
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}