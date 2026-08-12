import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import GlobalSearchBar from '../components/GlobalSearchBar';
import TempleCard from '../components/TempleCard';

export default function DiscoveryView() {
  const [searchParams] = useSearchParams();
  const [temples, setTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTemples = async () => {
      setLoading(true);
      try {
        console.log("Fetching real data from Backend..."); // Debugging log
        
        // Yeh line aapke backend se real data layegi
        const response = await fetch(`https://aaradhya-backend-6e1e.onrender.com/api/temples?${searchParams.toString()}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch temples. Backend connection issue.');
        }
        
        const data = await response.json();
        console.log("Real Data Received:", data); // Browser console mein check karne ke liye
        
        setTemples(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTemples();
  }, [searchParams]); // Re-run effect whenever search filters change

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-16">
      <div className="bg-white border-b border-gray-200 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">Discover Sacred Temples</h1>
          <GlobalSearchBar />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            {loading ? 'Searching Database...' : `${temples.length} ${temples.length === 1 ? 'Temple' : 'Temples'} Found`}
          </h2>
        </div>

        {/* Agar error aaya toh laal rang mein dikhega */}
        {loading ? (
          <div className="text-center py-20 text-amber-600 font-medium">⏳ Loading real temples...</div>
        ) : error ? (
          <div className="text-center py-20 bg-red-50 rounded-xl border border-red-100">
            <h3 className="text-red-600 font-bold mb-2">Connection Error</h3>
            <p className="text-red-500">{error}</p>
            <p className="text-sm text-red-400 mt-2">Make sure your Node.js backend is running on port 5000 and CORS is enabled.</p>
          </div>
        ) : temples.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Real DB data map ho raha hai */}
            {temples.map(temple => (
              <TempleCard key={temple._id} temple={{ ...temple, id: temple._id }} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200 shadow-sm">
            <span className="text-5xl mb-4 block">🛕</span>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No temples found</h3>
            <p className="text-gray-500">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
    </div>
  );
}