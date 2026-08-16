import React from 'react';

export default function SacredNatureView() {
  // --- MOCK DATA FOR SACRED NATURE & ITEMS ---
  const sacredCategories = [
    { 
      id: "rivers", 
      title: "Sacred Rivers", 
      icon: "🌊", 
      desc: "Explore the profound significance of Ganga, Yamuna, Saraswati, Narmada, and other holy rivers purifying the land.",
      color: "from-cyan-900/40 to-blue-900/40",
      borderColor: "border-cyan-500/30"
    },
    { 
      id: "mountains", 
      title: "Sacred Mountains", 
      icon: "🏔️", 
      desc: "Discover the spiritual heights of Mount Kailash, Govardhan Parvat, Arunachala, and the mighty Himalayas.",
      color: "from-slate-800/40 to-gray-900/40",
      borderColor: "border-slate-400/30"
    },
    { 
      id: "trees", 
      title: "Sacred Trees & Plants", 
      icon: "🌳", 
      desc: "Understand the divine presence in the Peepal, Banyan, Tulsi, Neem, and Bael trees worshipped across India.",
      color: "from-green-900/40 to-emerald-950/40",
      borderColor: "border-green-500/30"
    },
    { 
      id: "symbols", 
      title: "Sacred Symbols", 
      icon: "🐚", 
      desc: "Decode the cosmic meanings behind Om (ॐ), Swastika, Trishul, Shankha (Conch), and the Lotus.",
      color: "from-amber-900/40 to-yellow-950/40",
      borderColor: "border-amber-500/30"
    },
    { 
      id: "items", 
      title: "Rudraksha & Spiritual Items", 
      icon: "📿", 
      desc: "Learn about the Mukhis of Rudraksha, Tulsi Mala, Shaligram, and traditional pooja samagri.",
      color: "from-orange-900/40 to-red-950/40",
      borderColor: "border-orange-500/30"
    },
    { 
      id: "architecture", 
      title: "Temple Architecture", 
      icon: "🏗️", 
      desc: "A deep dive into the magnificent Dravidian, Nagara, and Vesara architectural styles of Hindu temples.",
      color: "from-stone-800/40 to-zinc-900/40",
      borderColor: "border-stone-500/30"
    }
  ];

  const featuredElement = {
    title: "The Holy Rudraksha",
    subtitle: "Tears of Lord Shiva",
    desc: "The word Rudraksha literally means 'The eyes of Shiva'. It is believed that when Lord Shiva opened his eyes after a long period of meditation, he shed a tear. This single tear grew into the Rudraksha tree. Wearing a Rudraksha is said to bring peace, clarity, and protection to the wearer.",
    image: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=800"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#0a1108] to-black text-white py-12 px-4 font-sans selection:bg-green-500 selection:text-black pb-24">
      
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-green-400 font-bold tracking-widest uppercase text-xs sm:text-sm bg-green-500/10 px-4 py-1.5 rounded-full border border-green-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(34,197,94,0.2)]">
            Nature as the Divine
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-6 mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-emerald-400 to-teal-500 drop-shadow-sm">
            Sacred Nature & Items
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            In Sanatana Dharma, the Divine is not just in idols but thrives in every river, mountain, tree, and sacred symbol. Explore the roots of our heritage.
          </p>
        </div>

        {/* --- FEATURED SPOTLIGHT SECTION --- */}
        <div className="mb-16 bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 backdrop-blur-md shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none transition-all group-hover:bg-orange-500/20"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden border border-orange-500/30 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
              <img 
                src={featuredElement.image} 
                alt="Rudraksha" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-orange-400 font-bold tracking-widest uppercase text-sm mb-2 flex items-center gap-2">
                <span>✨</span> Spotlight Focus
              </h3>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">{featuredElement.title}</h2>
              <h4 className="text-lg text-orange-200 italic mb-4 font-serif">{featuredElement.subtitle}</h4>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
                {featuredElement.desc}
              </p>
              <button className="bg-orange-600 hover:bg-orange-500 text-white font-bold py-2.5 px-6 rounded-xl transition-colors shadow-md border border-orange-500/50">
                Explore Types of Rudraksha
              </button>
            </div>
          </div>
        </div>

        {/* --- CATEGORIES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sacredCategories.map((category) => (
            <button 
              key={category.id} 
              className={`bg-gradient-to-br ${category.color} border ${category.borderColor} hover:border-white/40 rounded-3xl p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] group relative overflow-hidden`}
            >
              <div className="absolute -right-4 -bottom-4 text-8xl opacity-10 group-hover:opacity-20 transition-opacity grayscale group-hover:grayscale-0">
                {category.icon}
              </div>
              
              <div className="text-5xl mb-6 relative z-10 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 drop-shadow-md">
                {category.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 relative z-10 group-hover:text-emerald-300 transition-colors">
                {category.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 relative z-10">
                {category.desc}
              </p>
              
              <div className="flex items-center text-sm font-bold tracking-wider uppercase text-gray-300 group-hover:text-white relative z-10">
                Read More 
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </div>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}