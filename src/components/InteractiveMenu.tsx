import React, { useState } from 'react';
import { ALL_MENU_ITEMS } from '../data/cafeData';
import { Search, Filter, Sparkles } from 'lucide-react';

interface InteractiveMenuProps {
  isDark: boolean;
  onOpenReservation: () => void;
}

export const InteractiveMenu: React.FC<InteractiveMenuProps> = ({ isDark, onOpenReservation }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg'>('all');

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'coffee', name: 'Specialty Coffee' },
    { id: 'pizza', name: 'Pizzas & Pastry' },
    { id: 'starters', name: 'Wings & Starters' },
    { id: 'mains', name: 'Mains & Asian' },
    { id: 'beverages', name: 'Milkshakes & Brews' },
    { id: 'desserts', name: 'Artisanal Desserts' },
  ];

  const filteredItems = ALL_MENU_ITEMS.filter((item) => {
    // Category check
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    // Search check
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Dietary check
    const matchesDietary =
      dietaryFilter === 'all' ||
      (dietaryFilter === 'veg' && item.isVeg) ||
      (dietaryFilter === 'non-veg' && !item.isVeg);

    return matchesCategory && matchesSearch && matchesDietary;
  });

  return (
    <section id="menu" className={`py-24 transition-colors duration-300 ${isDark ? 'bg-[#231815] text-white' : 'bg-[#F8F3ED] text-[#222222]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-btn tracking-[0.25em] uppercase text-[#C89B62] font-semibold block mb-3">
            Explore Our Offerings
          </span>
          <h2 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Gourmet Food & Coffee Menu
          </h2>
          <p className={`font-sans-body text-sm font-light ${isDark ? 'text-gray-300' : 'text-[#4A342E]'}`}>
            Freshly prepared culinary dishes, stone-baked pizzas, and hand-brewed Arabica coffees.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12 p-4 rounded-2xl bg-[#EFE7DD]/40 dark:bg-[#2A1D19] border border-[#C89B62]/20">
          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search dishes or coffees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-sans-body border outline-none transition-all ${
                isDark
                  ? 'bg-[#1D1310] border-white/10 text-white focus:border-[#C89B62]'
                  : 'bg-white border-gray-200 text-[#222222] focus:border-[#C89B62]'
              }`}
            />
          </div>

          {/* Category Pills Slider */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-btn uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#C89B62] text-white font-semibold shadow-md'
                    : isDark
                    ? 'bg-[#1D1310] text-gray-300 hover:text-white hover:bg-[#382621]'
                    : 'bg-white text-gray-700 hover:bg-[#EFE7DD]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Veg / Non-Veg Toggle */}
          <div className="flex items-center gap-2 bg-[#1D1310]/10 dark:bg-[#1D1310] p-1 rounded-xl border border-white/10 shrink-0">
            <button
              onClick={() => setDietaryFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-btn uppercase ${
                dietaryFilter === 'all'
                  ? 'bg-[#C89B62] text-white font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setDietaryFilter('veg')}
              className={`px-3 py-1.5 rounded-lg text-xs font-btn uppercase flex items-center gap-1.5 ${
                dietaryFilter === 'veg'
                  ? 'bg-green-700 text-white font-semibold'
                  : 'text-gray-400 hover:text-green-500'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>Veg</span>
            </button>
            <button
              onClick={() => setDietaryFilter('non-veg')}
              className={`px-3 py-1.5 rounded-lg text-xs font-btn uppercase flex items-center gap-1.5 ${
                dietaryFilter === 'non-veg'
                  ? 'bg-red-700 text-white font-semibold'
                  : 'text-gray-400 hover:text-red-500'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span>Non-Veg</span>
            </button>
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-base font-sans-body">
              No menu items found matching "{searchQuery}". Try adjusting your search filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className={`p-5 rounded-2xl transition-all duration-300 flex items-center gap-5 border ${
                  isDark
                    ? 'bg-[#2A1D19] border-white/5 hover:border-[#C89B62]/40'
                    : 'bg-white border-gray-100 hover:border-[#C89B62]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-xl object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 truncate">
                      <span
                        className={`w-3.5 h-3.5 rounded-sm flex items-center justify-center border shrink-0 ${
                          item.isVeg ? 'border-green-600' : 'border-red-600'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                      </span>
                      <h4 className="font-serif-heading font-bold text-lg truncate">{item.name}</h4>
                    </div>
                    <span className="font-stats font-bold text-lg text-[#C89B62] shrink-0">₹{item.price}</span>
                  </div>

                  <p className={`text-xs font-sans-body font-light line-clamp-2 mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2">
                    {item.isBestseller && (
                      <span className="text-[10px] font-btn bg-[#C89B62]/20 text-[#C89B62] px-2 py-0.5 rounded-full uppercase">
                        Bestseller
                      </span>
                    )}
                    {item.isChefSpecial && (
                      <span className="text-[10px] font-btn bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded-full uppercase">
                        Chef's Special
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Menu Action */}
        <div className="text-center mt-12">
          <button
            onClick={onOpenReservation}
            className="px-8 py-3.5 rounded-full bg-[#C89B62] hover:bg-[#b0844f] text-white text-xs font-btn uppercase font-semibold tracking-widest shadow-xl shadow-[#C89B62]/20 transition-all"
          >
            Reserve Table To Taste Our Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};
