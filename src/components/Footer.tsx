import React from 'react';
import { CliffLogo } from './CliffLogo';
import { Instagram, Facebook, ArrowUp, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const instagramShots = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=300&q=80',
  ];

  return (
    <footer className="bg-[#120B09] text-white pt-20 pb-12 border-t border-[#C89B62]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          {/* Logo */}
          <a href="#hero" className="mb-6">
            <CliffLogo variant="gold" size="lg" />
          </a>

          <p className="font-sans-body text-xs text-gray-400 max-w-md font-light leading-relaxed mb-8">
            Madhapur's premier rooftop café destination for specialty coffee, gourmet food, live football screenings, and late-night dining till 3 AM.
          </p>

          {/* Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 mb-8 text-xs font-btn uppercase tracking-widest text-gray-300">
            <a href="#hero" className="hover:text-[#C89B62] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#C89B62] transition-colors">About</a>
            <a href="#signature" className="hover:text-[#C89B62] transition-colors">Signature</a>
            <a href="#menu" className="hover:text-[#C89B62] transition-colors">Menu</a>
            <a href="#coffee" className="hover:text-[#C89B62] transition-colors">Coffee</a>
            <a href="#gallery" className="hover:text-[#C89B62] transition-colors">Gallery</a>
            <a href="#football" className="hover:text-[#C89B62] transition-colors">Football</a>
            <a href="#reviews" className="hover:text-[#C89B62] transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-[#C89B62] transition-colors">Contact</a>
          </nav>

          {/* Instagram Shots Row */}
          <div className="flex items-center gap-3 mb-8">
            {instagramShots.map((url, idx) => (
              <a
                key={idx}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 rounded-xl overflow-hidden border border-white/10 hover:border-[#C89B62] transition-all group"
              >
                <img
                  src={url}
                  alt="Cliff Cafe Instagram"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans-body text-gray-400">
          <div>
            © {new Date().getFullYear()} Cliff Cafe, Madhapur. All rights reserved.
          </div>

          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart size={12} className="text-[#C89B62] fill-[#C89B62]" />
            <span>for Coffee & Food Lovers in Hyderabad</span>
          </div>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-[#1F1411] text-[#C89B62] hover:bg-[#C89B62] hover:text-white transition-all border border-[#C89B62]/30"
            title="Back to Top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};
