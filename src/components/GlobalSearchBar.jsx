import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function GlobalSearchBar() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Sample data mapping for dependent dropdowns
  const statesAndCities = {
    "Gujarat": ["Somnath", "Dwarka", "Ahmedabad"],
    "Uttarakhand": ["Badrinath", "Kedarnath", "Rishikesh"],
    "Uttar Pradesh": ["Varanasi", "Mathura", "Ayodhya"],
    "Tamil Nadu": ["Madurai", "Rameswaram", "Chennai"],
    "Maharashtra": ["Nashik", "Pune district", "Ellora", "Mumbai"],
    "Madhya Pradesh": ["Ujjain", "Khandwa", "Indore"],
    "Andhra Pradesh": ["Srisailam", "Tirumala"],
    "Jharkhand": ["Deoghar"]
  };

  const categories = [
    "12 Jyotirlingas",
    "Char Dham",
    "51 Shakti Peethas",
    "Panch Kedar",
    "Panch Bhoota Sthalas",
    "South Indian Temples",
    "North Indian Temples"
  ];

  const handleStateChange = (e) => {
    setSelectedState(e.target.value);
    setSelectedCity(''); // Reset city when state changes
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append('name', searchQuery);
    if (selectedState) params.append('state', selectedState);
    if (selectedCity) params.append('city', selectedCity);
    if (selectedCategory) params.append('category', selectedCategory);
    
    navigate(`/temples?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-3 md:p-4 border border-gray-100 flex flex-col md:flex-row gap-3">
      
      {/* Search by Name */}
      <div className="flex-1 relative">
        <span className="absolute left-3 top-3.5 text-gray-400">🔍</span>
        <input 
          type="text" 
          placeholder="Search by temple name..." 
          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Select Category */}
      <div className="flex-1">
        <select 
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none text-gray-700"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">🛕 All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Select State */}
      <div className="flex-1">
        <select 
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none text-gray-700"
          value={selectedState}
          onChange={handleStateChange}
        >
          <option value="">📍 All States</option>
          {Object.keys(statesAndCities).map(state => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>

      {/* Select City */}
      <div className="flex-1">
        <select 
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none text-gray-700 disabled:opacity-50"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          disabled={!selectedState}
        >
          <option value="">🏙️ All Cities</option>
          {selectedState && statesAndCities[selectedState].map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      {/* Search Button */}
      <button 
        type="submit" 
        className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-md hover:shadow-lg"
      >
        Search
      </button>

    </form>
  );
}