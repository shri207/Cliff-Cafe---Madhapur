import React from 'react';
import { Star, Clock, Wifi, Laptop, ArrowRight, ChevronDown, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation }) => {
  const handleScrollToMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector('#signature');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Parallax & Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=85"
          alt="Cliff Cafe Madhapur Evening Night Ambience"
          className="w-full h-full object-cover object-center scale-105 animate-pulse-subtle"
          referrerPolicy="no-referrer"
        />
        {/* 45% Dark Gradient Overlay for optimal readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1210] via-[#1A1210]/60 to-[#1A1210]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#1A1210_90%)] opacity-80" />
      </div>

      {/* Floating Light Sparks / Particles Effect */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-1/4 left-1/5 w-2 h-2 rounded-full bg-[#C89B62] blur-[1px] animate-bounce" style={{ animationDuration: '4s' }} />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 rounded-full bg-[#C89B62] blur-[2px] animate-bounce" style={{ animationDuration: '6s' }} />
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 rounded-full bg-white blur-[1px] animate-bounce" style={{ animationDuration: '5s' }} />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-16 flex flex-col items-center">
        {/* Top Eyebrow Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C89B62]/20 border border-[#C89B62]/40 backdrop-blur-md mb-8 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-[#C89B62]" />
          <span className="text-xs font-btn tracking-[0.2em] uppercase text-[#EFE7DD]">
            Madhapur's Premier Rooftop Night Cafe
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.08] mb-6 max-w-4xl text-balance">
          Where Great Coffee <br className="hidden sm:block" />
          <span className="italic font-normal text-[#C89B62]">Meets Elevated</span> Dining
        </h1>

        {/* Subheading */}
        <p className="font-sans-body text-base sm:text-lg md:text-xl text-[#EFE7DD]/90 max-w-2xl font-light leading-relaxed mb-10 text-balance">
          Crafted coffee, gourmet food, breathtaking ambience, and unforgettable evenings in the heart of Madhapur, Hyderabad.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto mb-16">
          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C89B62] hover:bg-[#b0844f] text-white text-sm font-btn font-semibold tracking-widest uppercase shadow-xl shadow-[#C89B62]/30 hover:shadow-[#C89B62]/50 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3"
          >
            <span>Reserve a Table</span>
            <ArrowRight size={16} />
          </button>

          <a
            href="#signature"
            onClick={handleScrollToMenu}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-btn font-semibold tracking-widest uppercase border border-white/25 backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
          >
            <span>Explore Menu</span>
          </a>
        </div>

        {/* Floating Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl pt-4 border-t border-white/15 backdrop-blur-sm">
          {/* Badge 1: Google Rating */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-black/40 border border-white/10 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#C89B62]/20 flex items-center justify-center text-[#C89B62] shrink-0">
              <Star className="w-5 h-5 fill-[#C89B62]" />
            </div>
            <div>
              <div className="flex items-center gap-1 font-stats font-bold text-white text-sm">
                <span>4.7 ★</span>
              </div>
              <span className="text-[11px] text-gray-300 font-sans-body">550+ Google Reviews</span>
            </div>
          </div>

          {/* Badge 2: Open Hours */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-black/40 border border-white/10 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#C89B62]/20 flex items-center justify-center text-[#C89B62] shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="font-stats font-bold text-white text-sm">Open till 3 AM</div>
              <span className="text-[11px] text-gray-300 font-sans-body">Late Night Cafe</span>
            </div>
          </div>

          {/* Badge 3: Premium Workspace */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-black/40 border border-white/10 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#C89B62]/20 flex items-center justify-center text-[#C89B62] shrink-0">
              <Laptop className="w-5 h-5" />
            </div>
            <div>
              <div className="font-stats font-bold text-white text-sm">Work Friendly</div>
              <span className="text-[11px] text-gray-300 font-sans-body">Booths & Sockets</span>
            </div>
          </div>

          {/* Badge 4: Free High Speed Wi-Fi */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-black/40 border border-white/10 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#C89B62]/20 flex items-center justify-center text-[#C89B62] shrink-0">
              <Wifi className="w-5 h-5" />
            </div>
            <div>
              <div className="font-stats font-bold text-white text-sm">300 Mbps Wi-Fi</div>
              <span className="text-[11px] text-gray-300 font-sans-body">Free High-Speed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Down Arrow Indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors animate-bounce p-2"
        aria-label="Scroll Down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
};
