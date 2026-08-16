import React, { useState } from 'react';

export default function DivineMediaView() {
  const [activeTab, setActiveTab] = useState('audio'); // 'audio' or 'gallery'
  const [nowPlaying, setNowPlaying] = useState(null);

  // --- MOCK DATA ---
  const devotionalAudio = [
    { id: 1, title: "Shiva Tandava Stotram", artist: "Classical Chants", duration: "05:42", type: "Chant", icon: "🔱", color: "from-blue-900 to-gray-900" },
    { id: 2, title: "Achyutam Keshavam", artist: "Bhajan Samrat", duration: "06:15", type: "Bhajan", icon: "🦚", color: "from-indigo-900 to-purple-900" },
    { id: 3, title: "Hanuman Chalisa", artist: "Traditional", duration: "09:30", type: "Chalisa", icon: "🐒", color: "from-orange-900 to-red-900" },
    { id: 4, title: "Om Namo Narayanaya (108 times)", artist: "Meditation Audio", duration: "21:00", type: "Background Chant", icon: "📿", color: "from-amber-900 to-yellow-900" }
  ];

  const divineGallery = [
    { id: 1, title: "Kashi Vishwanath Jyotirlinga", type: "Temple", img: "https://images.unsplash.com/photo-1561359313-0639aad3a644?q=80&w=800" },
    { id: 2, title: "Radha Krishna Divine Art", type: "4K Wallpaper", img: "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?q=80&w=800" },
    { id: 3, title: "Kedarnath Temple in Snow", type: "Temple", img: "https://images.unsplash.com/photo-1626296716578-8316dbbba920?q=80&w=800" },
    { id: 4, title: "Golden Temple Amritsar", type: "Heritage", img: "https://images.unsplash.com/photo-1603713000676-e137b010c226?q=80&w=800" }
  ];

  // Dummy Play Toggle
  const handlePlay = (track) => {
    if (nowPlaying?.id === track.id) {
      setNowPlaying(null); // Pause
    } else {
      setNowPlaying(track); // Play
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#1a1200] to-black text-white py-12 px-4 font-sans selection:bg-amber-500 selection:text-black pb-32">
      
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-10 animate-fade-in-up">
          <span className="text-amber-400 font-bold tracking-widest uppercase text-xs sm:text-sm bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            Spiritual Soundscapes & Visuals
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-6 mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 drop-shadow-sm">
            Divine Media & Audio
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Immerse yourself in soul-stirring bhajans, background chants, and high-resolution divine galleries.
          </p>
        </div>

        {/* --- CUSTOM TABS --- */}
        <div className="flex justify-center mb-10">
          <div className="bg-black/50 p-1.5 rounded-full border border-white/10 flex gap-2 backdrop-blur-md">
            <button 
              onClick={() => setActiveTab('audio')}
              className={`px-8 py-2.5 rounded-full font-bold transition-all ${activeTab === 'audio' ? 'bg-amber-600 text-white shadow-[0_0_15px_rgba(245,158,11,0.5)]' : 'text-gray-400 hover:text-white'}`}
            >
              🎵 Audio & Chants
            </button>
            <button 
              onClick={() => setActiveTab('gallery')}
              className={`px-8 py-2.5 rounded-full font-bold transition-all ${activeTab === 'gallery' ? 'bg-amber-600 text-white shadow-[0_0_15px_rgba(245,158,11,0.5)]' : 'text-gray-400 hover:text-white'}`}
            >
              🖼️ Divine Gallery
            </button>
          </div>
        </div>

        {/* --- TAB CONTENT: AUDIO --- */}
        {activeTab === 'audio' && (
          <div className="animate-fade-in-up">
            
            {/* Featured Now Playing Box */}
            <div className="bg-gradient-to-br from-gray-800/80 to-black border border-amber-500/30 rounded-3xl p-6 md:p-10 mb-10 backdrop-blur-md shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
              
              <div className={`w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-amber-500/50 flex items-center justify-center text-7xl shadow-[0_0_40px_rgba(245,158,11,0.3)] bg-gradient-to-br ${nowPlaying ? nowPlaying.color : 'from-gray-700 to-gray-900'} transition-all duration-700 ${nowPlaying ? 'animate-[spin_10s_linear_infinite]' : ''}`}>
                {nowPlaying ? nowPlaying.icon : '🪷'}
              </div>

              <div className="flex-1 text-center md:text-left z-10">
                <h3 className="text-amber-400 text-sm font-bold tracking-widest uppercase mb-2">
                  {nowPlaying ? 'Now Playing' : 'Select a track to play'}
                </h3>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
                  {nowPlaying ? nowPlaying.title : 'Awaken Your Soul'}
                </h2>
                <p className="text-gray-400 text-lg mb-6">
                  {nowPlaying ? `${nowPlaying.artist} • ${nowPlaying.type}` : 'Listen to uninterrupted divine frequencies.'}
                </p>

                {nowPlaying && (
                  <div className="flex items-center justify-center md:justify-start gap-4">
                    <button className="text-gray-400 hover:text-white transition-colors"><svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M8.4 4.8l-5.6 5.2 5.6 5.2v-3.2h7.6v-4h-7.6z"/></svg></button>
                    <button onClick={() => handlePlay(nowPlaying)} className="w-16 h-16 bg-amber-500 text-black rounded-full flex items-center justify-center hover:scale-105 hover:bg-amber-400 transition-all shadow-[0_0_20px_rgba(245,158,11,0.5)]">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M6 4h3v12H6zm5 0h3v12h-3z"/></svg>
                    </button>
                    <button className="text-gray-400 hover:text-white transition-colors"><svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M11.6 4.8v3.2h-7.6v4h7.6v3.2l5.6-5.2z"/></svg></button>
                  </div>
                )}
              </div>
            </div>

            {/* Audio Playlist */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 backdrop-blur-md">
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">🎧 Divine Playlist</h3>
              <div className="space-y-3">
                {devotionalAudio.map((track) => (
                  <div 
                    key={track.id} 
                    onClick={() => handlePlay(track)}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer group ${nowPlaying?.id === track.id ? 'bg-amber-900/30 border-amber-500/50' : 'bg-black/40 border-white/5 hover:border-amber-500/30 hover:bg-white/10'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        {track.icon}
                      </div>
                      <div>
                        <h4 className={`font-bold text-base ${nowPlaying?.id === track.id ? 'text-amber-400' : 'text-gray-200 group-hover:text-white'}`}>{track.title}</h4>
                        <p className="text-xs text-gray-500">{track.artist}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-gray-400 hidden sm:block bg-white/5 px-2 py-1 rounded">{track.type}</span>
                      <span className="text-sm font-mono text-gray-400">{track.duration}</span>
                      <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${nowPlaying?.id === track.id ? 'bg-amber-500 text-black' : 'bg-gray-800 text-white group-hover:bg-amber-500/20 group-hover:text-amber-400'}`}>
                        {nowPlaying?.id === track.id ? '⏸' : '▶'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* --- TAB CONTENT: GALLERY --- */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up">
            {divineGallery.map((item) => (
              <div key={item.id} className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all shadow-xl h-72 cursor-pointer">
                {/* Background Image */}
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                
                {/* Overlay Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                
                {/* Hover Content */}
                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-500 bg-black/50 w-fit px-2 py-1 rounded mb-2 border border-amber-500/30">
                    {item.type}
                  </span>
                  <h3 className="text-lg font-bold text-white leading-tight mb-2 group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  
                  {/* Action Buttons (Appears on Hover) */}
                  <div className="flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <button className="flex-1 bg-white/20 hover:bg-amber-600 text-white text-xs font-bold py-2 rounded backdrop-blur-md transition-colors">
                      👁️ View
                    </button>
                    <button className="flex-1 bg-white/20 hover:bg-amber-600 text-white text-xs font-bold py-2 rounded backdrop-blur-md transition-colors">
                      ⬇️ Save 4K
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}