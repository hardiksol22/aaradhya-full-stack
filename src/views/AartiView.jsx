import React, { useState } from 'react';

export default function AartiView() {
  const deities = [
    { name: "Lord Shiva", mantra: "Om Namah Shivaya", description: "Cosmic destroyer and transformer, lord of meditation.", bgGradient: "from-blue-900 via-gray-900 to-black", imageUrl: "/shiva.jpg" },
    { name: "Lord Ganesha", mantra: "Om Gan Ganapataye Namaha", description: "Remover of obstacles and lord of new beginnings.", bgGradient: "from-amber-800 via-red-950 to-black", imageUrl: "/ganesha.jpg" },
    { name: "Goddess Durga", mantra: "Om Dum Durgayei Namaha", description: "Divine mother representing power, protection, and strength.", bgGradient: "from-red-900 via-amber-950 to-black", imageUrl: "/durga.jpg" },
    { name: "Lord Vishnu", mantra: "Om Namo Narayanaya", description: "Preserver of the universe and cosmic order.", bgGradient: "from-yellow-900 via-amber-900 to-black", imageUrl: "/vishnu.jpg" },
    { name: "Goddess Lakshmi", mantra: "Om Shrim Mahalakshmyai Namah", description: "Goddess of wealth, prosperity, and spiritual light.", bgGradient: "from-amber-700 via-yellow-950 to-black", imageUrl: "/lakshmi.jpg" },
    { name: "Lord Hanuman", mantra: "Om Ham Hanumate Namaha", description: "Symbol of supreme devotion, strength, and courage.", bgGradient: "from-orange-900 via-red-950 to-black", imageUrl: "/hanuman.jpg" }
  ];

  const [selectedDeity, setSelectedDeity] = useState(deities[0]);
  const [isAartiActive, setIsAartiActive] = useState(false);
  const [bellRinging, setBellRinging] = useState(false);

  // Backup image just in case you haven't downloaded the images yet
  const backupImg = "https://placehold.co/300x300/f59e0b/ffffff?text=Om";

  const triggerBell = () => {
    setBellRinging(true);
    setTimeout(() => setBellRinging(false), 1000);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-b ${selectedDeity.bgGradient} text-white py-12 px-4 transition-all duration-700`}>
      <div className="max-w-5xl mx-auto text-center">
        
        {/* Header */}
        <span className="text-amber-400 font-bold tracking-widest uppercase text-sm bg-black/40 px-4 py-1.5 rounded-full border border-amber-400/30">
          ✨ Immersive 5D Virtual Aarti Experience ✨
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-2 drop-shadow-lg">
          Divine Sanctuary of Aaradhya
        </h1>
        <p className="text-gray-300 max-w-xl mx-auto mb-10 text-lg">
          Select a deity, ring the sacred bell, light the divine diya, and immerse yourself in spiritual vibrations.
        </p>

        {/* Deity Selection Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {deities.map((deity, idx) => (
            <button
              key={idx}
              onClick={() => { setSelectedDeity(deity); setIsAartiActive(false); }}
              className={`p-3 rounded-2xl border transition-all flex flex-col items-center justify-center gap-3 backdrop-blur-md ${selectedDeity.name === deity.name ? 'bg-amber-600/40 border-amber-400 shadow-lg scale-105' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
            >
              <img 
                src={deity.imageUrl} 
                alt={deity.name} 
                className="w-16 h-16 object-cover rounded-full border-2 border-amber-500 shadow-md"
                onError={(e) => { e.target.onerror = null; e.target.src = backupImg; }}
              />
              <span className="font-semibold text-sm">{deity.name}</span>
            </button>
          ))}
        </div>

        {/* Main 5D Interactive Sanctum Stage */}
        <div className="relative bg-black/60 border border-amber-500/30 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-xl overflow-hidden flex flex-col items-center">
          
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-radial from-amber-500/10 via-transparent to-transparent pointer-events-none"></div>

          {/* Glowing Divine Visual (Real Image) */}
          <div className="relative z-10 mb-6">
            <div className={`absolute inset-0 rounded-full blur-2xl transition-all duration-1000 ${isAartiActive ? 'bg-amber-500 opacity-60 scale-125' : 'bg-amber-600/30 opacity-30 scale-100'}`}></div>
            <img 
              src={selectedDeity.imageUrl} 
              alt={selectedDeity.name} 
              className={`relative z-10 w-40 h-40 md:w-56 md:h-56 object-cover rounded-full border-4 border-amber-400 shadow-[0_0_50px_rgba(245,158,11,0.6)] transition-transform duration-1000 ${isAartiActive ? 'scale-105' : 'scale-100'}`}
              onError={(e) => { e.target.onerror = null; e.target.src = backupImg; }}
            />
            {/* Spinning Aarti Thali Effect */}
            {isAartiActive && (
              <div className="absolute top-1/2 left-1/2 w-[150%] h-[150%] -translate-x-1/2 -translate-y-1/2 border-4 border-dashed border-amber-500/50 rounded-full animate-[spin_4s_linear_infinite] pointer-events-none">
                <div className="absolute -top-3 left-1/2 text-3xl drop-shadow-[0_0_15px_rgba(245,158,11,1)]">🪔</div>
              </div>
            )}
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-amber-300 mb-2">{selectedDeity.name}</h2>
          <p className="text-gray-300 italic max-w-md mb-6">{selectedDeity.description}</p>

          {/* Chanting Mantra Box */}
          <div className="bg-amber-500/10 border border-amber-400/30 px-6 py-3 rounded-xl mb-8">
            <p className="text-amber-200 font-mono tracking-wider text-lg lg:text-xl">"{selectedDeity.mantra}"</p>
          </div>

          {/* Interactive 5D Controls */}
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            {/* Ring Bell Button */}
            <button 
              onClick={triggerBell}
              className={`px-6 py-3 rounded-xl font-bold border transition-all flex items-center gap-2 ${bellRinging ? 'bg-amber-500 text-black scale-110 shadow-[0_0_20px_rgba(245,158,11,0.8)]' : 'bg-gray-800/80 border-gray-700 text-white hover:bg-gray-700'}`}
            >
              <span>🔔</span> {bellRinging ? "Ting-Ling-Ling! (Bell Ringing)" : "Ring Sacred Bell"}
            </button>

            {/* Start/Stop Aarti Thali Animation */}
            <button 
              onClick={() => setIsAartiActive(!isAartiActive)}
              className={`px-8 py-3 rounded-xl font-bold shadow-lg transition-all flex items-center gap-2 ${isAartiActive ? 'bg-red-600 hover:bg-red-700 text-white animate-pulse' : 'bg-amber-600 hover:bg-amber-700 text-white'}`}
            >
              <span>🪔</span> {isAartiActive ? "Stop 5D Aarti" : "Perform 5D Aarti"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}