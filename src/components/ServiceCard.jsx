import React from 'react';
import { Star, MapPin, Phone, Heart } from 'lucide-react';

export default function ServiceCard({ service, isFavorite, toggleFavorite }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 group flex flex-col h-full">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg text-slate-800 group-hover:text-blue-600 transition-colors">
          {service.name}
        </h3>
        <button 
          onClick={() => toggleFavorite(service.id)}
          className="text-slate-400 hover:text-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-red-200 rounded-full p-1 -mr-1 -mt-1"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart size={20} className={isFavorite ? "fill-red-500 text-red-500" : ""} />
        </button>
      </div>
      
      <div className="flex items-center space-x-2 text-sm text-slate-600 mb-4">
        <span className="bg-slate-100 px-2.5 py-1 rounded-md text-xs font-medium text-slate-600">
          {service.category}
        </span>
      </div>

      <div className="space-y-2 mb-6 flex-grow">
        <div className="flex items-center text-slate-600 text-sm">
          <Star size={16} className="text-amber-400 fill-amber-400 mr-2 flex-shrink-0" />
          <span className="font-medium text-slate-800 mr-1">{service.rating}</span> 
          <span>(120 reviews)</span>
        </div>
        <div className="flex items-center text-slate-600 text-sm">
          <MapPin size={16} className="text-slate-400 mr-2 flex-shrink-0" />
          {service.location}
        </div>
      </div>

      <button className="w-full flex items-center justify-center space-x-2 bg-slate-50 hover:bg-blue-50 text-blue-600 font-medium py-2.5 px-4 rounded-xl border border-slate-200 hover:border-blue-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 mt-auto">
        <Phone size={16} />
        <span>Contact</span>
      </button>
    </div>
  );
}