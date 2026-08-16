const mongoose = require('mongoose');
const Temple = require('./models/Temple');
require('dotenv').config();

const sampleTemples = [
  // 🔱 SHIVA TEMPLES & JYOTIRLINGAS
  { 
    name: 'Somnath Temple', state: 'Gujarat', city: 'Prabhas Patan', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, Famous Coastal Temples, West Indian Temples, Top 100 Famous Temples', 
    history: 'First among the twelve Jyotirlinga shrines, located on the shores of the Arabian Sea.', 
    imageUrl: '/somnath.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 09:30 PM' }], 
    guidelines: ['Strict dress code.'], facilities: ['Cloak Room'], location: { type: 'Point', coordinates: [70.4012, 20.8880] } 
  },
  { 
    name: 'Kedarnath Temple', state: 'Uttarakhand', city: 'Kedarnath', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, Panch Kedar, North Indian Temples, Top 100 Famous Temples', 
    history: 'A highly revered temple in the Garhwal Himalayas, associated with the hump of Lord Shiva.', 
    imageUrl: '/kedarnath.jpg', timings: [{ event: 'Darshan', time: '04:00 AM - 09:00 PM' }], 
    guidelines: ['Trekking required.'], facilities: ['Medical Camps'], location: { type: 'Point', coordinates: [79.0669, 30.7352] } 
  },
  { 
    name: 'Kashi Vishwanath', state: 'Uttar Pradesh', city: 'Varanasi', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, North Indian Temples, Top 100 Famous Temples', 
    history: 'Situated on the western bank of the river Ganga in Varanasi.', 
    imageUrl: '/kashi.jpg', timings: [{ event: 'Darshan', time: '04:00 AM - 11:00 PM' }], 
    guidelines: ['Phones in lockers.'], facilities: ['VIP Queue'], location: { type: 'Point', coordinates: [83.0107, 25.3109] } 
  },
  { 
    name: 'Mahakaleshwar Temple', state: 'Madhya Pradesh', city: 'Ujjain', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, Central Indian Temples, Top 100 Famous Temples', 
    history: 'Famous for the unique Bhasma Aarti held every morning.', 
    imageUrl: '/mahakaleshwar.jpg', timings: [{ event: 'Bhasma Aarti', time: '04:00 AM' }], 
    guidelines: ['Pre-booking for Aarti required.'], facilities: ['Locker'], location: { type: 'Point', coordinates: [75.7682, 23.1827] } 
  },
  { 
    name: 'Omkareshwar Temple', state: 'Madhya Pradesh', city: 'Khandwa', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, Central Indian Temples, Top 100 Famous Temples', 
    history: 'Located on Mandhata island in the Narmada River.', 
    imageUrl: '/omkareshwar.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 09:30 PM' }], 
    guidelines: ['Boating available.'], facilities: ['Rest Houses'], location: { type: 'Point', coordinates: [76.1559, 22.2447] } 
  },
  { 
    name: 'Mallikarjuna Temple', state: 'Andhra Pradesh', city: 'Srisailam', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, South Indian Temples, Top 100 Famous Temples', 
    history: 'Situated on Srisailam mountain by the Krishna River.', 
    imageUrl: '/mallikarjuna.jpg', timings: [{ event: 'Darshan', time: '04:30 AM - 10:00 PM' }], 
    guidelines: ['Traditional wear compulsory.'], facilities: ['Free Meals'], location: { type: 'Point', coordinates: [78.8687, 16.0735] } 
  },
  { 
    name: 'Bhimashankar Temple', state: 'Maharashtra', city: 'Pune', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, West Indian Temples, Top 100 Famous Temples', 
    history: 'Source of the river Bhima in Sahyadri hills.', 
    imageUrl: '/bhimashankar.jpg', timings: [{ event: 'Darshan', time: '04:30 AM - 09:30 PM' }], 
    guidelines: ['Crowded on Mondays.'], facilities: ['Prasad Counter'], location: { type: 'Point', coordinates: [73.5358, 19.0720] } 
  },
  { 
    name: 'Trimbakeshwar Temple', state: 'Maharashtra', city: 'Nashik', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, West Indian Temples, Top 100 Famous Temples', 
    history: 'Source of the Godavari River with three faces embodying Brahma, Vishnu, and Mahesh.', 
    imageUrl: '/trimbakeshwar.jpg', timings: [{ event: 'Darshan', time: '05:30 AM - 09:00 PM' }], 
    guidelines: ['Traditional dress.'], facilities: ['Cloak Room'], location: { type: 'Point', coordinates: [73.5312, 19.9324] } 
  },
  { 
    name: 'Vaidyanath Temple', state: 'Jharkhand', city: 'Deoghar', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, 51 Shakti Peethas, East Indian Temples, Top 100 Famous Temples', 
    history: 'Famous Baidyanath Dham pilgrimage site.', 
    imageUrl: '/vaidyanath.jpg', timings: [{ event: 'Darshan', time: '04:00 AM - 09:00 PM' }], 
    guidelines: ['Heavy rush during Shravan.'], facilities: ['Rest Houses'], location: { type: 'Point', coordinates: [86.6997, 24.4925] } 
  },
  { 
    name: 'Nageshwar Temple', state: 'Gujarat', city: 'Dwarka', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, West Indian Temples, Top 100 Famous Temples', 
    history: 'Features a massive seated Lord Shiva statue.', 
    imageUrl: '/nageshwar.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 09:30 PM' }], 
    guidelines: ['Photography allowed outside.'], facilities: ['Parking'], location: { type: 'Point', coordinates: [69.0118, 22.3340] } 
  },
  { 
    name: 'Ramanathaswamy Temple', state: 'Tamil Nadu', city: 'Rameswaram', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, Famous Coastal Temples, South Indian Temples, Top 100 Famous Temples', 
    history: 'Features the longest hall corridor among all Hindu temples.', 
    imageUrl: '/rameshwaram.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 09:00 PM' }], 
    guidelines: ['Holy bath in 22 wells.'], facilities: ['Guided Tours'], location: { type: 'Point', coordinates: [79.3174, 9.2881] } 
  },
  { 
    name: 'Grishneshwar Temple', state: 'Maharashtra', city: 'Ellora', deity: 'Lord Shiva', 
    category: '12 Jyotirlingas, West Indian Temples, Top 100 Famous Temples', 
    history: 'Located near the Ellora Caves.', 
    imageUrl: '/grishneshwar.jpg', timings: [{ event: 'Darshan', time: '05:30 AM - 09:30 PM' }], 
    guidelines: ['Men must remove shirts.'], facilities: ['Shoe Stand'], location: { type: 'Point', coordinates: [75.1706, 20.0263] } 
  },
  { 
    name: 'Tungnath Temple', state: 'Uttarakhand', city: 'Rudraprayag', deity: 'Lord Shiva', 
    category: 'Panch Kedar, North Indian Temples, Top 100 Famous Temples', 
    history: 'World’s highest Shiva temple located in Garhwal Himalayas.', 
    imageUrl: '/panchkedar.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 07:00 PM' }], 
    guidelines: ['Trek from Chopta.'], facilities: ['Pony/Palanquin'], location: { type: 'Point', coordinates: [79.2166, 30.4881] } 
  },
  { 
    name: 'Arunachalesvara Temple', state: 'Tamil Nadu', city: 'Thiruvannamalai', deity: 'Lord Shiva (Fire)', 
    category: 'Panch Bhoota Sthalas, South Indian Temples, Top 100 Famous Temples', 
    history: 'Represents the Fire element.', 
    imageUrl: '/arunachalesvara.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 09:30 PM' }], 
    guidelines: ['Girivalam path crowded on full moon.'], facilities: ['Free Meals'], location: { type: 'Point', coordinates: [79.0677, 11.2300] } 
  },
  { 
    name: 'Thillai Nataraja Temple', state: 'Tamil Nadu', city: 'Chidambaram', deity: 'Lord Shiva (Sky)', 
    category: 'Panch Bhoota Sthalas, South Indian Temples, Top 100 Famous Temples', 
    history: 'Represents Sky element with Shiva in Nataraja form.', 
    imageUrl: '/nataraja.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 10:00 PM' }], 
    guidelines: ['No photography in sanctum.'], facilities: ['Guided Tours'], location: { type: 'Point', coordinates: [79.6935, 11.3995] } 
  },

  // 🕉️ VISHNU / KRISHNA / RAMA TEMPLES
  { 
    name: 'Badrinath Dham', state: 'Uttarakhand', city: 'Badrinath', deity: 'Lord Vishnu', 
    category: 'Char Dham, North Indian Temples, Top 100 Famous Temples', 
    history: 'Sacred site along Alaknanda River.', 
    imageUrl: '/badrinath.jpg', timings: [{ event: 'Darshan', time: '04:30 AM - 09:00 PM' }], 
    guidelines: ['Carry warm clothes.'], facilities: ['Medical Aid'], location: { type: 'Point', coordinates: [79.4938, 30.7433] } 
  },
  { 
    name: 'Tirumala Venkateswara Temple', state: 'Andhra Pradesh', city: 'Tirupati', deity: 'Lord Venkateswara', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'World-famous hilltop temple of Lord Balaji.', 
    imageUrl: '/tirumalavenkateswara.jpg', timings: [{ event: 'Sarva Darshan', time: '06:00 AM - 11:30 PM' }], 
    guidelines: ['Strict traditional dress code.'], facilities: ['Free Meals', 'Tonsuring Halls'], location: { type: 'Point', coordinates: [79.3475, 13.6833] } 
  },
  { 
    name: 'Jagannath Dham', state: 'Odisha', city: 'Puri', deity: 'Lord Jagannath', 
    category: 'Char Dham, Famous Coastal Temples, East Indian Temples, Top 100 Famous Temples', 
    history: 'Famous for the grand annual Ratha Yatra.', 
    imageUrl: '/jagannath.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 11:00 PM' }], 
    guidelines: ['Non-Hindus not allowed inside.'], facilities: ['Mahaprasad Counter'], location: { type: 'Point', coordinates: [85.8179, 19.8049] } 
  },
  { 
    name: 'Dwarkadhish Temple', state: 'Gujarat', city: 'Dwarka', deity: 'Lord Krishna', 
    category: 'Char Dham, Famous Coastal Temples, West Indian Temples, Top 100 Famous Temples', 
    history: 'Jagat Mandir situated at the confluence of Gomti river and Arabian sea.', 
    imageUrl: '/dwarka.jpg', timings: [{ event: 'Darshan', time: '06:30 AM - 09:30 PM' }], 
    guidelines: ['No electronic items allowed.'], facilities: ['Cloak Room'], location: { type: 'Point', coordinates: [68.9674, 22.2376] } 
  },
  { 
    name: 'Sri Ranganathaswamy Temple', state: 'Tamil Nadu', city: 'Srirangam', deity: 'Lord Ranganatha', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'One of the largest functioning Hindu temple complexes in the world.', 
    imageUrl: '/ranganathaswamy.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 09:00 PM' }], 
    guidelines: ['Traditional attire compulsory.'], facilities: ['Battery Cars'], location: { type: 'Point', coordinates: [78.6965, 10.8624] } 
  },
  { 
    name: 'Bankey Bihari Temple', state: 'Uttar Pradesh', city: 'Vrindavan', deity: 'Lord Krishna', 
    category: 'North Indian Temples, Top 100 Famous Temples', 
    history: 'Revered shrine in Vrindavan established by Swami Haridas.', 
    imageUrl: '/bankebihari.jpg', timings: [{ event: 'Darshan', time: '07:45 AM - 12:00 PM, 05:30 PM - 09:30 PM' }], 
    guidelines: ['Darshan given through intermittent curtains.'], facilities: ['Shoe Stand'], location: { type: 'Point', coordinates: [77.7006, 27.5815] } 
  },
  { 
    name: 'Krishna Janmabhoomi Temple', state: 'Uttar Pradesh', city: 'Mathura', deity: 'Lord Krishna', 
    category: 'North Indian Temples, Top 100 Famous Temples', 
    history: 'Birthplace complex of Lord Krishna.', 
    imageUrl: '/krishnajanmabhoomi.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 09:30 PM' }], 
    guidelines: ['High security; deposit items in lockers.'], facilities: ['Security Lockers'], location: { type: 'Point', coordinates: [77.6698, 27.5050] } 
  },
  { 
    name: 'Shree Ram Janmabhoomi Mandir', state: 'Uttar Pradesh', city: 'Ayodhya', deity: 'Lord Ram', 
    category: 'North Indian Temples, Top 100 Famous Temples', 
    history: 'Birthplace temple of Lord Ram built in traditional Nagara style.', 
    imageUrl: '/shreeramjanmabhoomi.jpg', timings: [{ event: 'Darshan', time: '07:00 AM - 07:00 PM' }], 
    guidelines: ['Strict security checks.'], facilities: ['Locker Facility', 'Wheelchairs'], location: { type: 'Point', coordinates: [82.1998, 26.7956] } 
  },
  { 
    name: 'Guruvayur Temple', state: 'Kerala', city: 'Guruvayur', deity: 'Lord Krishna', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'Known as Dwarka of the South.', 
    imageUrl: '/guruvayur.jpg', timings: [{ event: 'Darshan', time: '03:00 AM - 09:15 PM' }], 
    guidelines: ['Strict dress code.'], facilities: ['Annadanam'], location: { type: 'Point', coordinates: [76.0395, 10.5946] } 
  },
  { 
    name: 'Udupi Sri Krishna Temple', state: 'Karnataka', city: 'Udupi', deity: 'Lord Krishna', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'Famous for Kanakana Kindi window darshan.', 
    imageUrl: '/udupi.jpg', timings: [{ event: 'Darshan', time: '04:00 AM - 09:00 PM' }], 
    guidelines: ['Men must remove shirts.'], facilities: ['Free Meals'], location: { type: 'Point', coordinates: [74.7523, 13.3415] } 
  },
  { 
    name: 'Sree Padmanabhaswamy Temple', state: 'Kerala', city: 'Thiruvananthapuram', deity: 'Lord Vishnu', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'Famous Vishnu shrine in Anantha Shayana posture.', 
    imageUrl: '/padmanabhaswamy.jpg', timings: [{ event: 'Darshan', time: '03:30 AM - 07:20 PM' }], 
    guidelines: ['Strict traditional dress code.'], facilities: ['Cloak Room'], location: { type: 'Point', coordinates: [76.9436, 8.4830] } 
  },
  { 
    name: 'Vitthal-Rukmini Temple', state: 'Maharashtra', city: 'Pandharpur', deity: 'Lord Vitthal', 
    category: 'West Indian Temples, Top 100 Famous Temples', 
    history: 'Main center of Warkari sect devotion.', 
    imageUrl: '/vitthal.jpg', timings: [{ event: 'Darshan', time: '04:00 AM - 11:00 PM' }], 
    guidelines: ['Pad-sparsha darshan available.'], facilities: ['Annachhatra'], location: { type: 'Point', coordinates: [17.6775, 75.3283] } 
  },
  { 
    name: 'Simhachalam Temple', state: 'Andhra Pradesh', city: 'Visakhapatnam', deity: 'Lord Varaha Narasimha', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: '11th-century temple for Varaha Narasimha avatar.', 
    imageUrl: '/simhachalam.jpg', timings: [{ event: 'Darshan', time: '07:00 AM - 09:00 PM' }], 
    guidelines: ['Dress modestly.'], facilities: ['Cloak Room'], location: { type: 'Point', coordinates: [83.2505, 17.7663] } 
  },
  { 
    name: 'Yadadri Lakshmi Narasimha Temple', state: 'Telangana', city: 'Yadadri', deity: 'Lord Lakshmi Narasimha', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'Renovated black granite hilltop shrine.', 
    imageUrl: '/yadadri.jpg', timings: [{ event: 'Darshan', time: '04:00 AM - 09:30 PM' }], 
    guidelines: ['Traditional attire.'], facilities: ['Annadanam'], location: { type: 'Point', coordinates: [78.9740, 17.5855] } 

  },

  // 🌺 DEVI TEMPLES
  { 
    name: 'Kamakhya', state: 'Assam', city: 'Guwahati', deity: 'Goddess Kamakhya', 
    category: '51 Shakti Peethas, Shakti Temples, East Indian Temples, Top 100 Famous Temples', 
    history: 'Ancient tantric Shakti Peetha on Nilachal Hill.', 
    imageUrl: '/kamakhya.jpg', timings: [{ event: 'Darshan', time: '08:00 AM - 05:30 PM' }], 
    guidelines: ['Heavy rush during Ambubachi.'], facilities: ['Prasad Counter'], location: { type: 'Point', coordinates: [91.7037, 26.1670] } 
  },
  { 
    name: 'Vaishno Devi Temple', state: 'Jammu-Kashmir', city: 'Katra', deity: 'Mata Vaishno Devi', 
    category: 'Shakti Temples, North Indian Temples, Top 100 Famous Temples', 
    history: 'Holy cave shrine in Trikuta Mountains.', 
    imageUrl: '/shaktitemples.jpg', timings: [{ event: 'Darshan', time: 'Open 24 Hours' }], 
    guidelines: ['12 km trek from Katra.'], facilities: ['Helicopter', 'Battery Cars'], location: { type: 'Point', coordinates: [74.9490, 33.0308] } 
  },
  { 
    name: 'Kalighat', state: 'West Bengal', city: 'Kolkata', deity: 'Goddess Kali', 
    category: '51 Shakti Peethas, Shakti Temples, East Indian Temples, Top 100 Famous Temples', 
    history: 'Revered Kali shrine on the banks of Hooghly.', 
    imageUrl: '/kalighat.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 10:30 PM' }], 
    guidelines: ['Beware of local touts.'], facilities: ['Shoe Stand'], location: { type: 'Point', coordinates: [88.3414, 22.5204] } 
  },
  { 
    name: 'Jwalamukhi', state: 'Himachal Pradesh', city: 'Kangra', deity: 'Goddess Jwalamukhi', 
    category: '51 Shakti Peethas, Shakti Temples, North Indian Temples, Top 100 Famous Temples', 
    history: 'Worshipped through natural eternal blue flames.', 
    imageUrl: '/jwalamukhi.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 10:00 PM' }], 
    guidelines: ['No idol in sanctum.'], facilities: ['Dharamshala'], location: { type: 'Point', coordinates: [76.3218, 31.8763] } 
  },
  { 
    name: 'Chintpurni Temple', state: 'Himachal Pradesh', city: 'Una', deity: 'Goddess Chhinnamastika', 
    category: '51 Shakti Peethas, Shakti Temples, North Indian Temples, Top 100 Famous Temples', 
    history: 'Revered Shakti Peeth in Una.', 
    imageUrl: '/chintpurni.jpg', timings: [{ event: 'Darshan', time: '04:00 AM - 10:00 PM' }], 
    guidelines: ['Heavy rush on Navratri.'], facilities: ['Lockers'], location: { type: 'Point', coordinates: [76.1311, 31.8062] } 
  },
  { 
    name: 'Naina Devi Temple', state: 'Himachal Pradesh', city: 'Bilaspur', deity: 'Goddess Naina Devi', 
    category: '51 Shakti Peethas, Shakti Temples, North Indian Temples, Top 100 Famous Temples', 
    history: 'Hilltop shrine where Sati’s eyes fell.', 
    imageUrl: '/nainadevi.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 09:00 PM' }], 
    guidelines: ['Ropeway available.'], facilities: ['Ropeway'], location: { type: 'Point', coordinates: [76.5369, 31.3061] } 
  },
  { 
    name: 'Tripura Sundari', state: 'Tripura', city: 'Udaipur', deity: 'Goddess Tripura Sundari', 
    category: '51 Shakti Peethas, Shakti Temples, East Indian Temples, Top 100 Famous Temples', 
    history: 'Matabari shrine in Udaipur, Tripura.', 
    imageUrl: '/tripurasundari.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 08:00 PM' }], 
    guidelines: ['Modest attire.'], facilities: ['Parking'], location: { type: 'Point', coordinates: [91.4920, 23.5042] } 
  },
  { 
    name: 'Meenakshi Amman Temple', state: 'Tamil Nadu', city: 'Madurai', deity: 'Goddess Meenakshi', 
    category: 'South Indian Temples, Shakti Temples, Top 100 Famous Temples', 
    history: 'Architectural masterpiece on Vaigai river banks.', 
    imageUrl: '/meenakshi.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 10:00 PM' }], 
    guidelines: ['Modest dress code.'], facilities: ['Cloak Room'], location: { type: 'Point', coordinates: [78.1198, 9.9195] } 
  },
  { 
    name: 'Ambaji Temple', state: 'Gujarat', city: 'Banaskantha', deity: 'Amba Mata', 
    category: 'Shakti Temples, West Indian Temples, Top 100 Famous Temples', 
    history: 'Shree Yantra is worshipped instead of idol.', 
    imageUrl: '/ambaji.jpg', timings: [{ event: 'Darshan', time: '07:00 AM - 04:30 PM' }], 
    guidelines: ['Gabbar hill ropeway available.'], facilities: ['Free Meals'], location: { type: 'Point', coordinates: [72.8524, 24.3303] } 
  },
  { 
    name: 'Mahalakshmi (Karveer)', state: 'Maharashtra', city: 'Kolhapur', deity: 'Goddess Mahalakshmi', 
    category: '51 Shakti Peethas, Shakti Temples, West Indian Temples, Top 100 Famous Temples', 
    history: 'Highly revered Lakshmi temple in Kolhapur.', 
    imageUrl: '/mahalakshmi.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 10:30 PM' }], 
    guidelines: ['Dress modestly.'], facilities: ['Annachhatra'], location: { type: 'Point', coordinates: [74.2274, 16.6946] } 
  },
  { 
    name: 'Chamundeshwari Temple', state: 'Karnataka', city: 'Mysore', deity: 'Goddess Chamundeshwari', 
    category: 'Shakti Temples, South Indian Temples, Top 100 Famous Temples', 
    history: 'Situated on Chamundi Hills overlooking Mysore.', 
    imageUrl: '/chamundeshwari.jpg', timings: [{ event: 'Darshan', time: '07:30 AM - 06:00 PM' }], 
    guidelines: ['Accessible by road or 1000 steps.'], facilities: ['Parking'], location: { type: 'Point', coordinates: [76.6732, 12.2738] } 
  },
  { 
    name: 'Kanak Durga Temple', state: 'Andhra Pradesh', city: 'Vijayawada', deity: 'Goddess Kanaka Durga', 
    category: 'Shakti Temples, South Indian Temples, Top 100 Famous Temples', 
    history: 'Hilltop shrine on Indrakeeladri hill.', 
    imageUrl: '/kanakdurga.jpg', timings: [{ event: 'Darshan', time: '04:00 AM - 10:00 PM' }], 
    guidelines: ['Heavy rush during Dussehra.'], facilities: ['Annadanam'], location: { type: 'Point', coordinates: [80.6053, 16.5134] } 
  },
  { 
    name: 'Danteshwari Temple', state: 'Chhattisgarh', city: 'Dantewada', deity: 'Goddess Danteshwari', 
    category: 'Central Indian Temples, Shakti Temples, Top 100 Famous Temples', 
    history: '14th-century temple built by Chalukyas.', 
    imageUrl: '/danteshwari.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 07:00 PM' }], 
    guidelines: ['Dhoti compulsory for inner sanctum.'], facilities: ['Cloak Room'], location: { type: 'Point', coordinates: [81.3533, 18.8967] } 
  },
  { 
    name: 'Rajrappa Chhinnamasta Temple', state: 'Jharkhand', city: 'Ramgarh', deity: 'Goddess Chhinnamasta', 
    category: 'East Indian Temples, Shakti Temples, Top 100 Famous Temples', 
    history: 'Tantrik style temple at river confluence.', 
    imageUrl: '/rajrappa.jpg', timings: [{ event: 'Darshan', time: '05:30 AM - 08:00 PM' }], 
    guidelines: ['Boating available.'], facilities: ['Parking'], location: { type: 'Point', coordinates: [85.6264, 23.6335] } 
  },
  { 
    name: 'Karni Mata Temple', state: 'Rajasthan', city: 'Deshnoke', deity: 'Goddess Karni Mata', 
    category: 'West Indian Temples, Shakti Temples, Top 100 Famous Temples', 
    history: 'Famous Rat Temple housing over 20,000 black rats.', 
    imageUrl: '/karni_mata.jpg', timings: [{ event: 'Darshan', time: '04:00 AM - 10:00 PM' }], 
    guidelines: ['Spotting white rat is lucky.'], facilities: ['Parking'], location: { type: 'Point', coordinates: [27.7950, 73.3444] } 
  },

  // ☀️ OTHER FAMOUS & HERITAGE TEMPLES
  { 
    name: 'Konark Sun Temple', state: 'Odisha', city: 'Konark', deity: 'Surya (Sun God)', 
    category: 'Famous Coastal Temples, East Indian Temples, Top 100 Famous Temples', 
    history: '13th-century chariot-shaped UNESCO World Heritage site.', 
    imageUrl: '/konark.jpg', timings: [{ event: 'Visiting Hours', time: '06:00 AM - 08:00 PM' }], 
    guidelines: ['Entry fee applies.'], facilities: ['Museum', 'Light Show'], location: { type: 'Point', coordinates: [86.0945, 19.8876] } 
  },
  { 
    name: 'Modhera Sun Temple', state: 'Gujarat', city: 'Modhera', deity: 'Surya (Sun God)', 
    category: 'West Indian Temples, Top 100 Famous Temples', 
    history: 'Solanki architectural marvel with stepwell.', 
    imageUrl: '/modhera.jpg', timings: [{ event: 'Visiting Hours', time: '07:00 AM - 06:00 PM' }], 
    guidelines: ['No active worship currently.'], facilities: ['Guided Tours'], location: { type: 'Point', coordinates: [23.5838, 71.9950] } 
  },
  { 
    name: 'Akshardham Temple', state: 'Gujarat', city: 'Gandhinagar', deity: 'Lord Swaminarayan', 
    category: 'West Indian Temples, Top 100 Famous Temples', 
    history: 'Pink sandstone complex with water show and gardens.', 
    imageUrl: '/akshardham.jpg', timings: [{ event: 'Darshan', time: '09:30 AM - 07:30 PM (Closed Mon)' }], 
    guidelines: ['Electronics strictly prohibited.'], facilities: ['Exhibitions', 'Food Court'], location: { type: 'Point', coordinates: [23.2294, 72.6742] } 
  },
  { 
    name: 'Mahabodhi Temple', state: 'Bihar', city: 'Bodh Gaya', deity: 'Gautama Buddha', 
    category: 'East Indian Temples, Top 100 Famous Temples', 
    history: 'UNESCO site where Buddha attained enlightenment.', 
    imageUrl: '/mahabodhi.jpg', timings: [{ event: 'Visiting Hours', time: '05:00 AM - 09:00 PM' }], 
    guidelines: ['Phones deposited at locker.'], facilities: ['Meditation Park'], location: { type: 'Point', coordinates: [84.9914, 24.6959] } 
  },
  { 
    name: 'Dilwara Temples', state: 'Rajasthan', city: 'Mount Abu', deity: 'Jain Tirthankaras', 
    category: 'West Indian Temples, Top 100 Famous Temples', 
    history: 'World-famous Jain marble carving temples.', 
    imageUrl: '/dilwara.jpg', timings: [{ event: 'Darshan', time: '12:00 PM - 05:00 PM' }], 
    guidelines: ['Strict photography ban.'], facilities: ['Cloak Room'], location: { type: 'Point', coordinates: [24.6083, 72.7225] } 
  },
  { 
    name: 'Khajuraho Group of Monuments', state: 'Madhya Pradesh', city: 'Chhatarpur', deity: 'Lord Shiva & Vishnu', 
    category: 'Central Indian Temples, Top 100 Famous Temples', 
    history: 'UNESCO site famous for Chandela era stone carvings.', 
    imageUrl: '/khajuraho.jpg', timings: [{ event: 'Visiting Hours', time: '08:00 AM - 06:00 PM' }], 
    guidelines: ['Entry fee applies.'], facilities: ['Audio Tour'], location: { type: 'Point', coordinates: [79.9229, 24.8318] } 
  },
  { 
    name: 'Virupaksha Temple', state: 'Karnataka', city: 'Hampi', deity: 'Lord Shiva', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'UNESCO heritage site in historic Hampi.', 
    imageUrl: '/virupaksha.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 09:00 PM' }], 
    guidelines: ['Wear walking shoes.'], facilities: ['Guides'], location: { type: 'Point', coordinates: [76.4590, 15.3350] } 
  },
  { 
    name: 'Brihadisvara Temple', state: 'Tamil Nadu', city: 'Thanjavur', deity: 'Lord Shiva', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'Chola empire UNESCO World Heritage site built in 1010 CE.', 
    imageUrl: '/brihadisvara.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 08:30 PM' }], 
    guidelines: ['Leave shoes outside.'], facilities: ['Parking'], location: { type: 'Point', coordinates: [79.1318, 10.7828] } 
  },
  { 
    name: 'Ramappa Temple', state: 'Telangana', city: 'Palampet', deity: 'Lord Shiva', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'UNESCO site famous for lightweight floating bricks.', 
    imageUrl: '/ramappa.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 06:00 PM' }], 
    guidelines: ['Hire local guide.'], facilities: ['Restrooms'], location: { type: 'Point', coordinates: [79.9405, 18.2592] } 
  },
  { 
    name: 'Shore Temple', state: 'Tamil Nadu', city: 'Mahabalipuram', deity: 'Lord Shiva & Vishnu', 
    category: 'Famous Coastal Temples, South Indian Temples, Top 100 Famous Temples', 
    history: '8th-century UNESCO site overlooking Bay of Bengal.', 
    imageUrl: '/shore.jpg', timings: [{ event: 'Visiting Hours', time: '06:00 AM - 06:00 PM' }], 
    guidelines: ['Photography allowed.'], facilities: ['Guides'], location: { type: 'Point', coordinates: [80.1997, 12.6166] } 
  },
  { 
    name: 'Lingaraj Temple', state: 'Odisha', city: 'Bhubaneswar', deity: 'Lord Shiva', 
    category: 'East Indian Temples, Top 100 Famous Temples', 
    history: '11th-century masterpiece of Kalinga architecture.', 
    imageUrl: '/lingaraj.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 09:00 PM' }], 
    guidelines: ['Non-Hindus restricted.'], facilities: ['Shoe Stand'], location: { type: 'Point', coordinates: [85.8339, 20.2381] } 
  },
  { 
    name: 'Hoyleeswara Temple (Halebidu)', state: 'Karnataka', city: 'Halebidu', deity: 'Lord Shiva', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: '12th-century Hoysala temple complex renowned for soapstone relief carvings.', 
    imageUrl: '/hoyleeswara.jpg', timings: [{ event: 'Visiting Hours', time: '06:30 AM - 09:00 PM' }], 
    guidelines: ['Hire guide for detailed carvings.'], facilities: ['Parking', 'Gardens'], location: { type: 'Point', coordinates: [75.9939, 13.2132] } 
  },
  { 
    name: 'Chennakeshava Temple (Belur)', state: 'Karnataka', city: 'Belur', deity: 'Lord Vishnu', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'Magnificent Hoysala architecture commissioned by King Vishnuvardhana.', 
    imageUrl: '/chennakeshava.jpg', timings: [{ event: 'Darshan', time: '07:30 AM - 08:00 PM' }], 
    guidelines: ['Remove shoes at entrance.'], facilities: ['Information Desk'], location: { type: 'Point', coordinates: [75.8601, 13.1623] } 
  },
  { 
    name: 'Sabarimala Temple', state: 'Kerala', city: 'Pathanamthitta', deity: 'Lord Ayyappa', 
    category: 'South Indian Temples, Top 100 Famous Temples', 
    history: 'Pilgrimage destination in Periyar Tiger Reserve famous for Makara Jyothi.', 
    imageUrl: '/sabarimala.jpg', timings: [{ event: 'Darshan', time: 'Seasonal (Nov-Jan)' }], 
    guidelines: ['Traditional 41-day vratham.'], facilities: ['Medical Camps'], location: { type: 'Point', coordinates: [77.1084, 9.4376] } 
  },
  { 
    name: 'Murudeshwar Temple', state: 'Karnataka', city: 'Murudeshwar', deity: 'Lord Shiva', 
    category: 'Famous Coastal Temples, South Indian Temples, Top 100 Famous Temples', 
    history: 'Home to world’s 2nd tallest Shiva statue on Arabian Sea coast.', 
    imageUrl: '/murudeshwar.jpg', timings: [{ event: 'Darshan', time: '03:00 AM - 08:00 PM' }], 
    guidelines: ['Raja gopura lift available.'], facilities: ['Lift', 'Parking'], location: { type: 'Point', coordinates: [74.4849, 14.0940] } 
  },
  { 
    name: 'Tiruchendur Murugan Temple', state: 'Tamil Nadu', city: 'Tiruchendur', deity: 'Lord Murugan', 
    category: 'Famous Coastal Temples, South Indian Temples, Top 100 Famous Temples', 
    history: 'One of six abodes of Murugan located directly on Bay of Bengal shoreline.', 
    imageUrl: '/tiruchendur.jpg', timings: [{ event: 'Darshan', time: '05:00 AM - 09:00 PM' }], 
    guidelines: ['Sea bath taken before darshan.'], facilities: ['Cloak Room'], location: { type: 'Point', coordinates: [78.1289, 8.4962] } 
  },
  { 
    name: 'Siddhivinayak Temple', state: 'Maharashtra', city: 'Mumbai', deity: 'Lord Ganesha', 
    category: 'West Indian Temples, Top 100 Famous Temples', 
    history: 'Famous Ganesha shrine in Dadar, Mumbai.', 
    imageUrl: '/siddhivinayak.jpg', timings: [{ event: 'Darshan', time: '05:30 AM - 09:50 PM' }], 
    guidelines: ['Crowded on Tuesdays.'], facilities: ['VIP Darshan'], location: { type: 'Point', coordinates: [19.0169, 72.8281] } 
  },
  { 
    name: 'Shirdi Sai Baba Temple', state: 'Maharashtra', city: 'Shirdi', deity: 'Sai Baba', 
    category: 'West Indian Temples, Top 100 Famous Temples', 
    history: 'Renowned shrine housing the Samadhi of Shri Sai Baba.', 
    imageUrl: '/shirdi.jpg', timings: [{ event: 'Darshan', time: '04:00 AM - 10:30 PM' }], 
    guidelines: ['Online Aarti booking recommended.'], facilities: ['Prasadalaya'], location: { type: 'Point', coordinates: [19.7668, 74.4746] } 
  },
  { 
    name: 'Brahma Temple', state: 'Rajasthan', city: 'Pushkar', deity: 'Lord Brahma', 
    category: 'West Indian Temples, Top 100 Famous Temples', 
    history: 'Rare active temple dedicated to creator Lord Brahma near Pushkar Lake.', 
    imageUrl: '/brahma.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 08:00 PM' }], 
    guidelines: ['Pushkar lake dip recommended.'], facilities: ['Lockers'], location: { type: 'Point', coordinates: [26.4886, 74.5513] } 
  },
  { 
    name: 'Dakshineswar Kali Temple', state: 'West Bengal', city: 'Kolkata', deity: 'Goddess Bhavatarini', 
    category: 'East Indian Temples, Shakti Temples, Top 100 Famous Temples', 
    history: 'Historic temple on Hooghly river associated with Ramakrishna Paramahamsa.', 
    imageUrl: '/dakshineswar.jpg', timings: [{ event: 'Darshan', time: '06:00 AM - 08:30 PM' }], 
    guidelines: ['Expect heavy rush on Amavasya.'], facilities: ['Ghats', 'Bookstalls'], location: { type: 'Point', coordinates: [88.3576, 22.6548] } 
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB for seeding');
    await Temple.deleteMany({});
    await Temple.insertMany(sampleTemples);
    console.log('🌱 Database seeded successfully with TOP 100 MOST FAMOUS TEMPLES!');
    process.exit();
  })
  .catch((err) => {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  });