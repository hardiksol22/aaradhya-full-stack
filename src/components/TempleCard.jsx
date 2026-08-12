import React from 'react';
import { Link } from 'react-router-dom';

export default function TempleCard({ temple }) {
  // Bye-bye Anomaly Jacket Man! Naya clean backup image:
  const backupImage = "https://placehold.co/800x600/f59e0b/ffffff?text=Sacred+Temple";

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full group">
      <div className="h-48 w-full overflow-hidden relative bg-gray-200">
        <img 
          src={temple.imageUrl || backupImage} 
          alt={temple.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = backupImage;
          }}
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-amber-800 text-xs px-2.5 py-1 rounded-full font-bold shadow-sm">
          {temple.deity}
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="font-bold text-lg text-gray-900 line-clamp-1 mb-1">{temple.name}</h3>
        <p className="text-gray-500 text-sm mb-4 flex items-center gap-1.5 flex-grow">
          <span className="text-amber-500">📍</span> {temple.city}, {temple.state}
        </p>
        
        <Link
          to={`/temples/${temple.id || temple._id}`}
          className="w-full text-center px-4 py-2.5 bg-gray-50 hover:bg-amber-50 text-amber-700 font-semibold text-sm rounded-lg border border-gray-200 transition-colors mt-auto"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}