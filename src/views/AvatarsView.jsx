import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AvatarsView() {
  // --- 🌌 ALL DEITIES & THEIR AVATARS (CATEGORIZED) 🌌 ---
  const avatarCollections = {
    "Lord Vishnu & Dashavatara": [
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
    "Lord Shiva Forms": [
      { name: "Lord Shiva", mantra: "Om Namah Shivaya", description: "Cosmic destroyer and transformer.", bgGradient: "from-blue-900 via-gray-900 to-black", imageUrl: "/shiva.jpg" },
      { name: "Mahakala", mantra: "Om Hroum Joom Sah", description: "Destroyer of time and death.", bgGradient: "from-black via-zinc-900 to-black", imageUrl: "/mahakala.jpg" },
      { name: "Nataraja", mantra: "Om Nateshwaraya Namah", description: "The cosmic dancer.", bgGradient: "from-orange-900 via-red-950 to-black", imageUrl: "/nataraja.jpg" },
      { name: "Ardhanarishvara", mantra: "Om Namah Shivaya", description: "Androgynous form of Shiva & Parvati.", bgGradient: "from-purple-900 via-pink-950 to-black", imageUrl: "/ardhanarishvara.jpg" },
      { name: "Bhairava", mantra: "Om Batuk Bhairavaya Namaha", description: "Fierce manifestation of Shiva.", bgGradient: "from-red-950 via-black to-black", imageUrl: "/bhairava.jpg" },
      { name: "Dakshinamurti", mantra: "Om Dakshinamurtaye Namaha", description: "Shiva as the ultimate guru.", bgGradient: "from-amber-900 via-yellow-950 to-black", imageUrl: "/dakshinamurti.jpg" },
      { name: "Sharabha", mantra: "Om Sharabhaya Namah", description: "Fierce form to tame Narasimha.", bgGradient: "from-zinc-800 via-black to-black", imageUrl: "/sharabha.jpg" },
      { name: "Lord Hanuman", mantra: "Om Ham Hanumate Namaha", description: "The 11th Rudra avatar of Shiva.", bgGradient: "from-orange-900 via-red-950 to-black", imageUrl: "/hanuman.jpg" },
      { name: "Veerabhadra", mantra: "Om Veerabhadraya Namah", description: "Fierce warrior form of Shiva.", bgGradient: "from-red-900 via-orange-950 to-black", imageUrl: "/veerabhadra.jpg" },
      { name: "Harihara", mantra: "Om Hariharaya Namah", description: "Combined deity form of Vishnu and Shiva.", bgGradient: "from-blue-900 via-purple-950 to-black", imageUrl: "/harihara.jpg" }
    ],
    "Goddess Devi / Shakti Forms": [
      { name: "Goddess Durga", mantra: "Om Dum Durgayei Namaha", description: "Divine mother representing power.", bgGradient: "from-red-900 via-amber-950 to-black", imageUrl: "/durga.jpg" },
      { name: "Goddess Kali", mantra: "Om Krim Kalikayai Namah", description: "Destroyer of ego and time.", bgGradient: "from-black via-zinc-900 to-red-950", imageUrl: "/kali.jpg" },
      { name: "Goddess Parvati", mantra: "Om Parvatyai Namaha", description: "Gentle and nurturing Goddess.", bgGradient: "from-pink-800 via-purple-900 to-black", imageUrl: "/parvati.jpg" },
      { name: "Goddess Sati", mantra: "Om Satiyai Namaha", description: "The first consort of Lord Shiva.", bgGradient: "from-red-800 via-rose-950 to-black", imageUrl: "/sati.jpg" },
      { name: "Goddess Gauri", mantra: "Om Mahagauriyai Namaha", description: "The radiant goddess of purity.", bgGradient: "from-rose-800 via-pink-900 to-black", imageUrl: "/gauri.jpg" },
      { name: "Goddess Annapurna", mantra: "Om Annapurnayai Namaha", description: "Goddess of nourishment.", bgGradient: "from-amber-700 via-orange-900 to-black", imageUrl: "/annapurna.jpg" },
      { name: "Lalita Tripurasundari", mantra: "Om Shrim Hrim Klim", description: "Most beautiful goddess.", bgGradient: "from-red-800 via-pink-950 to-black", imageUrl: "/tripurasundari.jpg" },
      { name: "Goddess Bhuvaneshwari", mantra: "Om Hrim Bhuvaneshwaryai Namah", description: "The creator of the universe.", bgGradient: "from-rose-700 via-red-900 to-black", imageUrl: "/bhuvaneshwari.jpg" },
      { name: "Goddess Chandi", mantra: "Om Chandikayai Namaha", description: "Terrifying form of Durga.", bgGradient: "from-red-950 via-black to-black", imageUrl: "/chandi.jpg" }
    ],
    "Lord Ganesha Forms": [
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
    "Lord Kartikeya / Murugan": [
      { name: "Lord Kartikeya", mantra: "Om Saravanabhavaya Namah", description: "God of war and wisdom.", bgGradient: "from-red-800 via-orange-900 to-black", imageUrl: "/kartikeya.jpg" },
      { name: "Skanda", mantra: "Om Skandaya Namaha", description: "Commander of gods.", bgGradient: "from-red-800 via-orange-900 to-black", imageUrl: "/skanda.jpg" },
      { name: "Subrahmanya", mantra: "Om Subrahmanyaya Namaha", description: "Supreme cosmic being.", bgGradient: "from-orange-700 via-red-900 to-black", imageUrl: "/subrahmanya.jpg" },
      { name: "Shanmukha", mantra: "Om Shanmukhaya Namaha", description: "The six-faced deity.", bgGradient: "from-red-900 via-orange-950 to-black", imageUrl: "/shanmukha.jpg" },
      { name: "Saravanabhava", mantra: "Om Saravanabhavaya Namah", description: "Born in the reed forest.", bgGradient: "from-yellow-800 via-amber-900 to-black", imageUrl: "/saravanabhava.jpg" },
      { name: "Devasenapati", mantra: "Om Devasenapataye Namaha", description: "Commander of celestial armies.", bgGradient: "from-red-700 via-rose-900 to-black", imageUrl: "/devasenapati.jpg" }
    ],
    "Lord Hanuman Forms": [
      { name: "Lord Hanuman", mantra: "Om Ham Hanumate Namaha", description: "Symbol of devotion.", bgGradient: "from-orange-900 via-red-950 to-black", imageUrl: "/hanuman.jpg" },
      { name: "Anjaneya", mantra: "Om Anjaneyaya Namaha", description: "Son of Anjana.", bgGradient: "from-amber-800 via-orange-900 to-black", imageUrl: "/anjaneya.jpg" },
      { name: "Bajrangbali", mantra: "Om Bajrangbalaye Namaha", description: "The strong-bodied lord.", bgGradient: "from-red-800 via-orange-950 to-black", imageUrl: "/bajrangbali.jpg" },
      { name: "Maruti", mantra: "Om Marutaye Namaha", description: "Son of the Wind God.", bgGradient: "from-yellow-700 via-orange-800 to-black", imageUrl: "/maruti.jpg" },
      { name: "Kesari Nandan", mantra: "Om Kesari Nandanaya Namaha", description: "Son of Kesari.", bgGradient: "from-orange-700 via-amber-900 to-black", imageUrl: "/kesarinandan.jpg" },
      { name: "Pavanputra", mantra: "Om Pavanputraya Namaha", description: "Son of the Wind.", bgGradient: "from-amber-600 via-yellow-800 to-black", imageUrl: "/pavanputra.jpg" },
      { name: "Sankat Mochan", mantra: "Om Sankat Mochanaya Namaha", description: "Dispeller of sorrows.", bgGradient: "from-orange-800 via-red-900 to-black", imageUrl: "/sankatmochan.jpg" }
    ],
    "Lord Surya Forms": [
      { name: "Lord Surya", mantra: "Om Suryaya Namaha", description: "The Sun God.", bgGradient: "from-yellow-700 via-orange-800 to-black", imageUrl: "/surya.jpg" },
      { name: "Aditya", mantra: "Om Adityaya Namaha", description: "The son of Aditi.", bgGradient: "from-yellow-700 via-orange-800 to-black", imageUrl: "/aditya.jpg" },
      { name: "Bhaskara", mantra: "Om Bhaskaraya Namaha", description: "The creator of light.", bgGradient: "from-orange-600 via-amber-800 to-black", imageUrl: "/bhaskara.jpg" },
      { name: "Savitr", mantra: "Om Savitre Namaha", description: "The sun before sunrise.", bgGradient: "from-amber-600 via-yellow-800 to-black", imageUrl: "/savitr.jpg" },
      { name: "Martanda", mantra: "Om Martandaya Namaha", description: "Cosmic life-giving sun.", bgGradient: "from-red-600 via-orange-900 to-black", imageUrl: "/martanda.jpg" },
      { name: "Vivasvan", mantra: "Om Vivasvanaya Namaha", description: "The radiant sun.", bgGradient: "from-yellow-800 via-amber-950 to-black", imageUrl: "/vivasvan.jpg" }
    ],
    "Goddess Lakshmi (Ashtalakshmi)": [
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
    "Goddess Saraswati Forms": [
      { name: "Goddess Saraswati", mantra: "Om Aim Saraswatyai Namah", description: "Goddess of knowledge.", bgGradient: "from-teal-900 via-cyan-950 to-black", imageUrl: "/saraswati.jpg" },
      { name: "Vani", mantra: "Om Vaniyai Namaha", description: "Goddess of speech.", bgGradient: "from-cyan-800 via-blue-900 to-black", imageUrl: "/vani.jpg" },
      { name: "Bharati", mantra: "Om Bharatiyai Namaha", description: "Goddess of literature.", bgGradient: "from-teal-700 via-cyan-900 to-black", imageUrl: "/bharati.jpg" },
      { name: "Sharada", mantra: "Om Sharadayai Namaha", description: "Goddess of the autumn season.", bgGradient: "from-blue-700 via-indigo-900 to-black", imageUrl: "/sharada.jpg" },
      { name: "Veenapani", mantra: "Om Veenapaniyai Namaha", description: "The goddess holding the Veena.", bgGradient: "from-sky-700 via-blue-900 to-black", imageUrl: "/veenapani.jpg" }
    ],
    "Lord Brahma Forms": [
      { name: "Lord Brahma", mantra: "Om Vedatmane Vidmahe", description: "Creator of the universe.", bgGradient: "from-red-900 via-orange-950 to-black", imageUrl: "/brahma.jpg" },
      { name: "Prajapati", mantra: "Om Prajapataye Namaha", description: "The lord of creatures.", bgGradient: "from-red-900 via-orange-950 to-black", imageUrl: "/prajapati.jpg" },
      { name: "Chaturmukha Brahma", mantra: "Om Vedatmane Vidmahe", description: "Four-faced creator.", bgGradient: "from-amber-800 via-orange-900 to-black", imageUrl: "/brahma.jpg" },
      { name: "Hiranyagarbha", mantra: "Om Hiranyagarbhaya Namaha", description: "The golden womb.", bgGradient: "from-yellow-800 via-amber-950 to-black", imageUrl: "/hiranyagarbha.jpg" }
    ],
    "Lord Rama Forms": [
      { name: "Lord Rama", mantra: "Om Shri Ramaya Namah", description: "Maryada Purushottama.", bgGradient: "from-blue-800 via-indigo-950 to-black", imageUrl: "/rama.jpg" },
      { name: "Maryada Purushottama", mantra: "Om Shri Ramaya Namah", description: "The perfect man of virtue.", bgGradient: "from-blue-800 via-indigo-950 to-black", imageUrl: "/rama.jpg" }
    ],
    "Lord Krishna Forms": [
      { name: "Lord Krishna", mantra: "Om Namo Bhagavate Vasudevaya", description: "Supreme Lord of compassion.", bgGradient: "from-indigo-900 via-purple-950 to-black", imageUrl: "/krishna.jpg" },
      { name: "Govinda", mantra: "Om Govindaya Namaha", description: "The finder of cows.", bgGradient: "from-indigo-800 via-purple-900 to-black", imageUrl: "/govinda.jpg" },
      { name: "Gopala", mantra: "Om Gopalaya Namaha", description: "The protector of cows.", bgGradient: "from-blue-700 via-indigo-900 to-black", imageUrl: "/gopala.jpg" },
      { name: "Madhava", mantra: "Om Madhavaya Namaha", description: "Husband of Goddess Fortune.", bgGradient: "from-purple-700 via-fuchsia-900 to-black", imageUrl: "/madhava.jpg" },
      { name: "Damodara", mantra: "Om Damodaraya Namaha", description: "The one tied with a rope.", bgGradient: "from-indigo-900 via-blue-950 to-black", imageUrl: "/damodara.jpg" },
      { name: "Jagannatha", mantra: "Om Jagannathaya Namah", description: "Lord of the Universe.", bgGradient: "from-red-800 via-orange-950 to-black", imageUrl: "/jagannath.jpg" }
    ],
    "Lord Narasimha Forms": [
      { name: "Ugra Narasimha", mantra: "Om Ugram Veeram Mahavishnum", description: "Fierce and angry form.", bgGradient: "from-red-900 via-black to-black", imageUrl: "/ugranarasimha.jpg" },
      { name: "Lakshmi Narasimha", mantra: "Om Lakshmi Narasimhaya Namaha", description: "Calm form with Goddess Lakshmi.", bgGradient: "from-orange-800 via-red-900 to-black", imageUrl: "/lakshminarasimha.jpg" },
      { name: "Yoga Narasimha", mantra: "Om Yoga Narasimhaya Namaha", description: "Form deep in yogic meditation.", bgGradient: "from-amber-800 via-yellow-900 to-black", imageUrl: "/yoganarasimha.jpg" },
      { name: "Jwala Narasimha", mantra: "Om Jwala Narasimhaya Namaha", description: "Form radiating divine fire.", bgGradient: "from-red-700 via-orange-900 to-black", imageUrl: "/jwalanarasimha.jpg" }
    ],
    "Lord Venkateswara Forms": [
      { name: "Lord Venkateswara", mantra: "Om Namo Venkateshaya", description: "Lord of Seven Hills.", bgGradient: "from-yellow-900 via-amber-950 to-black", imageUrl: "/venkateswara.jpg" },
      { name: "Venkatachalapati", mantra: "Om Namo Venkateshaya", description: "The Lord of Venkata Hill.", bgGradient: "from-yellow-900 via-amber-950 to-black", imageUrl: "/venkatachalapati.jpg" },
      { name: "Balaji", mantra: "Om Balaji Namaha", description: "The supreme child-like lord.", bgGradient: "from-amber-800 via-orange-900 to-black", imageUrl: "/balaji.jpg" },
      { name: "Srinivasa", mantra: "Om Shri Srinivasaya Namaha", description: "The abode of wealth.", bgGradient: "from-yellow-800 via-amber-900 to-black", imageUrl: "/srinivasa.jpg" }
    ],
    "Lord Jagannatha Forms": [
      { name: "Jagannatha", mantra: "Om Jagannathaya Namah", description: "Lord of the Universe.", bgGradient: "from-red-800 via-orange-950 to-black", imageUrl: "/jagannath.jpg" },
      { name: "Balabhadra", mantra: "Om Balabhadraya Namaha", description: "Elder brother of Jagannatha.", bgGradient: "from-stone-700 via-gray-900 to-black", imageUrl: "/balabhadra.jpg" },
      { name: "Subhadra", mantra: "Om Subhadrayai Namaha", description: "Younger sister of Jagannatha.", bgGradient: "from-yellow-700 via-amber-900 to-black", imageUrl: "/subhadra.jpg" }
    ]
  };

  const backupImg = "https://placehold.co/300x300/f59e0b/ffffff?text=Om";

  const [selectedDeity, setSelectedDeity] = useState(avatarCollections["Lord Vishnu & Dashavatara"][0]);
  const [isAartiActive, setIsAartiActive] = useState(false);
  const [bellRinging, setBellRinging] = useState(false);
  const [shankhBlowing, setShankhBlowing] = useState(false);
  const [showFlowers, setShowFlowers] = useState(false);
  
  const [isPoojaMode, setIsPoojaMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [poojaComplete, setPoojaComplete] = useState(false);

  const poojaSteps = [
    { id: 1, title: "Pavitrikaran", icon: "💧", action: "Sprinkle Holy Water", mantra: "Om Apavitrah Pavitro Va...", desc: "Mentally purify your mind, body, and surroundings." },
    { id: 2, title: "Aachaman", icon: "🚰", action: "Take 3 Sips of Jal", mantra: "Om Keshavaaya Namah, Om Madhavaaya Namah...", desc: "Purify your inner soul and awaken your spiritual energy." },
    { id: 3, title: "Sankalpa", icon: "🤲", action: "Take Sankalpa", mantra: "Om Vishnu Vishnu Vishnu... Mamasamasta Paapakshayaartham...", desc: "Set a clear intention for this prayer holding water and a flower." },
    { id: 4, title: "Ganesha Pranam", icon: "🐘", action: "Offer Flowers to Ganesha", mantra: "Vakratunda Mahakaya Surya Koti Samaprabha...", desc: "Invoke Lord Ganesha to remove all obstacles." },
    { id: 5, title: "Panchopachara", icon: "🌺", action: `Offer Pushpanjali to ${selectedDeity.name}`, mantra: "Om Lam Prithvyatmakam Gandham Samarpayami...", desc: `Offer Sandalwood, Flowers, Dhoop, Diya, and Naivedyam to ${selectedDeity.name}.` },
    { id: 6, title: "Kshama Prarthana", icon: "🙇‍♂️", action: "Seek Forgiveness", mantra: "Mantraheenam Kriyaheenam Bhaktiheenam Janardana...", desc: "Bow down and ask the divine for forgiveness for any mistakes." }
  ];

  const playAudio = (filePath) => {
    try { const audio = new Audio(filePath); audio.play().catch(() => {}); } catch (error) {}
  };

  const triggerBell = () => { setBellRinging(true); playAudio('/bell.mp3'); setTimeout(() => setBellRinging(false), 2000); };
  const triggerShankh = () => { setShankhBlowing(true); playAudio('/shankh.mp3'); setTimeout(() => setShankhBlowing(false), 3000); };
  const triggerFlowerRain = () => { setShowFlowers(true); setTimeout(() => setShowFlowers(false), 4000); };

  const handleDeityChange = (deity) => {
    setSelectedDeity(deity); setIsAartiActive(false); setIsPoojaMode(false); setCurrentStep(0); setPoojaComplete(false);
    setTimeout(() => { window.scrollBy({ top: 500, behavior: 'smooth' }); }, 100);
  };

  const startPooja = () => { setIsAartiActive(false); triggerShankh(); setTimeout(() => { setIsPoojaMode(true); }, 1500); };

  const handlePoojaAction = () => {
    setIsAnimating(true); playAudio('/bell.mp3');
    if (currentStep === 3 || currentStep === 4) triggerFlowerRain();
    setTimeout(() => {
      setIsAnimating(false);
      if (currentStep < poojaSteps.length - 1) { setCurrentStep(currentStep + 1); } 
      else { setPoojaComplete(true); triggerFlowerRain(); triggerShankh(); }
    }, 2000);
  };

  const exitPooja = () => { setIsPoojaMode(false); setCurrentStep(0); setPoojaComplete(false); };

  return (
    <div className={`min-h-screen bg-gradient-to-b ${selectedDeity.bgGradient} text-white py-12 px-4 transition-all duration-1000 relative overflow-hidden`}>
      <style>{`
        @keyframes fall { 0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(360deg); opacity: 0; } }
        .flower-petal { position: absolute; animation: fall 3s linear infinite; z-index: 50; font-size: 1.5rem; }
      `}</style>

      {showFlowers && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {[...Array(35)].map((_, i) => (
            <div key={i} className="flower-petal" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 2}s`, animationDuration: `${2 + Math.random() * 2}s` }}>
              {['🌸', '🌺', '🌼', '🌹', '🌿'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <div className="max-w-6xl mx-auto text-center relative z-10">
        
        {/* 👈 BACK BUTTON */}
        <div className="text-left mb-6">
          <Link to="/aarti" className="text-amber-400 hover:text-amber-300 font-medium flex items-center gap-2 transition-all">
            <span>⬅</span> Back to Main Sanctum
          </Link>
        </div>

        <span className="text-amber-400 font-bold tracking-widest uppercase text-sm bg-black/40 px-4 py-1.5 rounded-full border border-amber-400/30 shadow-lg shadow-amber-500/20">✨ Divine Multiverse ✨</span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-2 drop-shadow-lg">All Avatars & Forms</h1>
        <p className="text-gray-300 max-w-xl mx-auto mb-10 text-lg">Worship and seek blessings from every majestic form of all Supreme Deities.</p>

        {/* --- 🌟 CATEGORIZED SCROLLABLE LIST OF ALL DEITIES 🌟 --- */}
        {!isPoojaMode && (
          <div className="bg-black/40 border border-amber-500/20 rounded-3xl p-6 mb-12 shadow-2xl h-[55vh] overflow-y-auto" style={{ scrollbarWidth: 'thin', scrollbarColor: '#f59e0b transparent' }}>
            
            {Object.entries(avatarCollections).map(([categoryName, avatarsArray]) => (
              <div key={categoryName} className="mb-10 last:mb-2 text-left">
                <h3 className="text-amber-400 font-bold mb-4 text-sm md:text-base tracking-widest uppercase border-b border-amber-500/30 pb-2 inline-block shadow-sm">
                  {categoryName}
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 animate-fade-in-up">
                  {avatarsArray.map((deity, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => handleDeityChange(deity)} 
                      className={`p-2.5 rounded-xl border transition-all flex flex-col items-center justify-start gap-2 backdrop-blur-md ${selectedDeity.name === deity.name ? 'bg-amber-600/50 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.5)] scale-105' : 'bg-white/5 border-white/10 hover:bg-white/20 hover:scale-105'}`}
                    >
                      <img src={deity.imageUrl} alt={deity.name} className="w-14 h-14 object-cover rounded-full border border-amber-500 shadow-md" onError={(e) => { e.target.onerror = null; e.target.src = backupImg; }} />
                      <span className="font-medium text-[10px] md:text-xs leading-tight text-center text-gray-200">{deity.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}

          </div>
        )}

        {/* Sanctum Stage */}
        <div className={`relative bg-black/60 border ${isAartiActive || isPoojaMode ? 'border-amber-500/60 shadow-[0_0_60px_rgba(245,158,11,0.2)]' : 'border-amber-500/30 shadow-2xl'} rounded-3xl p-8 md:p-12 backdrop-blur-xl overflow-hidden flex flex-col items-center transition-all duration-700`}>
          <div className="absolute inset-0 bg-radial from-amber-500/10 via-transparent to-transparent pointer-events-none"></div>

          <div className="relative z-10 mb-6 mt-4">
            <div className={`absolute inset-0 rounded-full blur-3xl transition-all duration-1000 ${isAartiActive || isPoojaMode ? 'bg-amber-500 opacity-70 scale-150' : 'bg-amber-600/30 opacity-30 scale-100'}`}></div>
            <img src={selectedDeity.imageUrl} alt={selectedDeity.name} className={`relative z-10 w-36 h-36 md:w-48 md:h-48 object-cover rounded-full border-4 border-amber-400 transition-transform duration-1000 ${isAartiActive || isPoojaMode ? 'scale-110 shadow-[0_0_80px_rgba(245,158,11,0.8)]' : 'scale-100 shadow-[0_0_30px_rgba(245,158,11,0.4)]'}`} onError={(e) => { e.target.onerror = null; e.target.src = backupImg; }} />
            {isAartiActive && (
              <div className="absolute top-1/2 left-1/2 w-[160%] h-[160%] -translate-x-1/2 -translate-y-1/2 border-4 border-dashed border-amber-500/60 rounded-full animate-[spin_3s_linear_infinite] pointer-events-none">
                <div className="absolute -top-4 left-1/2 text-4xl drop-shadow-[0_0_20px_rgba(245,158,11,1)]">🪔</div><div className="absolute -bottom-4 left-1/2 text-4xl drop-shadow-[0_0_20px_rgba(245,158,11,1)]">🌺</div>
              </div>
            )}
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-amber-300 mb-2">{selectedDeity.name}</h2>
          
          {!isPoojaMode && (
            <div className="animate-fade-in-up w-full flex flex-col items-center">
              <p className="text-gray-300 italic max-w-md mb-6">{selectedDeity.description}</p>
              <div className="bg-amber-500/10 border border-amber-400/30 px-6 py-3 rounded-xl mb-8 shadow-inner"><p className="text-amber-200 font-mono tracking-wider text-lg lg:text-xl">"{selectedDeity.mantra}"</p></div>
              <div className="flex flex-wrap justify-center gap-3 relative z-10 w-full max-w-2xl">
                <button onClick={triggerShankh} className={`px-4 py-3 rounded-xl font-bold border transition-all flex items-center gap-2 flex-1 justify-center ${shankhBlowing ? 'bg-amber-100 text-black scale-105 shadow-[0_0_25px_rgba(255,255,255,0.8)]' : 'bg-gray-800/80 border-gray-700 text-white hover:bg-gray-700'}`}><span className={shankhBlowing ? 'animate-bounce' : ''}>🐚</span> {shankhBlowing ? "Shankh Naad" : "Blow Shankh"}</button>
                <button onClick={triggerBell} className={`px-4 py-3 rounded-xl font-bold border transition-all flex items-center gap-2 flex-1 justify-center ${bellRinging ? 'bg-amber-500 text-black scale-105 shadow-[0_0_25px_rgba(245,158,11,0.8)]' : 'bg-gray-800/80 border-gray-700 text-white hover:bg-gray-700'}`}><span className={bellRinging ? 'animate-wiggle' : ''}>🔔</span> {bellRinging ? "Ringing..." : "Ring Bell"}</button>
                <button onClick={() => setIsAartiActive(!isAartiActive)} className={`px-4 py-3 rounded-xl font-bold shadow-lg transition-all flex items-center gap-2 flex-1 justify-center ${isAartiActive ? 'bg-red-600 hover:bg-red-700 text-white animate-pulse' : 'bg-amber-600 hover:bg-amber-700 text-white'}`}><span>🪔</span> {isAartiActive ? "Stop Aarti" : "Start Aarti"}</button>
                <button onClick={startPooja} className="w-full mt-3 px-8 py-4 rounded-xl font-extrabold shadow-2xl transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-black hover:scale-105 hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] background-animate"><span className="text-2xl">🌺</span> Perform Pooja for Avatar</button>
              </div>
            </div>
          )}

          {isPoojaMode && !poojaComplete && (
            <div className="animate-fade-in-up w-full max-w-2xl mt-4 bg-black/50 p-8 rounded-2xl border border-amber-500/40 shadow-2xl backdrop-blur-xl">
              <div className="w-full bg-gray-800 rounded-full h-2.5 mb-6 shadow-inner"><div className="bg-gradient-to-r from-amber-600 to-amber-400 h-2.5 rounded-full transition-all duration-700 relative" style={{ width: `${((currentStep + 1) / poojaSteps.length) * 100}%` }}></div></div>
              <div className="text-amber-400 font-semibold mb-2 tracking-widest text-xs uppercase">Step {currentStep + 1} of {poojaSteps.length}</div>
              <div className={`text-6xl mb-6 ${isAnimating ? 'animate-bounce' : 'animate-pulse'}`}>{poojaSteps[currentStep].icon}</div>
              <h2 className="text-3xl font-bold text-white mb-3">{poojaSteps[currentStep].title}</h2>
              <div className="bg-amber-500/10 border border-amber-500/40 rounded-xl p-4 mb-8 shadow-inner"><p className="text-amber-200 font-mono text-lg md:text-xl italic">"{poojaSteps[currentStep].mantra}"</p></div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button onClick={exitPooja} className="px-6 py-3 rounded-full font-bold border border-gray-500 text-gray-300 hover:bg-gray-800 transition-all w-full sm:w-auto">Leave Sanctum</button>
                <button onClick={handlePoojaAction} disabled={isAnimating} className={`px-8 py-3 rounded-full font-extrabold text-black transition-all flex items-center justify-center gap-2 w-full sm:w-auto min-w-[220px] ${isAnimating ? 'bg-amber-800 text-amber-200 scale-95 cursor-wait' : 'bg-gradient-to-r from-amber-500 to-yellow-400 hover:scale-105'}`}>
                  {isAnimating ? <><span className="animate-spin text-xl">⏳</span> Performing...</> : <><span className="text-xl">✨</span> {poojaSteps[currentStep].action}</>}
                </button>
              </div>
            </div>
          )}

          {isPoojaMode && poojaComplete && (
            <div className="animate-fade-in-up w-full max-w-2xl mt-4 bg-green-900/40 p-10 rounded-2xl border border-green-500/50 text-center shadow-[0_0_50px_rgba(34,197,94,0.3)] backdrop-blur-md">
              <div className="text-7xl mb-4 animate-bounce">🙏</div>
              <h2 className="text-4xl font-extrabold text-green-400 mb-4 drop-shadow-md">Pooja Sampann</h2>
              <p className="text-gray-100 text-lg mb-8 leading-relaxed">Your virtual pooja to <strong>{selectedDeity.name}</strong> has been successfully completed.</p>
              <button onClick={exitPooja} className="bg-transparent border-2 border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-black font-bold py-3 px-10 rounded-full transition-all text-lg shadow-[0_0_15px_rgba(245,158,11,0.4)]">Return</button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}