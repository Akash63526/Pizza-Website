import React from 'react';
import { StarIcon } from '@heroicons/react/20/solid';

const PizzaCard = ({ pizza, onAdd }) => {
  // Respect properties if present on the pizza object, otherwise fall back gracefully
  const rating = pizza.rating || 4.5;
  const reviews = pizza.reviews || 50;

  // Deterministic badge logic matching the reference design:
  // Veggie Delight has "Bestseller" (green), Spicy Panner has "Hot" (red)
  let badge = null;
  if (pizza.name.toLowerCase().includes('veggie') || pizza.name.toLowerCase().includes('delight')) {
    badge = { text: 'Bestseller', color: 'bg-[#22C55E]' };
  } else if (pizza.name.toLowerCase().includes('spicy') || pizza.name.toLowerCase().includes('panner') || pizza.name.toLowerCase().includes('hot')) {
    badge = { text: 'Hot', color: 'bg-[#EF4444]' };
  }

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-gray-100/60 hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full group">
      
      {/* Pizza Image container */}
      <div className="h-48 overflow-hidden relative p-3 pb-0">
        <img 
          src={pizza.image || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'} 
          alt={pizza.name} 
          className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
        />
        {badge && (
          <div className="absolute top-5 left-5 z-10">
            <span className={`px-3 py-1 rounded-tl-xl rounded-br-xl text-[10px] font-black tracking-wide text-white uppercase shadow-sm ${badge.color}`}>
              {badge.text}
            </span>
          </div>
        )}
      </div>
      
      {/* Pizza Card details */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-[15px] sm:text-base font-black text-gray-900 truncate pr-2 tracking-tight">
            {pizza.name}
          </h3>
          <div className="flex items-center gap-0.5 flex-shrink-0 bg-gray-50 px-2 py-0.5 rounded-md">
            <StarIcon className="h-3.5 w-3.5 text-yellow-400" />
            <span className="text-[11px] font-extrabold text-gray-800">{rating}</span>
            <span className="text-[10px] text-gray-400 font-medium">({reviews})</span>
          </div>
        </div>
        
        {/* Price and Add action */}
        <div className="mt-auto pt-4 flex justify-between items-center border-t border-gray-50">
          <span className="text-lg font-black text-[#FF6B00] tracking-tight">
            ₹{typeof pizza.basePrice === 'number' ? Math.round(pizza.basePrice) : pizza.basePrice}
          </span>
          <button 
            onClick={() => onAdd({ ...pizza, quantity: 1 })} 
            className="bg-[#FF6B00] hover:bg-[#e66000] text-white px-5 py-1.5 rounded-full font-black text-[13px] shadow-sm hover:shadow-md hover:shadow-orange-500/10 active:scale-95 transition-all"
          >
            + Add
          </button>
        </div>
      </div>

    </div>
  );
};

export default PizzaCard;
