import React, { useState, useEffect } from 'react';

export default function DailyFeedView() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const optionsDate = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(new Date().toLocaleDateString('en-IN', optionsDate));
  }, []);

  // --- MOCK DATA FOR DAILY FEED ---
  const dailyDarshan = {
    temple: "Shri Kashi Vishwanath Jyotirlinga",
    location: "Varanasi, Uttar Pradesh",
    image: "https://images.unsplash.com/photo-1561359313-0639aad3a644?q=80&w=1000",
    time: "Mangala Aarti Darshan - 4:00 AM"
  };

  const aartiOfTheDay = {
    title: "Ganga Aarti",
    location: "Dashashwamedh Ghat, Kashi",
    desc: "Experience the divine evening aarti dedicated to Goddess Ganga, Lord Shiva, and Surya.",
    time: "Today at 6:45 PM"
  };

  const shlokOfTheDay = {
    sanskrit: "त्वमेव माता च पिता त्वमेव ।\nत्वमेव बन्धुश्च सखा त्वमेव ॥\nत्वमेव विद्या द्रविणम् त्वमेव ।\nत्वमेव सर्वम् मम देव देव ॥",
    meaning: "You are my Mother, You are my Father. You are my Relative, You are my Friend. You are my Knowledge, You are my Wealth. You are my All in All, O Lord of Lords."
  };

  const quoteOfTheDay = {
    text: "You have to grow from the inside out. None can teach you, none can make you spiritual. There is no other teacher but your own soul.",
    author: "Swami Vivekananda"
  };

  const festivalOfTheDay = {
    name: "Pradosh Vrat",
    icon: "🌙",
    desc: "A highly auspicious day dedicated to Lord Shiva and Goddess Parvati for observing fasts and seeking blessings."
  };

  const templeEvents = [
    { id: 1, title: "Mahakaleshwar Bhasma Aarti", status: "Live Now", type: "live" },
    { id: 2, title: "Tirupati Balaji Brahmotsavam Preparation", status: "Upcoming", type: "news" },
    { id: 3, title: "Mata Vaishno Devi Helicopter Booking Open", status: "Alert", type: "alert" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#1a1200] to-black text-white py-12 px-4 font-sans selection:bg-amber-500 selection:text-black">
      
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-10 animate-fade-in-up">
          <span className="text-amber-400 font-bold tracking-widest uppercase text-xs sm:text-sm bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            Your Daily Connection to the Divine
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-6 mb-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 drop-shadow-sm">
            Daily Spiritual Feed
          </h1>
          <p className="text-gray-400 text-lg font-medium tracking-wide">
            {currentDate}
          </p>
        </div>

        {/* --- TOP ROW: DARSHAN & AARTI --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          
          {/* Daily Darshan (Takes 2 Columns on Large Screens) */}
          <div className="lg:col-span-2 relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 group h-[400px]">
            <img 
              src={dailyDarshan.image} 
              alt={dailyDarshan.temple} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            
            <div className="absolute top-4 left-4">
              <span className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-2 animate-pulse">
                <span className="w-2 h-2 bg-white rounded-full"></span> Aaj Ke Darshan
              </span>
            </div>

            <div className="absolute bottom-0 left-0 w-full p-6 md:p-8">
              <p className="text-amber-400 text-sm font-bold tracking-widest uppercase mb-1">
                {dailyDarshan.time}
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-2 drop-shadow-lg">
                {dailyDarshan.temple}
              </h2>
              <p className="text-gray-300 flex items-center gap-2">
                <span>📍</span> {dailyDarshan.location}
              </p>
            </div>
          </div>

          {/* Aarti of the Day */}
          <div className="bg-gradient-to-br from-amber-900/40 to-black border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-[60px]"></div>
            
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform origin-bottom">🪔</div>
            <h3 className="text-amber-500 font-bold tracking-widest uppercase text-xs mb-2">Aarti of the Day</h3>
            <h2 className="text-2xl font-extrabold text-white mb-3">{aartiOfTheDay.title}</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">{aartiOfTheDay.desc}</p>
            
            <div className="mt-auto bg-black/40 border border-white/5 p-3 rounded-xl flex items-center justify-between">
              <span className="text-xs text-gray-300">📍 {aartiOfTheDay.location}</span>
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-1 rounded">{aartiOfTheDay.time}</span>
            </div>
          </div>
        </div>

        {/* --- MIDDLE ROW: SHLOK & QUOTE --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          
          {/* Shlok of the Day */}
          <div className="bg-white/5 border border-white/10 hover:border-amber-500/40 rounded-3xl p-6 md:p-8 backdrop-blur-md transition-colors relative">
            <h3 className="text-amber-400 font-bold tracking-widest uppercase text-xs mb-6 flex items-center gap-2">
              <span>📜</span> Shlok of the Day
            </h3>
            <p className="text-xl md:text-2xl text-amber-100 font-serif leading-loose mb-6 whitespace-pre-line">
              {shlokOfTheDay.sanskrit}
            </p>
            <div className="pt-4 border-t border-white/10">
              <p className="text-gray-400 text-sm leading-relaxed">
                <strong className="text-white">Meaning:</strong> {shlokOfTheDay.meaning}
              </p>
            </div>
          </div>

          {/* Quote of the Day */}
          <div className="bg-white/5 border border-white/10 hover:border-amber-500/40 rounded-3xl p-6 md:p-8 backdrop-blur-md transition-colors flex flex-col justify-center">
            <h3 className="text-amber-400 font-bold tracking-widest uppercase text-xs mb-6 flex items-center gap-2">
              <span>💫</span> Divine Quote
            </h3>
            <div className="text-5xl text-gray-700 absolute top-6 right-6 opacity-30">"</div>
            <p className="text-2xl text-white font-medium italic leading-relaxed mb-6">
              "{quoteOfTheDay.text}"
            </p>
            <p className="text-amber-500 font-bold tracking-widest uppercase text-sm mt-auto">
              — {quoteOfTheDay.author}
            </p>
          </div>
        </div>

        {/* --- BOTTOM ROW: FESTIVAL & EVENTS --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Festival of the Day */}
          <div className="md:col-span-1 bg-gradient-to-br from-indigo-900/30 to-black border border-indigo-500/30 rounded-3xl p-6 shadow-xl">
            <h3 className="text-indigo-400 font-bold tracking-widest uppercase text-xs mb-4 flex items-center gap-2">
              <span>🌸</span> Festival Focus
            </h3>
            <div className="text-4xl mb-4">{festivalOfTheDay.icon}</div>
            <h2 className="text-2xl font-bold text-white mb-2">{festivalOfTheDay.name}</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">{festivalOfTheDay.desc}</p>
            <button className="text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-full transition-colors w-full">
              Read Significance
            </button>
          </div>

          {/* Live Temple Events Ticker */}
          <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl">
            <h3 className="text-amber-400 font-bold tracking-widest uppercase text-xs mb-6 flex items-center gap-2">
              <span>📢</span> Live Temple Events & Updates
            </h3>
            <div className="space-y-4">
              {templeEvents.map((event) => (
                <div key={event.id} className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5 hover:border-white/20 transition-colors">
                  <div className="flex items-center gap-3">
                    {event.type === 'live' && <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></span>}
                    {event.type === 'news' && <span className="w-2.5 h-2.5 bg-blue-500 rounded-full"></span>}
                    {event.type === 'alert' && <span className="w-2.5 h-2.5 bg-amber-500 rounded-full"></span>}
                    <p className="font-semibold text-gray-200">{event.title}</p>
                  </div>
                  <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded ${
                    event.type === 'live' ? 'bg-red-500/20 text-red-400' :
                    event.type === 'alert' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {event.status}
                  </span>
                </div>
              ))}
            </div>
            <button className="w-full text-center mt-4 text-xs font-bold text-gray-400 hover:text-amber-500 transition-colors uppercase tracking-widest">
              View All Updates ➔
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}