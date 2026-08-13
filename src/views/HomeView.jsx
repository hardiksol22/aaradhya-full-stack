import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import GlobalSearchBar from '../components/GlobalSearchBar';
import TempleCard from '../components/TempleCard';

// 👇 API Key securely hidden
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export default function HomeView() {
  // --- TEMPLE DATA STATES ---
  const [featuredTemples, setFeaturedTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const backupImg = "https://placehold.co/800x600/f59e0b/ffffff?text=Sacred+Circuit";

  // --- AI CHAT STATES ---
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Namaste! 🙏 Aaradhya AI. Poochiye apna sawaal.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (isAiChatOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isAiChatOpen]);

  // Fetch Featured Temples
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await fetch('https://aaradhya-backend-6e1e.onrender.com/api/temples');
        const data = await response.json();
        setFeaturedTemples(data);
      } catch (err) {
        console.error("Failed to fetch featured temples", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  // --- 🌟 BULLETPROOF AI LOGIC (WITH SMART FALLBACK) 🌟 ---
  const generateAiResponse = async (userText) => {
    try {
      // Agar key missing ya galat format (AQ) ki hai, toh force Offline Mode
      if (!API_KEY || API_KEY.startsWith("AQ") || API_KEY === "undefined") {
        throw new Error("Switching to Smart Fallback Offline AI");
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `You are a respectful Hindu spiritual guide. The user says: "${userText}". Provide a very short, structured response about temples, mythology, or history using bullet points. Reply in Hinglish or easy Hindi. Keep it concise.` }] }]
          })
        }
      );

      const data = await response.json();
      
      if (data.error) throw new Error(data.error.message);
      
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        return data.candidates[0].content.parts[0].text;
      }
      
      throw new Error("Failed to generate AI response");
    } catch (error) {
      console.warn("AI API Issue, activating Smart Fallback Mode:", error.message);
      
      // 🧠 SMART OFFLINE AI (Answers based on Keywords - No API Key Needed!)
      const msg = userText.toLowerCase();
      
      if (msg.includes("jyotirling") || msg.includes("somnath") || msg.includes("mahakaleshwar")) {
        return "✨ **Jyotirlinga Mahatva:**\n• Bharat mein kul 12 pavitra Jyotirlingas hain.\n• Somnath (Gujarat) ko sabse pehla Jyotirlinga maana jata hai.\n• Mahakaleshwar (Ujjain) ekmatra dakshinamukhi Jyotirlinga hai.\n• Inke darshan se sabhi paap nasht hote hain.";
      } else if (msg.includes("kashi") || msg.includes("vishwanath") || msg.includes("varanasi")) {
        return "✨ **Kashi Vishwanath Temple:**\n• Yeh pavitra mandir Varanasi (Kashi) mein Ganga kinare sthit hai.\n• Isey 12 Jyotirlingas mein se ek maana jata hai.\n• Yahan ki 'Mangala Aarti' subah 3:00 AM baje shuru hoti hai.";
      } else if (msg.includes("kedarnath") || msg.includes("badrinath") || msg.includes("char dham")) {
        return "🏔️ **Char Dham Yatra:**\n• Char Dham mein Yamunotri, Gangotri, Kedarnath, aur Badrinath shamil hain.\n• Kedarnath bhagwan Shiva ko samarpit hai aur Badrinath bhagwan Vishnu ko.\n• Yeh mandir sardiyon mein bhari barfbari ke karan band rehte hain.";
      } else if (msg.includes("aarti") || msg.includes("time") || msg.includes("darshan")) {
        return "🪔 **Darshan & Aarti Timings:**\n• Zyadatar pramukh mandiron mein Mangala Aarti subah 4:00 AM se 5:00 AM ke beech hoti hai.\n• Sandhya Aarti (Evening) shaam 6:30 PM se 8:00 PM tak hoti hai.\n• Kripya kisi specific mandir ki detail ke liye 'Discover' page check karein.";
      } else if (msg.includes("namaste") || msg.includes("hi") || msg.includes("hello") || msg.includes("pranam")) {
        return "Namaste! 🙏 Main Aaradhya AI hoon. Aap mujhse kisi bhi mandir, Char Dham, ya Jyotirlinga ke baare mein pooch sakte hain.";
      } else {
        return "🙏 **Har Har Mahadev!**\nAapka sawaal bahut achha hai. Aaradhya portal par aap 'Discover' section mein jaakar mandiron ki tasveerein, aarti timings, aur history padh sakte hain. Kya main aapko kisi khaas mandir ke baare mein bataun (jaise Somnath ya Kedarnath)?";
      }
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    const aiResponseText = await generateAiResponse(userMsg);
    setMessages((prev) => [...prev, { sender: 'ai', text: aiResponseText }]);
    setIsTyping(false);
  };

  const categoryLinks = [
    { name: "12 Jyotirlingas", icon: "🔱", query: "12 Jyotirlingas" },
    { name: "Char Dham", icon: "🏔️", query: "Char Dham" },
    { name: "51 Shakti Peethas", icon: "🌺", query: "51 Shakti Peethas" },
    { name: "Panch Kedar", icon: "🌿", query: "Panch Kedar" }
  ];

  return (
    <div className="w-full flex flex-col min-h-screen relative overflow-hidden">
      
      {/* 👈 FLOATING AI BUTTON (Mini Size) */}
      <button 
        onClick={() => setIsAiChatOpen(!isAiChatOpen)}
        className="fixed bottom-6 right-6 z-[100] bg-gray-900 text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 border border-amber-500 group flex items-center gap-0 hover:gap-2"
      >
        <span className="text-lg">{isAiChatOpen ? '✖️' : '🤖'}</span>
        {!isAiChatOpen && (
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out font-bold text-amber-500 text-xs">
            Ask AI
          </span>
        )}
      </button>

      {/* 👈 AI CHAT WIDGET WINDOW (Ultra Mini) */}
      {isAiChatOpen && (
        <div className="fixed bottom-20 right-4 md:right-6 w-[85vw] md:w-[280px] h-[320px] bg-white rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.2)] z-[100] flex flex-col border border-gray-200 overflow-hidden animate-fade-in-up">
          
          {/* Widget Header */}
          <div className="bg-gray-900 p-2 flex items-center justify-between shadow-md relative">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-sm">🤖</div>
              <div>
                <h3 className="text-white font-bold text-[12px] leading-tight">Aaradhya AI</h3>
                <p className="text-amber-400 text-[8px] font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Online
                </p>
              </div>
            </div>
            <button onClick={() => setIsAiChatOpen(false)} className="text-gray-400 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          {/* Widget Chat Area */}
          <div className="flex-1 overflow-y-auto p-2 bg-gray-50 space-y-2">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-2 rounded-xl text-[11px] leading-snug shadow-sm ${
                  msg.sender === 'user' ? 'bg-amber-600 text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                }`}>
                  <div dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }} />
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 text-gray-500 p-2 rounded-xl rounded-bl-none text-[10px] font-medium">
                  Typing...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Widget Input Area */}
          <div className="p-1.5 bg-white border-t border-gray-200">
            <form onSubmit={handleSendMessage} className="flex gap-1.5">
              <input 
                type="text" value={input} onChange={(e) => setInput(e.target.value)}
                placeholder="Message..." 
                className="flex-1 px-2 py-1.5 bg-gray-100 rounded-md text-[11px] focus:bg-white focus:ring-1 focus:ring-amber-500 focus:outline-none"
              />
              <button type="submit" disabled={!input.trim() || isTyping} className="bg-gray-900 hover:bg-black text-white px-2.5 py-1.5 rounded-md transition-all disabled:opacity-50 text-[11px]">
                ✨
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative bg-amber-600 w-full h-[550px] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img src="https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=1920" alt="Indian Temple Heritage" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-10">
          <span className="text-amber-400 font-bold tracking-widest uppercase text-sm mb-4 bg-black/30 px-4 py-1 rounded-full backdrop-blur-sm border border-amber-400/30">
            India Temple Heritage Portal
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight">
            Discover the Divine Spirit of India
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl drop-shadow-md">
            Explore authentic information, darshan timings, and guidelines for sacred temples across the country.
          </p>
          <GlobalSearchBar />
        </div>
      </div>

      {/* Featured Temples Section */}
      <div className="py-16 bg-gray-50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Temples</h2>
              <p className="text-gray-500">Explore all our sacred destinations across India.</p>
            </div>
            <Link to="/temples" className="hidden md:flex items-center gap-2 text-amber-600 font-semibold hover:text-amber-700 hover:underline transition-all">
              Search & Filter <span className="text-xl">→</span>
            </Link>
          </div>
          {loading ? (
             <div className="text-center py-10 text-gray-500">Loading sacred temples...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredTemples.map(temple => (
                <TempleCard key={temple._id} temple={{...temple, id: temple._id}} />
              ))}
            </div>
          )}
        </div>
      </div>
      
    </div>
  );
}