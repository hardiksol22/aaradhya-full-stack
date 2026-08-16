import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import GlobalSearchBar from '../components/GlobalSearchBar';
import TempleCard from '../components/TempleCard';

// ======================================================
// 🌐 API CONFIGURATION
// ======================================================
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  'https://aaradhya-backend-6e1e.onrender.com';

// ======================================================
// 🤖 GEMINI API
// ======================================================
// IMPORTANT:
// Do NOT put a real Gemini API key directly in GitHub.
// Prefer using VITE_GEMINI_API_KEY in local/Vercel env variables.
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

export default function HomeView() {

  // ======================================================
  // TEMPLE STATES
  // ======================================================
  const [featuredTemples, setFeaturedTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [templeError, setTempleError] = useState('');

  // ======================================================
  // AI CHAT STATES
  // ======================================================
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Namaste! 🙏 Aaradhya AI mein aapka swagat hai. Poochiye apna sawaal.'
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef(null);

  // ======================================================
  // AUTO SCROLL AI CHAT
  // ======================================================
  useEffect(() => {
    if (isAiChatOpen) {
      chatEndRef.current?.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }, [messages, isAiChatOpen]);

  // ======================================================
  // FETCH FEATURED TEMPLES
  // ======================================================
  useEffect(() => {

    const fetchFeaturedTemples = async () => {

      try {
        setLoading(true);
        setTempleError('');

        const apiUrl = `${API_BASE_URL}/api/temples`;

        console.log('🛕 Fetching temples:', apiUrl);

        const response = await fetch(apiUrl);

        if (!response.ok) {
          throw new Error(
            `Temple API failed with status ${response.status}`
          );
        }

        const data = await response.json();

        // API should return an array
        if (Array.isArray(data)) {
          setFeaturedTemples(data);
        } else if (Array.isArray(data.temples)) {
          setFeaturedTemples(data.temples);
        } else {
          setFeaturedTemples([]);
        }

      } catch (error) {

        console.error(
          '❌ Failed to fetch featured temples:',
          error
        );

        setTempleError(
          'Unable to load temples right now. Please try again.'
        );

      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedTemples();

  }, []);

  // ======================================================
  // 🤖 GEMINI AI RESPONSE
  // ======================================================
  const generateAiResponse = async (userText) => {

    // No API key
    if (!GEMINI_API_KEY) {
      return 'Aaradhya AI configuration is not available right now. 🙏';
    }

    try {

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `
You are Aaradhya AI, a respectful Hindu spiritual and Indian temple heritage guide.

User question:
"${userText}"

Instructions:
- Answer in easy Hindi or Hinglish.
- Keep the answer concise.
- Use bullet points where useful.
- Focus on Indian temples, Hindu mythology, heritage, history, festivals, pilgrimage and spiritual traditions.
- Be respectful.
                    `
                  }
                ]
              }
            ]
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error('Gemini API Error:', data);

        throw new Error(
          data?.error?.message ||
          'Gemini request failed'
        );
      }

      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) {
        throw new Error('No AI response received.');
      }

      return text;

    } catch (error) {

      console.error('❌ AI Error:', error);

      return 'AI response abhi available nahi hai. Kripya thodi der baad try karein. 🙏';
    }
  };

  // ======================================================
  // SEND AI MESSAGE
  // ======================================================
  const handleSendMessage = async (e) => {

    e.preventDefault();

    const userMsg = input.trim();

    if (!userMsg || isTyping) {
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        sender: 'user',
        text: userMsg
      }
    ]);

    setInput('');
    setIsTyping(true);

    const aiResponseText =
      await generateAiResponse(userMsg);

    setMessages((prev) => [
      ...prev,
      {
        sender: 'ai',
        text: aiResponseText
      }
    ]);

    setIsTyping(false);
  };

  // ======================================================
  // FORMAT AI MESSAGE
  // ======================================================
  const formatMessage = (text) => {
    if (!text) return '';

    return text
      .replace(
        /\*\*(.*?)\*\*/g,
        '<strong>$1</strong>'
      )
      .replace(/\n/g, '<br />');
  };

  // ======================================================
  // UI
  // ======================================================
  return (
    <div className="w-full flex flex-col min-h-screen relative overflow-hidden">

      {/* ==================================================
          🤖 FLOATING AI BUTTON
      ================================================== */}
      <button
        onClick={() =>
          setIsAiChatOpen((prev) => !prev)
        }
        className="fixed bottom-6 right-6 z-[100] bg-gray-900 text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 border border-amber-500 group flex items-center gap-0 hover:gap-2"
        aria-label="Aaradhya AI"
      >
        <span className="text-lg">
          {isAiChatOpen ? '✖️' : '🤖'}
        </span>

        {!isAiChatOpen && (
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out font-bold text-amber-500 text-xs">
            Ask AI
          </span>
        )}
      </button>

      {/* ==================================================
          🤖 AI CHAT WINDOW
      ================================================== */}
      {isAiChatOpen && (

        <div className="fixed bottom-20 right-4 md:right-6 w-[85vw] md:w-[320px] h-[380px] bg-white rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.2)] z-[100] flex flex-col border border-gray-200 overflow-hidden">

          {/* HEADER */}
          <div className="bg-gray-900 p-3 flex items-center justify-between shadow-md">

            <div className="flex items-center gap-2">

              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                🤖
              </div>

              <div>
                <h3 className="text-white font-bold text-sm">
                  Aaradhya AI
                </h3>

                <p className="text-amber-400 text-[9px] font-medium flex items-center gap-1">

                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />

                  Online
                </p>
              </div>

            </div>

            <button
              onClick={() => setIsAiChatOpen(false)}
              className="text-gray-400 hover:text-white"
              aria-label="Close AI"
            >
              ✕
            </button>

          </div>

          {/* CHAT AREA */}
          <div className="flex-1 overflow-y-auto p-3 bg-gray-50 space-y-3">

            {messages.map((msg, idx) => (

              <div
                key={idx}
                className={`flex ${
                  msg.sender === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                }`}
              >

                <div
                  className={`max-w-[90%] p-2.5 rounded-xl text-[11px] leading-snug shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-amber-600 text-white rounded-br-none'
                      : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                  }`}
                >
                  <div
                    dangerouslySetInnerHTML={{
                      __html: formatMessage(msg.text)
                    }}
                  />
                </div>

              </div>

            ))}

            {/* TYPING */}
            {isTyping && (

              <div className="flex justify-start">

                <div className="bg-white border border-gray-200 text-gray-500 p-2 rounded-xl rounded-bl-none text-[10px] font-medium">
                  🤖 Typing...
                </div>

              </div>

            )}

            <div ref={chatEndRef} />

          </div>

          {/* INPUT */}
          <div className="p-2 bg-white border-t border-gray-200">

            <form
              onSubmit={handleSendMessage}
              className="flex gap-2"
            >

              <input
                type="text"
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                placeholder="Temple ke baare mein poochiye..."
                className="flex-1 px-3 py-2 bg-gray-100 rounded-lg text-[11px] focus:bg-white focus:ring-1 focus:ring-amber-500 focus:outline-none"
                disabled={isTyping}
              />

              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="bg-gray-900 hover:bg-black text-white px-3 py-2 rounded-lg transition-all disabled:opacity-50"
              >
                ✨
              </button>

            </form>

          </div>

        </div>
      )}

      {/* ==================================================
          🛕 HERO SECTION
      ================================================== */}
      <section className="relative bg-amber-600 w-full h-[550px] flex items-center justify-center">

        <div className="absolute inset-0 bg-black/50 z-10" />

        <img
          src="https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=1920"
          alt="Indian Temple Heritage"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-10">

          <span className="text-amber-400 font-bold tracking-widest uppercase text-sm mb-4 bg-black/30 px-4 py-1 rounded-full backdrop-blur-sm border border-amber-400/30">
            India Temple Heritage Portal
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight">
            Discover the Divine Spirit of India
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl drop-shadow-md">
            Explore authentic information, darshan timings,
            heritage, mythology and guidelines for sacred
            temples across India.
          </p>

          <GlobalSearchBar />

        </div>
      </section>

      {/* ==================================================
          🛕 FEATURED TEMPLES
      ================================================== */}
      <section className="py-16 bg-gray-50 w-full">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-between items-end mb-10">

            <div>

              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Featured Temples
              </h2>

              <p className="text-gray-500">
                Explore sacred destinations across India.
              </p>

            </div>

            <Link
              to="/temples"
              className="hidden md:flex items-center gap-2 text-amber-600 font-semibold hover:text-amber-700 hover:underline transition-all"
            >
              Search & Filter
              <span className="text-xl">
                →
              </span>
            </Link>

          </div>

          {/* ==================================================
              LOADING
          ================================================== */}
          {loading && (

            <div className="text-center py-16">

              <div className="text-5xl mb-4 animate-pulse">
                🛕
              </div>

              <p className="text-gray-500">
                Loading sacred temples...
              </p>

            </div>

          )}

          {/* ==================================================
              ERROR
          ================================================== */}
          {!loading && templeError && (

            <div className="max-w-xl mx-auto text-center py-12">

              <div className="bg-red-50 border border-red-200 rounded-2xl p-6">

                <div className="text-4xl mb-3">
                  ⚠️
                </div>

                <h3 className="font-bold text-red-700 mb-2">
                  Unable to Load Temples
                </h3>

                <p className="text-red-600 text-sm mb-4">
                  {templeError}
                </p>

                <button
                  onClick={() =>
                    window.location.reload()
                  }
                  className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2 rounded-lg font-semibold"
                >
                  Try Again
                </button>

              </div>

            </div>

          )}

          {/* ==================================================
              EMPTY
          ================================================== */}
          {!loading &&
            !templeError &&
            featuredTemples.length === 0 && (

              <div className="text-center py-12">

                <div className="text-5xl mb-4">
                  🛕
                </div>

                <p className="text-gray-500">
                  No temples found.
                </p>

              </div>

            )}

          {/* ==================================================
              TEMPLE CARDS
          ================================================== */}
          {!loading &&
            !templeError &&
            featuredTemples.length > 0 && (

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {featuredTemples.map((temple) => (

                  <TempleCard
                    key={temple._id || temple.id}
                    temple={{
                      ...temple,
                      id: temple._id || temple.id
                    }}
                  />

                ))}

              </div>

            )}

        </div>

      </section>

    </div>
  );
}