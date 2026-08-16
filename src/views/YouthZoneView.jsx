import React, { useState } from 'react';

export default function YouthZoneView() {
  const [activeQuiz, setActiveQuiz] = useState(null);

  // --- MOCK DATA ---
  const kidsStories = [
    { id: 1, title: "Ganesha's Mango Challenge", age: "5-8 yrs", duration: "5 mins", img: "https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=600", desc: "How little Ganesha won the race around the world." },
    { id: 2, title: "Krishna and the Govardhan", age: "6-10 yrs", duration: "8 mins", img: "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?q=80&w=600", desc: "The magical tale of lifting a mountain on a pinky finger." },
    { id: 3, title: "Hanuman Swallows the Sun", age: "4-7 yrs", duration: "6 mins", img: "https://images.unsplash.com/photo-1626296716578-8316dbbba920?q=80&w=600", desc: "A mischievous baby monkey mistakes the sun for a fruit." }
  ];

  const quizzes = [
    { id: "mythology", title: "Mythology Master", icon: "🧠", questions: 15, difficulty: "Medium", desc: "Test your knowledge of the Mahabharata and Ramayana." },
    { id: "temples", title: "Temple Explorer", icon: "🛕", questions: 10, difficulty: "Hard", desc: "Identify famous Indian temples by their architecture." },
    { id: "gods", title: "Deity Match", icon: "🪷", questions: 20, difficulty: "Easy", desc: "Match the weapons and vahanas (vehicles) to the right God." }
  ];

  const balSanskarTopics = [
    { title: "Why do we say Namaste?", icon: "🙏" },
    { title: "The Science of Fasting", icon: "🗓️" },
    { title: "Meaning of Om (ॐ)", icon: "🕉️" },
    { title: "Respecting Elders", icon: "👣" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-indigo-950 to-black text-white py-12 px-4 font-sans selection:bg-amber-500 selection:text-black">
      
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="text-cyan-400 font-bold tracking-widest uppercase text-xs sm:text-sm bg-cyan-500/10 px-4 py-1.5 rounded-full border border-cyan-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(34,211,238,0.2)]">
            Learn, Play & Grow
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-6 mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 drop-shadow-sm">
            Youth & Interactive Zone
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Discover the magic of Hindu heritage through fun quizzes, animated stories, and Bal Sanskar teachings.
          </p>
        </div>

        {/* --- SECTION 1: QUIZ & GAMIFICATION --- */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8 border-b border-blue-500/20 pb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <span>🎮</span> Play & Learn
            </h2>
            <span className="bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full animate-pulse">Earn Dharma Points!</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quizzes.map((quiz) => (
              <div key={quiz.id} className="bg-white/5 border border-white/10 hover:border-cyan-500/50 rounded-3xl p-6 relative overflow-hidden group transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(34,211,238,0.15)]">
                <div className="absolute -right-4 -top-4 text-8xl opacity-5 group-hover:opacity-10 transition-opacity">{quiz.icon}</div>
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className="text-4xl">{quiz.icon}</div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${
                    quiz.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                    quiz.difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {quiz.difficulty}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 relative z-10">{quiz.title}</h3>
                <p className="text-sm text-blue-200 mb-6 relative z-10">{quiz.desc}</p>
                
                <div className="flex items-center justify-between mt-auto relative z-10">
                  <span className="text-xs font-mono text-gray-400">{quiz.questions} Questions</span>
                  <button className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold py-2 px-4 rounded-xl transition-colors shadow-md">
                    Start Quiz
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 2: KIDS STORIES (ILLUSTRATED) --- */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 border-b border-blue-500/20 pb-4 flex items-center gap-3">
            <span>📖</span> Animated Stories
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {kidsStories.map((story) => (
              <div key={story.id} className="bg-black/40 border border-white/5 rounded-3xl overflow-hidden group hover:border-blue-500/30 transition-colors">
                <div className="h-48 overflow-hidden relative">
                  <img src={story.img} alt={story.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <button className="absolute inset-0 m-auto w-14 h-14 bg-white/20 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity scale-75 group-hover:scale-100 duration-300">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M6 4h3v12H6zm5 0h3v12h-3z"/></svg> {/* Play Icon shape */}
                  </button>
                </div>
                <div className="p-6">
                  <div className="flex gap-2 mb-3">
                    <span className="bg-blue-500/20 text-blue-300 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{story.age}</span>
                    <span className="bg-gray-800 text-gray-300 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{story.duration}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{story.title}</h3>
                  <p className="text-sm text-gray-400 line-clamp-2">{story.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 3: BAL SANSKAR --- */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 border-b border-blue-500/20 pb-4 flex items-center gap-3">
            <span>👶</span> Bal Sanskar (Life Lessons)
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {balSanskarTopics.map((topic, idx) => (
              <button key={idx} className="bg-gradient-to-br from-indigo-900/40 to-blue-900/20 border border-indigo-500/30 hover:border-cyan-400 rounded-2xl p-6 text-center transition-all hover:-translate-y-1 group">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{topic.icon}</div>
                <h4 className="font-bold text-sm md:text-base text-blue-100 group-hover:text-white">{topic.title}</h4>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}