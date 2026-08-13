import React, { useState } from 'react';

export default function AartiView() {
  // --- 🌟 1. MAIN DEITIES CATEGORIES 🌟 ---
  const mainCategories = [
    { id: "Shiva", name: "Lord Shiva", imageUrl: "/shiva.jpg" },
    { id: "Vishnu", name: "Lord Vishnu", imageUrl: "/vishnu.jpg" },
    { id: "Devi", name: "Goddess Devi", imageUrl: "/durga.jpg" },
    { id: "Ganesha", name: "Lord Ganesha", imageUrl: "/ganesha.jpg" },
    { id: "Hanuman", name: "Lord Hanuman", imageUrl: "/hanuman.jpg" },
    { id: "Krishna", name: "Lord Krishna", imageUrl: "/krishna.jpg" },
    { id: "Rama", name: "Lord Rama", imageUrl: "/rama.jpg" },
    { id: "Lakshmi", name: "Goddess Lakshmi", imageUrl: "/lakshmi.jpg" },
    { id: "Saraswati", name: "Goddess Saraswati", imageUrl: "/saraswati.jpg" },
    { id: "Surya", name: "Lord Surya", imageUrl: "/surya.jpg" },
    { id: "Kartikeya", name: "Lord Kartikeya", imageUrl: "/kartikeya.jpg" },
    { id: "Brahma", name: "Lord Brahma", imageUrl: "/brahma.jpg" },
    { id: "Narasimha", name: "Lord Narasimha", imageUrl: "/narasimha.jpg" },
    { id: "Venkateswara", name: "Venkateswara", imageUrl: "/venkateswara.jpg" },
    { id: "Jagannatha", name: "Lord Jagannatha", imageUrl: "/jagannath.jpg" }
  ];

  // --- 🌌 2. AVATARS COLLECTION MAP 🌌 ---
  const avatarCollections = {
    "Vishnu": [
      { name: "Lord Vishnu", mantra: "Om Namo Narayanaya", description: "Preserver of the universe.", bgGradient: "from-yellow-900 via-amber-900 to-black", imageUrl: "/vishnu.jpg" },
      { name: "Matsya Avatar", mantra: "Om Matsyaya Namah", description: "The Fish avatar.", bgGradient: "from-cyan-900 via-blue-950 to-black", imageUrl: "/matsya.jpg" },
      { name: "Kurma Avatar", mantra: "Om Kurmaya Namah", description: "The Tortoise avatar.", bgGradient: "from-teal-900 via-green-950 to-black", imageUrl: "/kurma.jpg" },
      { name: "Varaha Avatar", mantra: "Om Varahaya Namah", description: "The Boar avatar.", bgGradient: "from-stone-800 via-amber-950 to-black", imageUrl: "/varaha.jpg" },
      { name: "Narasimha", mantra: "Om Ugram Veeram Mahavishnum", description: "The Half-Man Half-Lion avatar.", bgGradient: "from-red-900 via-orange-950 to-black", imageUrl: "/narasimha.jpg" },
      { name: "Vamana Avatar", mantra: "Om Vamanaya Namah", description: "The Dwarf Brahmin avatar.", bgGradient: "from-yellow-700 via-orange-900 to-black", imageUrl: "/vamana.jpg" },
      { name: "Parashurama", mantra: "Om Jamadagnyaya Namah", description: "The Warrior Sage avatar.", bgGradient: "from-red-800 via-stone-900 to-black", imageUrl: "/parashurama.jpg" },
      { name: "Lord Rama", mantra: "Om Shri Ramaya Namah", description: "The Maryada Purushottama.", bgGradient: "from-blue-800 via-indigo-950 to-black", imageUrl: "/rama.jpg" },
      { name: "Lord Krishna", mantra: "Om Namo Bhagavate Vasudevaya", description: "The Supreme Lord of compassion.", bgGradient: "from-indigo-900 via-purple-950 to-black", imageUrl: "/krishna.jpg" },
      { name: "Buddha Avatar", mantra: "Om Buddhaya Namah", description: "The Enlightened One.", bgGradient: "from-amber-700 via-yellow-900 to-black", imageUrl: "/buddha.jpg" },
      { name: "Balarama", mantra: "Om Balaramaya Namah", description: "Elder brother of Lord Krishna.", bgGradient: "from-blue-900 via-indigo-950 to-black", imageUrl: "/balarama.jpg" },
      { name: "Kalki Avatar", mantra: "Om Kalkine Namah", description: "The future warrior avatar.", bgGradient: "from-gray-800 via-slate-900 to-black", imageUrl: "/kalki.jpg" }
    ],
    "Shiva": [
      { name: "Lord Shiva", mantra: "Om Namah Shivaya", description: "Cosmic destroyer and transformer.", bgGradient: "from-blue-900 via-gray-900 to-black", imageUrl: "/shiva.jpg", videoUrl: "/lord_shiva.mp4" },
      { name: "Mahakala", mantra: "Om Hroum Joom Sah", description: "Destroyer of time and death.", bgGradient: "from-black via-zinc-900 to-black", imageUrl: "/mahakala.jpg" },
      { name: "Nataraja", mantra: "Om Nateshwaraya Namah", description: "The cosmic dancer.", bgGradient: "from-orange-900 via-red-950 to-black", imageUrl: "/nataraja.jpg" },
      { name: "Ardhanarishvara", mantra: "Om Namah Shivaya", description: "Androgynous form of Shiva & Parvati.", bgGradient: "from-purple-900 via-pink-950 to-black", imageUrl: "/ardhanarishvara.jpg" },
      { name: "Bhairava", mantra: "Om Batuk Bhairavaya Namaha", description: "Fierce manifestation of Shiva.", bgGradient: "from-red-950 via-black to-black", imageUrl: "/bhairava.jpg" },
      { name: "Dakshinamurti", mantra: "Om Dakshinamurtaye Namaha", description: "Shiva as the ultimate guru.", bgGradient: "from-amber-900 via-yellow-950 to-black", imageUrl: "/dakshinamurti.jpg" },
      { name: "Sharabha", mantra: "Om Sharabhaya Namah", description: "Fierce form to tame Narasimha.", bgGradient: "from-zinc-800 via-black to-black", imageUrl: "/sharabha.jpg" },
      { name: "Veerabhadra", mantra: "Om Veerabhadraya Namah", description: "Fierce warrior form of Shiva.", bgGradient: "from-red-900 via-orange-950 to-black", imageUrl: "/veerabhadra.jpg" },
      { name: "Harihara", mantra: "Om Hariharaya Namah", description: "Combined deity form of Vishnu and Shiva.", bgGradient: "from-blue-900 via-purple-950 to-black", imageUrl: "/harihara.jpg" }
    ],
    "Devi": [
      { name: "Goddess Durga", mantra: "Om Dum Durgayei Namaha", description: "Divine mother representing power.", bgGradient: "from-red-900 via-amber-950 to-black", imageUrl: "/durga.jpg" },
      { name: "Goddess Kali", mantra: "Om Krim Kalikayai Namah", description: "Destroyer of ego and time.", bgGradient: "from-black via-zinc-900 to-red-950", imageUrl: "/kali.jpg" },
      { name: "Goddess Parvati", mantra: "Om Parvatyai Namaha", description: "Gentle and nurturing Goddess.", bgGradient: "from-pink-800 via-purple-900 to-black", imageUrl: "/parvati.jpg" },
      { name: "Goddess Sati", mantra: "Om Satiyai Namaha", description: "The first consort of Lord Shiva.", bgGradient: "from-red-800 via-rose-950 to-black", imageUrl: "/sati.jpg" },
      { name: "Goddess Gauri", mantra: "Om Mahagauriyai Namaha", description: "The radiant goddess of purity.", bgGradient: "from-rose-800 via-pink-900 to-black", imageUrl: "/gauri.jpg" },
      { name: "Goddess Annapurna", mantra: "Om Annapurnayai Namaha", description: "Goddess of nourishment.", bgGradient: "from-amber-700 via-orange-900 to-black", imageUrl: "/annapurna.jpg" },
      { name: "Tripura Sundari", mantra: "Om Shrim Hrim Klim", description: "Most beautiful goddess.", bgGradient: "from-red-800 via-pink-950 to-black", imageUrl: "/tripurasundari.jpg" },
      { name: "Goddess Bhuvaneshwari", mantra: "Om Hrim Bhuvaneshwaryai Namah", description: "The creator of the universe.", bgGradient: "from-rose-700 via-red-900 to-black", imageUrl: "/bhuvaneshwari.jpg" },
      { name: "Goddess Chandi", mantra: "Om Chandikayai Namaha", description: "Terrifying form of Durga.", bgGradient: "from-red-950 via-black to-black", imageUrl: "/chandi.jpg" }
    ],
    "Ganesha": [
      { name: "Lord Ganesha", mantra: "Om Gan Ganapataye Namaha", description: "Remover of obstacles.", bgGradient: "from-amber-800 via-red-950 to-black", imageUrl: "/ganesha.jpg" },
      { name: "Vakratunda", mantra: "Om Vakratundaya Namaha", description: "The curved trunk lord.", bgGradient: "from-orange-800 via-amber-950 to-black", imageUrl: "/vakratunda.jpg" },
      { name: "Ekadanta", mantra: "Om Ekadantaya Namaha", description: "The single-tusked god.", bgGradient: "from-red-800 via-orange-900 to-black", imageUrl: "/ekadanta.jpg" },
      { name: "Mahodara", mantra: "Om Mahodaraya Namaha", description: "The one with a large belly.", bgGradient: "from-amber-700 via-orange-900 to-black", imageUrl: "/mahodara.jpg" },
      { name: "Gajanana", mantra: "Om Gajananaya Namaha", description: "The elephant-faced lord.", bgGradient: "from-amber-900 via-yellow-950 to-black", imageUrl: "/gajanana.jpg" },
      { name: "Lambodara", mantra: "Om Lambodaraya Namaha", description: "Lord with universal belly.", bgGradient: "from-yellow-700 via-orange-800 to-black", imageUrl: "/lambodara.jpg" },
      { name: "Vikata", mantra: "Om Vikataya Namaha", description: "Ferocious form of Ganesha.", bgGradient: "from-orange-700 via-red-900 to-black", imageUrl: "/vikata.jpg" },
      { name: "Vighnaraja", mantra: "Om Vighnarajaya Namaha", description: "Supreme king of obstacles.", bgGradient: "from-red-700 via-amber-900 to-black", imageUrl: "/vighnaraja.jpg" },
      { name: "Dhumravarna", mantra: "Om Dhumravarnaya Namaha", description: "Smoke-colored form of Ganesha.", bgGradient: "from-zinc-700 via-gray-900 to-black", imageUrl: "/dhumravarna.jpg" }
    ],
    "Kartikeya": [
      { name: "Lord Kartikeya", mantra: "Om Saravanabhavaya Namah", description: "God of war and wisdom.", bgGradient: "from-red-800 via-orange-900 to-black", imageUrl: "/kartikeya.jpg" },
      { name: "Skanda", mantra: "Om Skandaya Namaha", description: "Commander of gods.", bgGradient: "from-red-800 via-orange-900 to-black", imageUrl: "/skanda.jpg" },
      { name: "Subrahmanya", mantra: "Om Subrahmanyaya Namaha", description: "Supreme cosmic being.", bgGradient: "from-orange-700 via-red-900 to-black", imageUrl: "/subrahmanya.jpg" },
      { name: "Shanmukha", mantra: "Om Shanmukhaya Namaha", description: "The six-faced deity.", bgGradient: "from-red-900 via-orange-950 to-black", imageUrl: "/shanmukha.jpg" },
      { name: "Saravanabhava", mantra: "Om Saravanabhavaya Namah", description: "Born in the reed forest.", bgGradient: "from-yellow-800 via-amber-900 to-black", imageUrl: "/saravanabhava.jpg" },
      { name: "Devasenapati", mantra: "Om Devasenapataye Namaha", description: "Commander of celestial armies.", bgGradient: "from-red-700 via-rose-900 to-black", imageUrl: "/devasenapati.jpg" }
    ],
    "Hanuman": [
      { name: "Lord Hanuman", mantra: "Om Ham Hanumate Namaha", description: "Symbol of devotion.", bgGradient: "from-orange-900 via-red-950 to-black", imageUrl: "/hanuman.jpg" },
      { name: "Anjaneya", mantra: "Om Anjaneyaya Namaha", description: "Son of Anjana.", bgGradient: "from-amber-800 via-orange-900 to-black", imageUrl: "/anjaneya.jpg" },
      { name: "Bajrangbali", mantra: "Om Bajrangbalaye Namaha", description: "The strong-bodied lord.", bgGradient: "from-red-800 via-orange-950 to-black", imageUrl: "/bajrangbali.jpg" },
      { name: "Maruti", mantra: "Om Marutaye Namaha", description: "Son of the Wind God.", bgGradient: "from-yellow-700 via-orange-800 to-black", imageUrl: "/maruti.jpg" },
      { name: "Kesari Nandan", mantra: "Om Kesari Nandanaya Namaha", description: "Son of Kesari.", bgGradient: "from-orange-700 via-amber-900 to-black", imageUrl: "/kesarinandan.jpg" },
      { name: "Pavanputra", mantra: "Om Pavanputraya Namaha", description: "Son of the Wind.", bgGradient: "from-amber-600 via-yellow-800 to-black", imageUrl: "/pavanputra.jpg" },
      { name: "Sankat Mochan", mantra: "Om Sankat Mochanaya Namaha", description: "Dispeller of sorrows.", bgGradient: "from-orange-800 via-red-900 to-black", imageUrl: "/sankatmochan.jpg" }
    ],
    "Surya": [
      { name: "Lord Surya", mantra: "Om Suryaya Namaha", description: "The Sun God.", bgGradient: "from-yellow-700 via-orange-800 to-black", imageUrl: "/surya.jpg" },
      { name: "Aditya", mantra: "Om Adityaya Namaha", description: "The son of Aditi.", bgGradient: "from-yellow-700 via-orange-800 to-black", imageUrl: "/aditya.jpg" },
      { name: "Bhaskara", mantra: "Om Bhaskaraya Namaha", description: "The creator of light.", bgGradient: "from-orange-600 via-amber-800 to-black", imageUrl: "/bhaskara.jpg" },
      { name: "Savitr", mantra: "Om Savitre Namaha", description: "The sun before sunrise.", bgGradient: "from-amber-600 via-yellow-800 to-black", imageUrl: "/savitr.jpg" },
      { name: "Martanda", mantra: "Om Martandaya Namaha", description: "Cosmic life-giving sun.", bgGradient: "from-red-600 via-orange-900 to-black", imageUrl: "/martanda.jpg" },
      { name: "Vivasvan", mantra: "Om Vivasvanaya Namaha", description: "The radiant sun.", bgGradient: "from-yellow-800 via-amber-950 to-black", imageUrl: "/vivasvan.jpg" }
    ],
    "Lakshmi": [
      { name: "Goddess Lakshmi", mantra: "Om Shrim Mahalakshmyai Namah", description: "Goddess of wealth.", bgGradient: "from-amber-700 via-yellow-950 to-black", imageUrl: "/lakshmi.jpg" },
      { name: "Adi Lakshmi", mantra: "Om Adi Lakshmyai Namaha", description: "Primeval Goddess Lakshmi.", bgGradient: "from-pink-700 via-rose-900 to-black", imageUrl: "/adilakshmi.jpg" },
      { name: "Dhanya Lakshmi", mantra: "Om Dhanya Lakshmyai Namaha", description: "Goddess of agricultural wealth.", bgGradient: "from-green-700 via-emerald-900 to-black", imageUrl: "/dhanyalakshmi.jpg" },
      { name: "Dhairya Lakshmi", mantra: "Om Dhairya Lakshmyai Namaha", description: "Goddess of courage.", bgGradient: "from-red-700 via-rose-900 to-black", imageUrl: "/dhairyalakshmi.jpg" },
      { name: "Gaja Lakshmi", mantra: "Om Gaja Lakshmyai Namaha", description: "Goddess with elephants.", bgGradient: "from-amber-700 via-yellow-900 to-black", imageUrl: "/gajalakshmi.jpg" },
      { name: "Santana Lakshmi", mantra: "Om Santana Lakshmyai Namaha", description: "Goddess of offspring.", bgGradient: "from-yellow-600 via-amber-800 to-black", imageUrl: "/santanalakshmi.jpg" },
      { name: "Vijaya Lakshmi", mantra: "Om Vijaya Lakshmyai Namaha", description: "Goddess of victory.", bgGradient: "from-orange-700 via-red-900 to-black", imageUrl: "/vijayalakshmi.jpg" },
      { name: "Vidya Lakshmi", mantra: "Om Vidya Lakshmyai Namaha", description: "Goddess of knowledge.", bgGradient: "from-blue-700 via-indigo-900 to-black", imageUrl: "/vidyalakshmi.jpg" },
      { name: "Dhana Lakshmi", mantra: "Om Dhana Lakshmyai Namaha", description: "Goddess of financial wealth.", bgGradient: "from-yellow-700 via-amber-900 to-black", imageUrl: "/dhanalakshmi.jpg" }
    ],
    "Saraswati": [
      { name: "Goddess Saraswati", mantra: "Om Aim Saraswatyai Namah", description: "Goddess of knowledge.", bgGradient: "from-teal-900 via-cyan-950 to-black", imageUrl: "/saraswati.jpg" },
      { name: "Vani", mantra: "Om Vaniyai Namaha", description: "Goddess of speech.", bgGradient: "from-cyan-800 via-blue-900 to-black", imageUrl: "/vani.jpg" },
      { name: "Bharati", mantra: "Om Bharatiyai Namaha", description: "Goddess of literature.", bgGradient: "from-teal-700 via-cyan-900 to-black", imageUrl: "/bharati.jpg" },
      { name: "Sharada", mantra: "Om Sharadayai Namaha", description: "Goddess of the autumn season.", bgGradient: "from-blue-700 via-indigo-900 to-black", imageUrl: "/sharada.jpg" },
      { name: "Veenapani", mantra: "Om Veenapaniyai Namaha", description: "The goddess holding the Veena.", bgGradient: "from-sky-700 via-blue-900 to-black", imageUrl: "/veenapani.jpg" }
    ],
    "Brahma": [
      { name: "Lord Brahma", mantra: "Om Vedatmane Vidmahe", description: "Creator of the universe.", bgGradient: "from-red-900 via-orange-950 to-black", imageUrl: "/brahma.jpg" },
      { name: "Prajapati", mantra: "Om Prajapataye Namaha", description: "The lord of creatures.", bgGradient: "from-red-900 via-orange-950 to-black", imageUrl: "/prajapati.jpg" },
      { name: "Chaturmukha Brahma", mantra: "Om Vedatmane Vidmahe", description: "Four-faced creator.", bgGradient: "from-amber-800 via-orange-900 to-black", imageUrl: "/brahma.jpg" },
      { name: "Hiranyagarbha", mantra: "Om Hiranyagarbhaya Namaha", description: "The golden womb.", bgGradient: "from-yellow-800 via-amber-950 to-black", imageUrl: "/hiranyagarbha.jpg" }
    ],
    "Rama": [
      { name: "Lord Rama", mantra: "Om Shri Ramaya Namah", description: "Maryada Purushottama.", bgGradient: "from-blue-800 via-indigo-950 to-black", imageUrl: "/rama.jpg" },
      { name: "Maryada Purushottama", mantra: "Om Shri Ramaya Namah", description: "The perfect man of virtue.", bgGradient: "from-blue-800 via-indigo-950 to-black", imageUrl: "/rama.jpg" }
    ],
    "Krishna": [
      { name: "Lord Krishna", mantra: "Om Namo Bhagavate Vasudevaya", description: "Supreme Lord of compassion.", bgGradient: "from-indigo-900 via-purple-950 to-black", imageUrl: "/krishna.jpg" },
      { name: "Govinda", mantra: "Om Govindaya Namaha", description: "The finder of cows.", bgGradient: "from-indigo-800 via-purple-900 to-black", imageUrl: "/govinda.jpg" },
      { name: "Gopala", mantra: "Om Gopalaya Namaha", description: "The protector of cows.", bgGradient: "from-blue-700 via-indigo-900 to-black", imageUrl: "/gopala.jpg" },
      { name: "Madhava", mantra: "Om Madhavaya Namaha", description: "Husband of Goddess Fortune.", bgGradient: "from-purple-700 via-fuchsia-900 to-black", imageUrl: "/madhava.jpg" },
      { name: "Damodara", mantra: "Om Damodaraya Namaha", description: "The one tied with a rope.", bgGradient: "from-indigo-900 via-blue-950 to-black", imageUrl: "/damodara.jpg" }
    ],
    "Narasimha": [
      { name: "Lord Narasimha", mantra: "Om Ugram Veeram Mahavishnum", description: "The fierce avatar.", bgGradient: "from-red-900 via-black to-black", imageUrl: "/narasimha.jpg" },
      { name: "Ugra Narasimha", mantra: "Om Ugram Veeram Mahavishnum", description: "Fierce and angry form.", bgGradient: "from-red-900 via-black to-black", imageUrl: "/ugranarasimha.jpg" },
      { name: "Lakshmi Narasimha", mantra: "Om Lakshmi Narasimhaya Namaha", description: "Calm form with Goddess Lakshmi.", bgGradient: "from-orange-800 via-red-900 to-black", imageUrl: "/lakshminarasimha.jpg" },
      { name: "Yoga Narasimha", mantra: "Om Yoga Narasimhaya Namaha", description: "Form deep in yogic meditation.", bgGradient: "from-amber-800 via-yellow-900 to-black", imageUrl: "/yoganarasimha.jpg" },
      { name: "Jwala Narasimha", mantra: "Om Jwala Narasimhaya Namaha", description: "Form radiating divine fire.", bgGradient: "from-red-700 via-orange-900 to-black", imageUrl: "/jwalanarasimha.jpg" }
    ],
    "Venkateswara": [
      { name: "Lord Venkateswara", mantra: "Om Namo Venkateshaya", description: "Lord of Seven Hills.", bgGradient: "from-yellow-900 via-amber-950 to-black", imageUrl: "/venkateswara.jpg" },
      { name: "Venkatachalapati", mantra: "Om Namo Venkateshaya", description: "The Lord of Venkata Hill.", bgGradient: "from-yellow-900 via-amber-950 to-black", imageUrl: "/venkatachalapati.jpg" },
      { name: "Balaji", mantra: "Om Balaji Namaha", description: "The supreme child-like lord.", bgGradient: "from-amber-800 via-orange-900 to-black", imageUrl: "/balaji.jpg" },
      { name: "Srinivasa", mantra: "Om Shri Srinivasaya Namaha", description: "The abode of wealth.", bgGradient: "from-yellow-800 via-amber-900 to-black", imageUrl: "/srinivasa.jpg" }
    ],
    "Jagannatha": [
      { name: "Lord Jagannatha", mantra: "Om Jagannathaya Namah", description: "Lord of the Universe.", bgGradient: "from-red-800 via-orange-950 to-black", imageUrl: "/jagannath.jpg" },
      { name: "Balabhadra", mantra: "Om Balabhadraya Namaha", description: "Elder brother of Jagannatha.", bgGradient: "from-stone-700 via-gray-900 to-black", imageUrl: "/balabhadra.jpg" },
      { name: "Subhadra", mantra: "Om Subhadrayai Namaha", description: "Younger sister of Jagannatha.", bgGradient: "from-yellow-700 via-amber-900 to-black", imageUrl: "/subhadra.jpg" }
    ]
  };

  const backupImg = "https://placehold.co/300x300/f59e0b/ffffff?text=Om";

  // --- STATES ---
  const [activeCategory, setActiveCategory] = useState("Shiva");
  const [selectedDeity, setSelectedDeity] = useState(avatarCollections["Shiva"][0]);
  
  const [isAartiActive, setIsAartiActive] = useState(false);
  const [bellRinging, setBellRinging] = useState(false);
  const [shankhBlowing, setShankhBlowing] = useState(false);
  const [showFlowers, setShowFlowers] = useState(false);
  
  const [isPoojaMode, setIsPoojaMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [poojaComplete, setPoojaComplete] = useState(false);

  // Dynamic Array that resets animation safely
  const [fallingFlowers, setFallingFlowers] = useState([]);

  const poojaSteps = [
    { id: 1, title: "Pavitrikaran", icon: "💧", action: "Sprinkle Holy Water", mantra: "Om Apavitrah Pavitro Va...", desc: "Mentally purify your mind, body, and surroundings." },
    { id: 2, title: "Aachaman", icon: "🚰", action: "Take 3 Sips of Jal", mantra: "Om Keshavaaya Namah, Om Madhavaaya Namah...", desc: "Purify your inner soul and awaken your spiritual energy." },
    { id: 3, title: "Sankalpa", icon: "🤲", action: "Take Sankalpa", mantra: "Om Vishnu Vishnu Vishnu... Mamasamasta Paapakshayaartham...", desc: "Set a clear intention for this prayer holding water and a flower." },
    { id: 4, title: "Ganesha Pranam", icon: "🐘", action: "Offer Flowers to Ganesha", mantra: "Vakratunda Mahakaya Surya Koti Samaprabha...", desc: "Invoke Lord Ganesha to remove all obstacles." },
    { id: 5, title: "Panchopachara", icon: "🌺", action: `Offer Pushpanjali to ${selectedDeity.name}`, mantra: "Om Lam Prithvyatmakam Gandham Samarpayami...", desc: `Offer Sandalwood, Flowers, Dhoop, Diya, and Naivedyam to ${selectedDeity.name}.` },
    { id: 6, title: "Kshama Prarthana", icon: "🙇‍♂️", action: "Seek Forgiveness", mantra: "Mantraheenam Kriyaheenam Bhaktiheenam Janardana...", desc: "Bow down and ask the divine for forgiveness for any mistakes." }
  ];

  // --- 🌸 GET CUSTOM FLOWERS FOR DEITY 🌸 ---
  const getDeityFlowers = () => {
    switch(activeCategory) {
      case "Shiva": return ['🌿', '🌼', '🍃'];
      case "Devi":
      case "Lakshmi":
      case "Saraswati": return ['🌺', '🌹', '🌸'];
      case "Vishnu":
      case "Krishna":
      case "Rama":
      case "Jagannatha":
      case "Venkateswara":
      case "Narasimha": return ['🌼', '🌻', '🌸', '🌿'];
      case "Ganesha": return ['🌺', '🌼', '🌿'];
      case "Hanuman": return ['🌹', '🌼', '🌺'];
      case "Surya": return ['🌻', '🌼', '🌺'];
      default: return ['🌸', '🌺', '🌼', '🌹', '🌿'];
    }
  };

  const generateFlowers = () => {
    const flowers = getDeityFlowers();
    const newFlowers = [...Array(35)].map((_, i) => ({
      id: Math.random(),
      emoji: flowers[Math.floor(Math.random() * flowers.length)],
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 2}s`,
      animationDuration: `${2 + Math.random() * 2}s`
    }));
    setFallingFlowers(newFlowers);
    setShowFlowers(true);
  };

  // --- HANDLERS ---
  const playAudio = (filePath) => {
    try { const audio = new Audio(filePath); audio.play().catch(() => {}); } catch (error) {}
  };

  const triggerBell = () => { setBellRinging(true); playAudio('/bell.mp3'); setTimeout(() => setBellRinging(false), 2000); };
  const triggerShankh = () => { setShankhBlowing(true); playAudio('/shankh.mp3'); setTimeout(() => setShankhBlowing(false), 3000); };

  const triggerTemporaryFlowerRain = () => {
    generateFlowers();
    setTimeout(() => {
      if (!isAartiActive) setShowFlowers(false);
    }, 3500);
  };

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setSelectedDeity(avatarCollections[categoryId][0]); 
    setIsAartiActive(false); setIsPoojaMode(false); setCurrentStep(0); setPoojaComplete(false);
    triggerTemporaryFlowerRain();
  };

  const handleAvatarChange = (avatar) => {
    setSelectedDeity(avatar);
    setIsAartiActive(false); setIsPoojaMode(false); setCurrentStep(0); setPoojaComplete(false);
    triggerTemporaryFlowerRain();
  };

  const toggleAarti = () => {
    if (isAartiActive) {
      setIsAartiActive(false);
      setShowFlowers(false);
    } else {
      setIsAartiActive(true);
      generateFlowers();
    }
  };

  const startPooja = () => { setIsAartiActive(false); setShowFlowers(false); triggerShankh(); setTimeout(() => { setIsPoojaMode(true); }, 1500); };

  const handlePoojaAction = () => {
    setIsAnimating(true); playAudio('/bell.mp3');
    if (currentStep === 3 || currentStep === 4) triggerTemporaryFlowerRain();
    setTimeout(() => {
      setIsAnimating(false);
      if (currentStep < poojaSteps.length - 1) { setCurrentStep(currentStep + 1); } 
      else { setPoojaComplete(true); triggerTemporaryFlowerRain(); triggerShankh(); }
    }, 2000);
  };

  const exitPooja = () => { setIsPoojaMode(false); setCurrentStep(0); setPoojaComplete(false); setShowFlowers(false); };

  // Split avatars for Desktop Left and Right sidebars INSIDE the Mandir
  const currentAvatars = avatarCollections[activeCategory] || avatarCollections["Shiva"];
  const midPoint = Math.ceil(currentAvatars.length / 2);
  const leftAvatars = currentAvatars.slice(0, midPoint);
  const rightAvatars = currentAvatars.slice(midPoint);

  return (
    <div className={`min-h-screen bg-gradient-to-b ${selectedDeity.bgGradient} text-white py-8 px-4 transition-all duration-1000 relative overflow-hidden`}>
      
      <style>{`
        @keyframes fall { 
          0% { top: -10%; transform: rotate(0deg); opacity: 1; } 
          100% { top: 110%; transform: rotate(360deg); opacity: 0; } 
        }
        .flower-petal { position: absolute; animation: fall 3s linear infinite; z-index: 50; font-size: 1.5rem; pointer-events: none; }
        
        .single-line-scrollbar::-webkit-scrollbar { width: 2px; height: 2px; }
        .single-line-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .single-line-scrollbar::-webkit-scrollbar-thumb { background: rgba(245, 158, 11, 0.8); border-radius: 10px; }
        .single-line-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(245, 158, 11, 1); }
      `}</style>

      <div className="max-w-7xl mx-auto text-center relative z-10 flex flex-col items-center w-full">
        
        {/* --- 🌟 UI COMPONENT 1: MAIN DEITIES (TOP LEVEL) 🌟 --- */}
        {!isPoojaMode && (
          <div className="mb-6 bg-black/40 border border-amber-500/20 p-4 rounded-2xl w-full max-w-5xl shadow-lg backdrop-blur-md">
            <h3 className="text-amber-500 font-semibold mb-3 text-xs tracking-widest uppercase">Select Primary Deity</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {mainCategories.map((cat) => (
                <button 
                  key={cat.id} 
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-4 py-2 rounded-full border text-xs md:text-sm font-bold transition-all shadow-md flex items-center gap-2 ${activeCategory === cat.id ? 'bg-amber-600 border-amber-400 text-white scale-105 shadow-[0_0_15px_rgba(245,158,11,0.6)]' : 'bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800'}`}
                >
                  <img src={cat.imageUrl} alt={cat.name} className="w-5 h-5 rounded-full object-cover border border-amber-500" onError={(e) => { e.target.onerror = null; e.target.src = backupImg; }} />
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* --- 🌟 UI COMPONENT 2: THE MAIN SANCTUM (WITH AVATARS & FLOWERS INSIDE) 🌟 --- */}
        <div className={`relative bg-black/60 border ${isAartiActive || isPoojaMode ? 'border-amber-500/60 shadow-[0_0_80px_rgba(245,158,11,0.3)]' : 'border-amber-500/40 shadow-2xl'} rounded-3xl p-4 md:p-8 backdrop-blur-xl overflow-hidden flex flex-col xl:flex-row items-center xl:items-stretch justify-between w-full max-w-6xl gap-6 transition-all duration-700`}>
          
          <div className="absolute inset-0 bg-radial from-amber-500/5 via-transparent to-transparent pointer-events-none"></div>

          {/* 🌸 FLOWER RAIN (CONSTRAINED TO THE MANDIR ONLY) 🌸 */}
          {showFlowers && (
            <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden rounded-3xl">
              {fallingFlowers.map((flower) => (
                <div key={flower.id} className="flower-petal" style={{ left: flower.left, animationDelay: flower.animationDelay, animationDuration: flower.animationDuration }}>
                  {flower.emoji}
                </div>
              ))}
            </div>
          )}

          {/* 📱 MOBILE/TABLET: Avatars inside Mandir (Top Horizontal Scroll) */}
          {!isPoojaMode && (
            <div className="xl:hidden w-full relative z-10 mb-2 border-b border-amber-500/20 pb-4">
              <h3 className="text-amber-400 font-semibold mb-3 text-xs tracking-widest uppercase">Avatars of {activeCategory}</h3>
              <div className="flex overflow-x-auto gap-3 pb-3 single-line-scrollbar snap-x">
                {currentAvatars.map((avatar, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => handleAvatarChange(avatar)} 
                    className={`snap-center flex-shrink-0 w-24 p-2.5 rounded-2xl border transition-all flex flex-col items-center justify-start gap-2 backdrop-blur-md ${selectedDeity.name === avatar.name ? 'bg-gradient-to-b from-amber-600/60 to-orange-900/60 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.6)] scale-105' : 'bg-black/40 border-white/10 hover:bg-white/10'}`}
                  >
                    <img src={avatar.imageUrl} alt={avatar.name} className="w-12 h-12 object-cover rounded-full border border-amber-500 shadow-sm" onError={(e) => { e.target.onerror = null; e.target.src = backupImg; }} />
                    <span className="font-bold text-[10px] leading-tight text-center">{avatar.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 💻 DESKTOP: LEFT AVATARS (Inside Mandir) */}
          {!isPoojaMode && leftAvatars.length > 0 && (
            <div className="hidden xl:flex flex-col gap-3 w-32 max-h-[500px] overflow-y-auto single-line-scrollbar pr-3 relative z-10">
              {leftAvatars.map((avatar, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleAvatarChange(avatar)} 
                  className={`flex flex-col items-center justify-start gap-2 p-3 rounded-2xl border transition-all backdrop-blur-md w-full ${selectedDeity.name === avatar.name ? 'bg-gradient-to-b from-amber-600/60 to-orange-900/60 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.6)] scale-105' : 'bg-black/40 border-white/10 hover:bg-white/10 hover:scale-105'}`}
                >
                  <img src={avatar.imageUrl} alt={avatar.name} className="w-16 h-16 object-cover rounded-full border-2 border-amber-500 shadow-md" onError={(e) => { e.target.onerror = null; e.target.src = backupImg; }} />
                  <span className="font-bold text-[11px] leading-tight text-center">{avatar.name}</span>
                </button>
              ))}
            </div>
          )}

          {/* 🌟 CENTER STAGE (THE IDOL & POOJA) 🌟 */}
          <div className="flex-1 flex flex-col items-center relative z-10 w-full min-w-[300px]">
            <span className="text-amber-400 font-bold tracking-widest uppercase text-[10px] bg-black/40 px-3 py-1 rounded-full border border-amber-400/30 mb-4">
              {isPoojaMode ? "Shastriya Vidhi Pooja" : "5D Virtual Sanctum"}
            </span>

            {/* 👈 VIDEO OR IMAGE RENDERER */}
            <div className="relative z-10 mb-6 flex justify-center items-center">
              <div className={`absolute inset-0 rounded-full blur-3xl transition-all duration-1000 ${isAartiActive || isPoojaMode ? 'bg-amber-500 opacity-70 scale-150' : 'bg-amber-600/30 opacity-30 scale-100'}`}></div>
              
              {selectedDeity.videoUrl ? (
                <video 
                  src={selectedDeity.videoUrl}
                  poster={selectedDeity.imageUrl}
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className={`relative z-10 w-40 h-40 md:w-56 md:h-56 object-cover rounded-full border-4 border-amber-400 transition-transform duration-1000 ${isAartiActive || isPoojaMode ? 'scale-110 shadow-[0_0_80px_rgba(245,158,11,0.8)]' : 'scale-100 shadow-[0_0_30px_rgba(245,158,11,0.4)]'}`}
                />
              ) : (
                <img 
                  src={selectedDeity.imageUrl} 
                  alt={selectedDeity.name} 
                  className={`relative z-10 w-40 h-40 md:w-56 md:h-56 object-cover rounded-full border-4 border-amber-400 transition-transform duration-1000 ${isAartiActive || isPoojaMode ? 'scale-110 shadow-[0_0_80px_rgba(245,158,11,0.8)]' : 'scale-100 shadow-[0_0_30px_rgba(245,158,11,0.4)]'}`}
                  onError={(e) => { e.target.onerror = null; e.target.src = backupImg; }} 
                />
              )}
              
              {isAartiActive && (
                <div className="absolute top-1/2 left-1/2 w-[160%] h-[160%] -translate-x-1/2 -translate-y-1/2 border-4 border-dashed border-amber-500/60 rounded-full animate-[spin_3s_linear_infinite] pointer-events-none">
                  <div className="absolute -top-4 left-1/2 text-4xl drop-shadow-[0_0_20px_rgba(245,158,11,1)]">🪔</div>
                  <div className="absolute -bottom-4 left-1/2 text-4xl drop-shadow-[0_0_20px_rgba(245,158,11,1)]">🌺</div>
                </div>
              )}
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-amber-300 mb-2 drop-shadow-md">{selectedDeity.name}</h2>
            
            {/* 🪔 NORMAL MODE CONTROLS */}
            {!isPoojaMode && (
              <div className="animate-fade-in-up w-full flex flex-col items-center">
                <p className="text-gray-300 italic max-w-sm mb-6 text-sm md:text-base">{selectedDeity.description}</p>
                <div className="bg-amber-500/10 border border-amber-400/30 px-5 py-2.5 rounded-xl mb-8 shadow-inner">
                  <p className="text-amber-200 font-mono tracking-wider text-base md:text-lg">"{selectedDeity.mantra}"</p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-3 relative z-10 w-full max-w-lg">
                  <button onClick={triggerShankh} className={`px-4 py-3 rounded-xl font-bold border transition-all flex items-center gap-2 flex-1 justify-center ${shankhBlowing ? 'bg-amber-100 text-black scale-105 shadow-[0_0_25px_rgba(255,255,255,0.8)]' : 'bg-gray-800/80 border-gray-700 text-white hover:bg-gray-700'}`}><span className={shankhBlowing ? 'animate-bounce' : ''}>🐚</span> {shankhBlowing ? "Shankh Naad" : "Blow Shankh"}</button>
                  <button onClick={triggerBell} className={`px-4 py-3 rounded-xl font-bold border transition-all flex items-center gap-2 flex-1 justify-center ${bellRinging ? 'bg-amber-500 text-black scale-105 shadow-[0_0_25px_rgba(245,158,11,0.8)]' : 'bg-gray-800/80 border-gray-700 text-white hover:bg-gray-700'}`}><span className={bellRinging ? 'animate-wiggle' : ''}>🔔</span> {bellRinging ? "Ringing..." : "Ring Bell"}</button>
                  <button onClick={toggleAarti} className={`px-4 py-3 rounded-xl font-bold shadow-lg transition-all flex items-center gap-2 flex-1 justify-center ${isAartiActive ? 'bg-red-600 hover:bg-red-700 text-white animate-pulse' : 'bg-amber-600 hover:bg-amber-700 text-white'}`}><span>🪔</span> {isAartiActive ? "Stop Aarti" : "Start Aarti"}</button>
                  <button onClick={startPooja} className="w-full mt-3 px-8 py-4 rounded-xl font-extrabold shadow-2xl transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-black hover:scale-105 hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] background-animate"><span className="text-2xl">🌺</span> Perform Pooja</button>
                </div>
              </div>
            )}

            {/* 🌺 POOJA MODE CONTROLS */}
            {isPoojaMode && !poojaComplete && (
              <div className="animate-fade-in-up w-full max-w-xl mt-4 bg-black/50 p-6 md:p-8 rounded-2xl border border-amber-500/40 shadow-2xl backdrop-blur-xl">
                <div className="w-full bg-gray-800 rounded-full h-2 mb-6 shadow-inner"><div className="bg-gradient-to-r from-amber-600 to-amber-400 h-2 rounded-full transition-all duration-700 relative" style={{ width: `${((currentStep + 1) / poojaSteps.length) * 100}%` }}></div></div>
                <div className="text-amber-400 font-semibold mb-2 tracking-widest text-xs uppercase">Step {currentStep + 1} of {poojaSteps.length}</div>
                <div className={`text-6xl mb-6 ${isAnimating ? 'animate-bounce' : 'animate-pulse'}`}>{poojaSteps[currentStep].icon}</div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">{poojaSteps[currentStep].title}</h2>
                <div className="bg-amber-500/10 border border-amber-500/40 rounded-xl p-4 mb-6 shadow-inner"><p className="text-amber-200 font-mono text-base md:text-lg italic">"{poojaSteps[currentStep].mantra}"</p></div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button onClick={exitPooja} className="px-6 py-3 rounded-full font-bold border border-gray-500 text-gray-300 hover:bg-gray-800 transition-all w-full sm:w-auto">Leave</button>
                  <button onClick={handlePoojaAction} disabled={isAnimating} className={`px-8 py-3 rounded-full font-extrabold text-black transition-all flex items-center justify-center gap-2 w-full sm:w-auto min-w-[200px] ${isAnimating ? 'bg-amber-800 text-amber-200 scale-95 cursor-wait' : 'bg-gradient-to-r from-amber-500 to-yellow-400 hover:scale-105'}`}>
                    {isAnimating ? <><span className="animate-spin text-xl">⏳</span>...</> : <><span className="text-xl">✨</span> {poojaSteps[currentStep].action}</>}
                  </button>
                </div>
              </div>
            )}

            {/* 🙏 POOJA COMPLETE SCREEN */}
            {isPoojaMode && poojaComplete && (
              <div className="animate-fade-in-up w-full max-w-xl mt-4 bg-green-900/40 p-8 rounded-2xl border border-green-500/50 text-center shadow-[0_0_50px_rgba(34,197,94,0.3)] backdrop-blur-md">
                <div className="text-7xl mb-4 animate-bounce">🙏</div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-green-400 mb-4 drop-shadow-md">Pooja Sampann</h2>
                <p className="text-gray-100 text-base mb-8">Your virtual pooja to <strong>{selectedDeity.name}</strong> is completed.</p>
                <button onClick={exitPooja} className="bg-transparent border-2 border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-black font-bold py-3 px-8 rounded-full transition-all text-base shadow-[0_0_15px_rgba(245,158,11,0.4)]">Return to Sanctum</button>
              </div>
            )}
          </div>

          {/* 💻 DESKTOP: RIGHT AVATARS (Inside Mandir) */}
          {!isPoojaMode && rightAvatars.length > 0 && (
            <div className="hidden xl:flex flex-col gap-3 w-32 max-h-[500px] overflow-y-auto single-line-scrollbar pl-3 relative z-10">
              {rightAvatars.map((avatar, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleAvatarChange(avatar)} 
                  className={`flex flex-col items-center justify-start gap-2 p-3 rounded-2xl border transition-all backdrop-blur-md w-full ${selectedDeity.name === avatar.name ? 'bg-gradient-to-b from-amber-600/60 to-orange-900/60 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.6)] scale-105' : 'bg-black/40 border-white/10 hover:bg-white/10 hover:scale-105'}`}
                >
                  <img src={avatar.imageUrl} alt={avatar.name} className="w-16 h-16 object-cover rounded-full border-2 border-amber-500 shadow-md" onError={(e) => { e.target.onerror = null; e.target.src = backupImg; }} />
                  <span className="font-bold text-[11px] leading-tight text-center">{avatar.name}</span>
                </button>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}