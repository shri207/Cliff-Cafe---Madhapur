import React, { useState } from 'react';
import { SIGNATURE_ITEMS } from '../data/cafeData';
import { MenuItem } from '../types';
import { Flame, Sparkles, Clock, Check, Plus } from 'lucide-react';

interface SignatureDishesProps {
  isDark: boolean;
  onOpenReservation: () => void;
}

export const SignatureDishes: React.FC<SignatureDishesProps> = ({ isDark, onOpenReservation }) => {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [preorderedIds, setPreorderedIds] = useState<string[]>([]);

  const togglePreorder = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (preorderedIds.includes(id)) {
      setPreorderedIds(preorderedIds.filter((item) => item !== id));
    } else {
      setPreorderedIds([...preorderedIds, id]);
    }
  };

  return (
    <section id="signature" className={`py-24 transition-colors duration-300 ${isDark ? 'bg-[#1D1310] text-white' : 'bg-[#EFE7DD] text-[#222222]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C89B62]/15 text-[#C89B62] text-xs font-btn tracking-widest uppercase mb-3">
              <Sparkles size={14} />
              <span>Culinary Highlights</span>
            </div>
            <h2 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              Signature Creations
            </h2>
          </div>
          <p className={`max-w-md font-sans-body text-sm leading-relaxed font-light ${isDark ? 'text-gray-300' : 'text-[#4A342E]'}`}>
            Hand-crafted culinary masterpieces crafted with local spices, artisan cheeses, and Japanese techniques.
          </p>
        </div>

        {/* Dish Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SIGNATURE_ITEMS.map((item) => {
            const isPreordered = preorderedIds.includes(item.id);

            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`group rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 transform hover:-translate-y-2 flex flex-col justify-between ${
                  isDark
                    ? 'bg-[#291C18] border border-[#C89B62]/20 hover:border-[#C89B62]/60 hover:shadow-2xl hover:shadow-[#C89B62]/10'
                    : 'bg-[#F8F3ED] border border-[#4A342E]/10 hover:border-[#C89B62] hover:shadow-xl'
                }`}
              >
                {/* Image & Tags Container */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Veg/Non-Veg Badge */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center border-2 bg-white/90 backdrop-blur-md ${
                        item.isVeg ? 'border-green-600' : 'border-red-600'
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                    </span>

                    {/* Bestseller/Special Tag */}
                    {item.tags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full bg-[#C89B62] text-white text-[10px] font-btn font-semibold uppercase tracking-wider shadow-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Price Tag */}
                  <div className="absolute bottom-4 left-4 z-10 font-stats font-bold text-2xl text-white drop-shadow-md">
                    ₹{item.price}
                  </div>

                  {/* Prep Time */}
                  {item.prepTime && (
                    <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1 text-xs font-sans-body text-gray-200 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                      <Clock size={12} />
                      <span>{item.prepTime}</span>
                    </div>
                  )}
                </div>

                {/* Content Container */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif-heading text-2xl font-bold mb-2 group-hover:text-[#C89B62] transition-colors">
                      {item.name}
                    </h3>
                    <p className={`text-xs font-sans-body font-light leading-relaxed mb-6 line-clamp-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      {item.description}
                    </p>
                  </div>

                  {/* Pre-order Action Button */}
                  <div className="pt-4 border-t border-[#C89B62]/15 flex items-center justify-between">
                    <span className="text-xs font-btn text-[#C89B62] uppercase tracking-wider">
                      Chef Recommended
                    </span>

                    <button
                      onClick={(e) => togglePreorder(e, item.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-btn uppercase tracking-wider font-semibold transition-all flex items-center gap-1.5 ${
                        isPreordered
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#C89B62]/20 text-[#C89B62] hover:bg-[#C89B62] hover:text-white'
                      }`}
                    >
                      {isPreordered ? (
                        <>
                          <Check size={14} />
                          <span>Pre-added</span>
                        </>
                      ) : (
                        <>
                          <Plus size={14} />
                          <span>Pre-order</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pre-order Bar Notice */}
        {preorderedIds.length > 0 && (
          <div className="mt-12 p-4 sm:p-6 rounded-2xl bg-[#6B4A3A] text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl border border-[#C89B62]/30 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C89B62] flex items-center justify-center font-stats font-bold text-lg">
                {preorderedIds.length}
              </div>
              <div>
                <h4 className="font-serif-heading font-semibold text-lg">
                  {preorderedIds.length} Signature Dish{preorderedIds.length > 1 ? 'es' : ''} Selected
                </h4>
                <p className="text-xs text-[#EFE7DD]/80">
                  Ready to be freshly prepared upon your arrival.
                </p>
              </div>
            </div>

            <button
              onClick={onOpenReservation}
              className="px-6 py-2.5 rounded-full bg-[#C89B62] hover:bg-[#b0844f] text-white text-xs font-btn uppercase font-semibold tracking-wider transition-all"
            >
              Complete Reservation with Pre-order
            </button>
          </div>
        )}
      </div>

      {/* Modal Lightbox for Detailed View */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className={`relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 ${isDark ? 'bg-[#231815] text-white' : 'bg-[#F8F3ED] text-[#222222]'}`}>
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/70"
            >
              ✕
            </button>

            <img
              src={selectedItem.image}
              alt={selectedItem.name}
              className="w-full h-64 object-cover rounded-2xl mb-6 shadow-md"
              referrerPolicy="no-referrer"
            />

            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif-heading text-2xl font-bold">{selectedItem.name}</h3>
              <span className="font-stats font-bold text-2xl text-[#C89B62]">₹{selectedItem.price}</span>
            </div>

            <p className="text-sm font-sans-body font-light leading-relaxed mb-6 text-gray-400">
              {selectedItem.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-xs text-gray-400 font-sans-body">Estimated preparation: {selectedItem.prepTime}</span>
              <button
                onClick={() => {
                  setSelectedItem(null);
                  onOpenReservation();
                }}
                className="px-6 py-2.5 rounded-full bg-[#C89B62] text-white text-xs font-btn uppercase tracking-wider font-semibold"
              >
                Reserve Table for This Item
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
