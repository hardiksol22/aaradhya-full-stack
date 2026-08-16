import React, { useState } from 'react';

export default function ScripturesView() {
  // --- MOCK DATA FOR SCRIPTURES CATEGORIES ---
  const scriptureCategories = [
    { 
      id: "chalisa", 
      title: "Chalisa Sangrah", 
      icon: "📖", 
      desc: "Read Hanuman Chalisa, Shiva Chalisa, Durga Chalisa, and more with exact pronunciations.",
      color: "from-red-900/40 to-red-950/40",
      borderColor: "border-red-500/30"
    },
    { 
      id: "stotra", 
      title: "Stotra & Shlokas", 
      icon: "🕉️", 
      desc: "Powerful daily chanting shlokas, Shiva Tandava Stotram, Vishnu Sahasranamam, and peace mantras.",
      color: "from-amber-900/40 to-amber-950/40",
      borderColor: "border-amber-500/30"
    },
    { 
      id: "scriptures", 
      title: "Hindu Scriptures", 
      icon: "📚", 
      desc: "Summaries and core learnings from the 4 Vedas, 18 Puranas, Upanishads, and Bhagavad Gita.",
      color: "from-blue-900/40 to-blue-950/40",
      borderColor: "border-blue-500/30"
    },
    { 
      id: "stories", 
      title: "Mythological Stories", 
      icon: "📜", 
      desc: "Fascinating tales from Ramayana, Mahabharata, and lesser-known cosmic events.",
      color: "from-green-900/40 to-green-950/40",
      borderColor: "border-green-500/30"
    },
    { 
      id: "legends", 
      title: "Temple Legends", 
      icon: "👑", 
      desc: "Historical background and divine miracles associated with ancient Indian temples.",
      color: "from-purple-900/40 to-purple-950/40",
      borderColor: "border-purple-500/30"
    },
    { 
      id: "traditions", 
      title: "Hindu Traditions", 
      icon: "🪷", 
      desc: "Science and logic behind daily rituals, applying tilak, ringing bells, and fasting.",
      color: "from-rose-900/40 to-rose-950/40",
      borderColor: "border-rose-500/30"
    }
  ];

  const shlokaOfTheDay = {
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
    english: "Karmanye vadhikaraste Ma Phaleshu Kadachana,\nMa Karmaphalaheturbhurma Te Sangostvakarmani",
    meaning: "You have the right to work only, but never to its fruits. Let not the fruits of action be your motive, nor let your attachment be to inaction.",
    source: "Bhagavad Gita - Chapter 2, Verse 47"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#1a1200] to-black text-white py-12 px-4 font-sans selection:bg-amber-500 selection:text-black">
      
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="text-amber-400 font-bold tracking-widest uppercase text-xs sm:text-sm bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            Digital Spiritual Library
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-6 mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 drop-shadow-sm">
            Sacred Scriptures & Mythology
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Dive into the ocean of ancient wisdom. Explore the essence of Vedas, powerful mantras, enchanting mythology, and temple histories.
          </p>
        </div>

        {/* --- SHLOKA OF THE DAY (FEATURED) --- */}
        <div className="mb-12 bg-white/5 border border-amber-500/20 rounded-3xl p-6 md:p-10 backdrop-blur-md shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none transition-all group-hover:bg-amber-500/20"></div>
          <div className="absolute -top-6 -left-6 text-9xl opacity-5 font-serif">ॐ</div>
          
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <h3 className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-6 flex items-center justify-center gap-2">
              <span>✨</span> Shloka of the Day <span>✨</span>
            </h3>
            
            <p className="text-2xl md:text-4xl font-semibold text-amber-300 leading-normal mb-4 font-serif whitespace-pre-line drop-shadow-md">
              {shlokaOfTheDay.sanskrit}
            </p>
            
            <p className="text-lg md:text-xl text-gray-300 italic mb-6 whitespace-pre-line font-mono opacity-80">
              {shlokaOfTheDay.english}
            </p>
            
            <div className="bg-black/40 border border-white/10 rounded-2xl p-6 mb-4">
              <p className="text-sm md:text-base text-gray-200 leading-relaxed">
                <strong className="text-amber-400">Meaning:</strong> {shlokaOfTheDay.meaning}
              </p>
            </div>
            
            <p className="text-sm text-gray-500 font-bold tracking-wider uppercase">— {shlokaOfTheDay.source} —</p>
          </div>
        </div>

        {/* --- CATEGORIES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scriptureCategories.map((category) => (
            <button 
              key={category.id} 
              className={`bg-gradient-to-br ${category.color} border ${category.borderColor} hover:border-amber-400 rounded-3xl p-8 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] group`}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 drop-shadow-md">
                {category.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
                {category.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                {category.desc}
              </p>
              
              <div className="flex items-center text-amber-500 text-sm font-bold tracking-wider uppercase group-hover:text-amber-300">
                Explore Library 
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </div>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}