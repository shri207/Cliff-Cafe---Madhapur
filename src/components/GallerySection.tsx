import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/cafeData';
import { GalleryItem } from '../types';
import { Maximize2, X, Sparkles } from 'lucide-react';

interface GallerySectionProps {
  isDark: boolean;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ isDark }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', name: 'All Moments' },
    { id: 'food', name: 'Gourmet Food' },
    { id: 'coffee', name: 'Artisanal Coffee' },
    { id: 'interiors', name: 'Luxe Interiors' },
    { id: 'night', name: 'Night Vibes' },
    { id: 'workspace', name: 'Workspace' },
    { id: 'events', name: 'Live Screenings' },
  ];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  return (
    <section id="gallery" className={`py-24 transition-colors duration-300 ${isDark ? 'bg-[#231815] text-white' : 'bg-[#F8F3ED] text-[#222222]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-btn tracking-[0.25em] uppercase text-[#C89B62] font-semibold block mb-3">
            Visual Storytelling
          </span>
          <h2 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Cliff Cafe Gallery
          </h2>
          <p className={`font-sans-body text-sm font-light ${isDark ? 'text-gray-300' : 'text-[#4A342E]'}`}>
            A glimpse into our mountain-inspired atmosphere, barista craftsmanship, and memorable evenings.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-btn uppercase tracking-wider transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-[#C89B62] text-white font-semibold shadow-md'
                  : isDark
                  ? 'bg-[#1D1310] text-gray-300 hover:text-white'
                  : 'bg-[#EFE7DD] text-gray-700 hover:bg-[#E3D7C7]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Pinterest Masonry Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveLightbox(item)}
              className="relative rounded-3xl overflow-hidden group cursor-pointer break-inside-avoid shadow-lg border border-white/10"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] font-btn uppercase tracking-widest text-[#C89B62] mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif-heading text-xl font-bold mb-1">{item.title}</h3>
                <p className="text-xs font-sans-body text-gray-300 font-light line-clamp-2">
                  {item.caption}
                </p>

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white">
                  <Maximize2 size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          <div className="relative max-w-4xl w-full bg-[#18100E] rounded-3xl overflow-hidden shadow-2xl border border-[#C89B62]/30 text-white">
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black"
            >
              <X size={20} />
            </button>

            <img
              src={activeLightbox.image}
              alt={activeLightbox.title}
              className="w-full max-h-[70vh] object-cover"
              referrerPolicy="no-referrer"
            />

            <div className="p-6 sm:p-8">
              <span className="text-xs font-btn uppercase text-[#C89B62] tracking-widest block mb-1">
                {activeLightbox.category}
              </span>
              <h3 className="font-serif-heading text-3xl font-bold mb-2">{activeLightbox.title}</h3>
              <p className="font-sans-body text-sm font-light text-gray-300">
                {activeLightbox.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
