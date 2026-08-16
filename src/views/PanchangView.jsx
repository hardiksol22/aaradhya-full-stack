import React, { useState, useEffect } from 'react';

export default function PanchangView() {
  // --- TIME & DATE SETUP ---
  const [currentDate, setCurrentDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  
  // --- CALENDAR STATE ---
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const optionsDate = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      setCurrentDate(now.toLocaleDateString('en-IN', optionsDate));
      setCurrentTime(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- MOCK DATA FOR PANCHANG ---
  const panchangData = {
    location: "Vadodara, Gujarat, India",
    sunrise: "06:08 AM",
    sunset: "07:05 PM",
    moonrise: "05:42 AM",
    moonset: "06:15 PM",
    tithi: "Shukla Paksha Ekadashi",
    nakshatra: "Mula (till 04:20 PM)",
    yoga: "Vajra",
    karana: "Vanija",
    shakaSamvat: "1948 (Krodhin)",
    vikramSamvat: "2083 (Nala)",
    amantaMonth: "Shravana",
    purnimantaMonth: "Shravana"
  };

  const muhuratData = [
    { name: "Brahma Muhurat", time: "04:32 AM - 05:20 AM", type: "shubh", icon: "✨", desc: "Best for meditation and spiritual practices." },
    { name: "Abhijit Muhurat", time: "11:58 AM - 12:48 PM", type: "shubh", icon: "🌞", desc: "Highly auspicious for starting new ventures." },
    { name: "Rahu Kaal", time: "10:45 AM - 12:20 PM", type: "ashubh", icon: "🌑", desc: "Inauspicious. Avoid major financial or new starts." },
    { name: "Yamaganda Kaal", time: "03:30 PM - 05:05 PM", type: "ashubh", icon: "⚠️", desc: "Avoid starting journeys or important tasks." }
  ];

  const upcomingEvents = [
    { name: "Independence Day", date: "August 15, 2026", type: "Holiday", daysLeft: 1, icon: "🇮🇳" },
    { name: "Raksha Bandhan", date: "August 28, 2026", type: "Festival", daysLeft: 14, icon: "🧶" },
    { name: "Krishna Janmashtami", date: "September 4, 2026", type: "Festival", daysLeft: 21, icon: "🦚" },
    { name: "Ganesh Chaturthi", date: "September 14, 2026", type: "Festival", daysLeft: 31, icon: "🐘" }
  ];

  // --- DYNAMIC CALENDAR LOGIC (Festivals & Holidays) ---
  const getEventForDate = (year, month, day) => {
    const dateKey = `${month}-${day}`; // Month is 0-indexed (Jan = 0, Feb = 1, etc.)
    
    // Major Festivals & National Holidays Mapping
    const specificEvents = {
      "0-14": { name: "Makar Sankranti", icon: "🪁", type: "festival" },
      "0-26": { name: "Republic Day", icon: "🇮🇳", type: "holiday" },
      "2-4": { name: "Holi", icon: "🎨", type: "festival" },
      "2-8": { name: "Maha Shivaratri", icon: "🔱", type: "festival" },
      "3-14": { name: "Baisakhi", icon: "🌾", type: "festival" },
      "3-17": { name: "Rama Navami", icon: "🏹", type: "festival" },
      "7-15": { name: "Independence Day", icon: "🇮🇳", type: "holiday" },
      "7-28": { name: "Raksha Bandhan", icon: "🧶", type: "festival" },
      "8-4": { name: "Krishna Janmashtami", icon: "🦚", type: "festival" },
      "8-14": { name: "Ganesh Chaturthi", icon: "🐘", type: "festival" },
      "9-2": { name: "Gandhi Jayanti", icon: "👓", type: "holiday" },
      "9-18": { name: "Navratri Begins", icon: "🌺", type: "festival" },
      "9-20": { name: "Dussehra", icon: "🏹", type: "festival" },
      "10-8": { name: "Diwali", icon: "🪔", type: "festival" },
      "11-25": { name: "Christmas", icon: "🎄", type: "holiday" }
    };

    if (specificEvents[dateKey]) return specificEvents[dateKey];
    
    // Regular Monthly Vrats (Mock logic to populate calendar)
    if (day === 11 || day === 26) return { name: "Ekadashi Vrat", icon: "🌙", type: "vrat" };
    if (day === 13 || day === 28) return { name: "Pradosh Vrat", icon: "🕉️", type: "vrat" };
    if (day === 15) return { name: "Purnima", icon: "🌕", type: "vrat" };
    if (day === 30) return { name: "Amavasya", icon: "🌑", type: "vrat" };

    return null;
  };

  const getDaysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const blanks = Array.from({ length: firstDay }, (_, i) => null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  const isToday = (day) => {
    const today = new Date();
    return day === today.getDate() && currentMonth.getMonth() === today.getMonth() && currentMonth.getFullYear() === today.getFullYear();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#1a0f00] to-black text-white py-12 px-4 font-sans selection:bg-amber-500 selection:text-black">
      
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="text-amber-400 font-bold tracking-widest uppercase text-xs sm:text-sm bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            🕉️ Daily Hindu Calendar & Astrology
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-6 mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 drop-shadow-sm">
            Aaj Ka Panchang
          </h1>
          <p className="text-gray-400 text-lg">{currentDate} | {currentTime}</p>
          <p className="text-amber-500/80 text-sm mt-1 flex items-center justify-center gap-1">
            <span>📍</span> {panchangData.location}
          </p>
        </div>

        {/* --- TOP GRID: SUN/MOON & MAIN PANCHANG --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          
          {/* Sun & Moon Timings */}
          <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md shadow-xl hover:border-amber-500/30 transition-all group">
            <h3 className="text-xl font-bold text-amber-400 mb-6 flex items-center gap-2 border-b border-white/10 pb-3">
              <span>🌅</span> Celestial Timings
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-black/40 p-4 rounded-2xl group-hover:bg-amber-900/20 transition-colors border border-white/5">
                <div className="flex items-center gap-3"><span className="text-2xl">🌞</span><div><p className="text-xs text-gray-400">Sunrise</p><p className="font-bold">{panchangData.sunrise}</p></div></div>
                <div className="flex items-center gap-3"><span className="text-2xl">🌇</span><div className="text-right"><p className="text-xs text-gray-400">Sunset</p><p className="font-bold">{panchangData.sunset}</p></div></div>
              </div>
              <div className="flex justify-between items-center bg-black/40 p-4 rounded-2xl group-hover:bg-blue-900/20 transition-colors border border-white/5">
                <div className="flex items-center gap-3"><span className="text-2xl">🌙</span><div><p className="text-xs text-gray-400">Moonrise</p><p className="font-bold">{panchangData.moonrise}</p></div></div>
                <div className="flex items-center gap-3"><span className="text-2xl">🌜</span><div className="text-right"><p className="text-xs text-gray-400">Moonset</p><p className="font-bold">{panchangData.moonset}</p></div></div>
              </div>
            </div>
          </div>

          {/* Panchang Elements */}
          <div className="lg:col-span-2 bg-gradient-to-br from-amber-900/20 to-black border border-amber-500/20 rounded-3xl p-6 backdrop-blur-md shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none"></div>
            <h3 className="text-xl font-bold text-amber-400 mb-6 flex items-center gap-2 border-b border-amber-500/20 pb-3">
              <span>📜</span> Panchang Elements
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
              <div className="bg-black/50 p-4 rounded-2xl border border-white/5 hover:border-amber-500/50 transition-all text-center shadow-inner">
                <p className="text-xs text-amber-500 uppercase tracking-wider mb-1">Tithi</p>
                <p className="font-bold text-sm md:text-base text-amber-100">{panchangData.tithi}</p>
              </div>
              <div className="bg-black/50 p-4 rounded-2xl border border-white/5 hover:border-amber-500/50 transition-all text-center shadow-inner">
                <p className="text-xs text-amber-500 uppercase tracking-wider mb-1">Nakshatra</p>
                <p className="font-bold text-sm md:text-base text-amber-100">{panchangData.nakshatra}</p>
              </div>
              <div className="bg-black/50 p-4 rounded-2xl border border-white/5 hover:border-amber-500/50 transition-all text-center shadow-inner">
                <p className="text-xs text-amber-500 uppercase tracking-wider mb-1">Yoga</p>
                <p className="font-bold text-sm md:text-base text-amber-100">{panchangData.yoga}</p>
              </div>
              <div className="bg-black/50 p-4 rounded-2xl border border-white/5 hover:border-amber-500/50 transition-all text-center shadow-inner">
                <p className="text-xs text-amber-500 uppercase tracking-wider mb-1">Karana</p>
                <p className="font-bold text-sm md:text-base text-amber-100">{panchangData.karana}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 pt-4 border-t border-white/5 text-sm text-gray-300">
              <div className="bg-white/5 px-4 py-2 rounded-full border border-white/5"><strong>Vikram Samvat:</strong> {panchangData.vikramSamvat}</div>
              <div className="bg-white/5 px-4 py-2 rounded-full border border-white/5"><strong>Shaka Samvat:</strong> {panchangData.shakaSamvat}</div>
              <div className="bg-white/5 px-4 py-2 rounded-full border border-white/5"><strong>Hindu Month:</strong> {panchangData.amantaMonth}</div>
            </div>
          </div>
        </div>

        {/* --- BOTTOM GRID: MUHURAT & CALENDAR --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Muhurat & Countdown */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Shubh & Ashubh Muhurat */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md shadow-xl h-fit">
              <h3 className="text-2xl font-bold text-amber-400 mb-6 flex items-center gap-2">
                <span>⏰</span> Daily Muhurat
              </h3>
              <div className="space-y-4">
                {muhuratData.map((item, idx) => (
                  <div key={idx} className={`flex items-start gap-4 p-4 rounded-2xl border ${item.type === 'shubh' ? 'bg-green-900/10 border-green-500/20 hover:border-green-500/50' : 'bg-red-900/10 border-red-500/20 hover:border-red-500/50'} transition-all`}>
                    <div className="text-3xl mt-1">{item.icon}</div>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2 mb-1">
                        <h4 className="font-bold text-lg">{item.name}</h4>
                      </div>
                      <p className="text-amber-200 font-mono text-sm mb-1">{item.time}</p>
                      <p className="text-gray-400 text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Highlights */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md shadow-xl h-fit">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
                <span>🔔</span> Upcoming Highlights
              </h3>
              <div className="space-y-3">
                {upcomingEvents.map((event, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-black/40 p-3 rounded-xl border border-white/5">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{event.icon}</span>
                      <div>
                        <h4 className="font-bold text-sm text-gray-200">{event.name}</h4>
                        <p className="text-xs text-amber-500">{event.date}</p>
                      </div>
                    </div>
                    <div className="text-center bg-amber-600/20 border border-amber-500/30 text-amber-400 px-2 py-1 rounded-lg">
                      <p className="text-sm font-black">{event.daysLeft}</p>
                      <p className="text-[8px] uppercase tracking-widest">Days</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ✨ INTERACTIVE HINDU CALENDAR (2 Columns) ✨ */}
          <div className="lg:col-span-2 bg-gradient-to-br from-gray-900/80 to-black border border-amber-500/30 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden flex flex-col">
            <div className="absolute -bottom-20 -right-20 text-9xl opacity-5 pointer-events-none">🗓️</div>
            
            {/* Calendar Header Controls */}
            <div className="flex justify-between items-center mb-8 border-b border-amber-500/20 pb-4 relative z-10">
              <h3 className="text-2xl font-bold text-amber-400 flex items-center gap-2">
                <span>🗓️</span> Hindu Festival Calendar
              </h3>
              <div className="flex items-center gap-4 bg-black/50 px-4 py-2 rounded-full border border-white/10">
                <button onClick={prevMonth} className="text-gray-400 hover:text-amber-400 transition-colors p-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"></path></svg>
                </button>
                <span className="font-bold text-lg text-white w-36 text-center tracking-wider">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </span>
                <button onClick={nextMonth} className="text-gray-400 hover:text-amber-400 transition-colors p-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                </button>
              </div>
            </div>
            
            {/* Calendar Grid */}
            <div className="relative z-10 flex-1">
              {/* Weekday Headers */}
              <div className="grid grid-cols-7 gap-2 mb-4 text-center">
                {weekDays.map((day, idx) => (
                  <div key={idx} className={`text-xs md:text-sm font-bold uppercase tracking-widest ${idx === 0 ? 'text-red-400' : 'text-amber-500'}`}>
                    {day}
                  </div>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-2 md:gap-3 text-center">
                {blanks.map((_, idx) => (
                  <div key={`blank-${idx}`} className="p-2 md:p-4 rounded-xl bg-white/5 opacity-30"></div>
                ))}
                
                {days.map((day) => {
                  const hasEvent = getEventForDate(currentMonth.getFullYear(), currentMonth.getMonth(), day);
                  const today = isToday(day);

                  return (
                    <div 
                      key={day} 
                      className={`relative p-2 md:p-4 rounded-xl border transition-all duration-300 min-h-[70px] flex flex-col items-center justify-center cursor-pointer hover:-translate-y-1
                        ${today ? 'bg-amber-600 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.6)] text-black' : 'bg-black/40 border-white/10 hover:border-amber-500/50 hover:bg-white/10 text-gray-200'}
                      `}
                    >
                      <span className={`text-lg md:text-2xl font-bold ${today ? 'text-black' : 'text-white'}`}>{day}</span>
                      
                      {/* Event Indicator */}
                      {hasEvent && (
                        <div className={`absolute -bottom-2 md:-bottom-3 border rounded-full px-2 py-0.5 text-xs shadow-lg flex items-center gap-1 scale-90 md:scale-100 z-20
                          ${hasEvent.type === 'holiday' ? 'bg-blue-900 border-blue-400' : 'bg-gray-900 border-amber-500/50'}
                        `}>
                          <span className="text-[10px] md:text-xs">{hasEvent.icon}</span>
                        </div>
                      )}

                      {/* Tooltip on Hover for Events */}
                      {hasEvent && (
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max bg-gray-800 text-white text-xs font-bold px-3 py-2 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30 border border-gray-600 shadow-xl pointer-events-none">
                          {hasEvent.name}
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45 border-r border-b border-gray-600"></div>
                        </div>
                      )}
                      
                      {/* Invisible wrapper for hover triggering */}
                      <div className="absolute inset-0 group"></div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Event Legend */}
            <div className="mt-auto flex flex-wrap justify-center gap-6 pt-6 border-t border-white/10 relative z-10">
              <div className="flex items-center gap-2 text-sm text-gray-300"><span className="w-3 h-3 bg-amber-600 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.8)]"></span> Today</div>
              <div className="flex items-center gap-2 text-sm text-gray-300"><span className="text-base">🇮🇳</span> National Holiday</div>
              <div className="flex items-center gap-2 text-sm text-gray-300"><span className="text-base">🪔</span> Major Festival</div>
              <div className="flex items-center gap-2 text-sm text-gray-300"><span className="text-base">🌙</span> Vrat / Fasting</div>
              <div className="flex items-center gap-2 text-sm text-gray-300"><span className="text-base">🌕</span> Purnima / Amavasya</div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}