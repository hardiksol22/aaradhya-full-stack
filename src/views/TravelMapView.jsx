import React, { useState } from 'react';

export default function TravelMapView() {
  const [userLocation, setUserLocation] = useState("Varanasi, Uttar Pradesh");

  // --- MOCK DATA FOR TRAVEL DASHBOARD ---
  const nearbyTemples = [
    { name: "Kashi Vishwanath Temple", distance: "1.2 km", time: "10 mins walk", type: "Jyotirlinga" },
    { name: "Sankat Mochan Hanuman", distance: "4.5 km", time: "15 mins drive", type: "Ancient Temple" },
    { name: "Tulsi Manas Mandir", distance: "5.0 km", time: "18 mins drive", type: "Heritage" }
  ];

  const nearbyStays = [
    { name: "Ganga View Ashram", rating: "4.8/5", price: "₹800/night", type: "Dharamshala", icon: "🕉️" },
    { name: "Shiv Mahima Guest House", rating: "4.5/5", price: "₹1500/night", type: "Budget Hotel", icon: "🏨" },
    { name: "Kashi Heritage Resort", rating: "4.9/5", price: "₹3500/night", type: "Premium", icon: "✨" }
  ];

  const localFood = [
    { name: "Temple Annadanam (Langar)", desc: "Free Sattvic meals served daily at 1:00 PM.", icon: "🍛" },
    { name: "Kachori Sabzi & Jalebi", desc: "Famous local breakfast available near the Ghats.", icon: "🥟" },
    { name: "Malaiyo", desc: "Traditional sweet winter dessert of Kashi.", icon: "🥛" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#1a1200] to-black text-white py-12 px-4 font-sans selection:bg-amber-500 selection:text-black">
      
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-10 animate-fade-in-up">
          <span className="text-amber-400 font-bold tracking-widest uppercase text-xs sm:text-sm bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            Pilgrimage Planning & Navigation
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-6 mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 drop-shadow-sm">
            Smart Travel & Interactive Maps
          </h1>
          <p className="text-gray-400 text-lg flex items-center justify-center gap-2 mt-4">
            <span className="animate-bounce">📍</span> Current Location: <strong className="text-amber-400">{userLocation}</strong>
          </p>
        </div>

        {/* --- TOP SECTION: INTERACTIVE MAP UI (Mockup) --- */}
        <div className="bg-white/5 border border-amber-500/30 rounded-3xl p-4 md:p-6 backdrop-blur-md shadow-2xl mb-8 relative overflow-hidden h-[400px] flex items-center justify-center group">
          {/* Map Grid Background Pattern */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(#f59e0b_1px,transparent_1px),linear-gradient(90deg,#f59e0b_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>

          {/* Radar / Ping Animation */}
          <div className="relative z-10 flex items-center justify-center">
            <div className="absolute w-24 h-24 bg-amber-500/20 rounded-full animate-ping"></div>
            <div className="absolute w-48 h-48 bg-amber-500/10 rounded-full animate-ping" style={{ animationDuration: '2s' }}></div>
            <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-xl shadow-[0_0_30px_rgba(245,158,11,0.8)] z-20">
              🧍
            </div>
            
            {/* Mock Nearby Temple Pins */}
            <div className="absolute -top-24 -left-32 flex flex-col items-center group-hover:scale-110 transition-transform">
              <span className="text-3xl drop-shadow-[0_0_15px_rgba(245,158,11,1)]">🛕</span>
              <span className="bg-black/80 text-xs px-2 py-1 rounded border border-amber-500/50 mt-1 whitespace-nowrap">Kashi Vishwanath</span>
            </div>
            
            <div className="absolute top-20 right-32 flex flex-col items-center group-hover:scale-110 transition-transform">
              <span className="text-3xl drop-shadow-[0_0_15px_rgba(245,158,11,1)]">🚩</span>
              <span className="bg-black/80 text-xs px-2 py-1 rounded border border-amber-500/50 mt-1 whitespace-nowrap">Sankat Mochan</span>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 z-20 bg-black/60 border border-white/10 px-4 py-2 rounded-xl backdrop-blur-md">
            <p className="text-sm font-bold text-amber-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Live GPS Tracking Enabled
            </p>
          </div>
          <button className="absolute bottom-6 right-6 z-20 bg-amber-600 hover:bg-amber-500 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(245,158,11,0.4)] flex items-center gap-2">
            🧭 Explore India Spiritual Map
          </button>
        </div>

        {/* --- BOTTOM GRID: TRAVEL DASHBOARD --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* 1. Nearby Temples */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-white/10 rounded-2xl p-6 hover:border-amber-500/40 transition-colors">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
              <span>📍</span> Nearby Temples
            </h3>
            <div className="space-y-4">
              {nearbyTemples.map((temple, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-amber-300 text-sm">{temple.name}</h4>
                    <p className="text-xs text-gray-400">{temple.type}</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-white/10 text-xs px-2 py-1 rounded text-gray-200">{temple.distance}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Travel & Route Info */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 transition-colors">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
              <span>🚗</span> Route Info
            </h3>
            <div className="space-y-4">
              <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Nearest Airport</p>
                <p className="font-semibold text-sm">Lal Bahadur Shastri Airport (25 km)</p>
              </div>
              <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Nearest Railway</p>
                <p className="font-semibold text-sm">Varanasi Cantt (BSB) (4 km)</p>
              </div>
              <button className="w-full mt-2 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 border border-blue-500/30 py-2 rounded-lg text-sm font-bold transition-colors">
                View Transport Options
              </button>
            </div>
          </div>

          {/* 3. Nearby Hotels & Stays */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-white/10 rounded-2xl p-6 hover:border-green-500/40 transition-colors">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
              <span>🏨</span> Stays & Ashrams
            </h3>
            <div className="space-y-4">
              {nearbyStays.map((stay, idx) => (
                <div key={idx} className="flex gap-3 items-center">
                  <div className="text-2xl">{stay.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm text-gray-200">{stay.name}</h4>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-[10px] text-green-400 font-bold">{stay.type}</span>
                      <span className="text-xs font-mono text-gray-400">{stay.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Prasad & Local Food */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-white/10 rounded-2xl p-6 hover:border-orange-500/40 transition-colors">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
              <span>🍛</span> Prasad & Local Food
            </h3>
            <div className="space-y-4">
              {localFood.map((food, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className="text-2xl mt-0.5">{food.icon}</div>
                  <div>
                    <h4 className="font-semibold text-sm text-orange-300">{food.name}</h4>
                    <p className="text-xs text-gray-400 mt-1 leading-snug">{food.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}