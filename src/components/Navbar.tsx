import React, { useState, useEffect } from 'react';
import { CliffLogo } from './CliffLogo';
import { Menu, X, Calendar, Phone, Volume2, VolumeX, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenReservation,
  isDark,
  onToggleTheme,
  isAudioPlaying,
  onToggleAudio,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      
      setIsScrolled(currentScroll > 40);
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Signature', href: '#signature' },
    { name: 'Menu', href: '#menu' },
    { name: 'Coffee', href: '#coffee' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Football', href: '#football' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#C89B62] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? isDark
              ? 'bg-[#231815]/90 backdrop-blur-md py-3 shadow-2xl border-b border-[#C89B62]/20'
              : 'bg-[#F8F3ED]/90 backdrop-blur-md py-3 shadow-md border-b border-[#4A342E]/10'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <CliffLogo variant={isScrolled ? (isDark ? 'gold' : 'dark') : 'light'} size="md" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-xs uppercase font-btn tracking-widest transition-colors duration-200 hover:text-[#C89B62] ${
                    isScrolled
                      ? isDark
                        ? 'text-gray-200'
                        : 'text-[#222222]'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right Controls & Action Button */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Audio Toggle */}
              <button
                onClick={onToggleAudio}
                title={isAudioPlaying ? 'Mute Ambient Lounge' : 'Play Ambient Lounge'}
                className={`p-2.5 rounded-full transition-all duration-300 ${
                  isScrolled
                    ? isDark
                      ? 'bg-[#32231E] text-[#C89B62] hover:bg-[#42302A]'
                      : 'bg-[#EFE7DD] text-[#4A342E] hover:bg-[#E3D7C7]'
                    : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                }`}
              >
                {isAudioPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>

              {/* Theme Toggle */}
              <button
                onClick={onToggleTheme}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className={`p-2.5 rounded-full transition-all duration-300 ${
                  isScrolled
                    ? isDark
                      ? 'bg-[#32231E] text-[#C89B62] hover:bg-[#42302A]'
                      : 'bg-[#EFE7DD] text-[#4A342E] hover:bg-[#E3D7C7]'
                    : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                }`}
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              {/* Reserve Button */}
              <button
                onClick={onOpenReservation}
                className="px-5 py-2.5 rounded-full bg-[#C89B62] hover:bg-[#b0844f] text-white text-xs font-btn tracking-wider uppercase shadow-lg shadow-[#C89B62]/20 hover:shadow-[#C89B62]/40 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Calendar size={14} />
                <span>Reserve Table</span>
              </button>
            </div>

            {/* Mobile Menu Controls */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                onClick={onToggleTheme}
                className={`p-2 rounded-full ${
                  isScrolled ? (isDark ? 'text-[#C89B62]' : 'text-[#4A342E]') : 'text-white'
                }`}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  isScrolled
                    ? isDark
                      ? 'text-white hover:bg-white/10'
                      : 'text-[#4A342E] hover:bg-[#4A342E]/10'
                    : 'text-white hover:bg-white/10'
                }`}
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-full bg-[#231815]/95 backdrop-blur-xl border-b border-[#C89B62]/20 py-6 px-6 shadow-2xl transition-all duration-300">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-white text-base font-btn tracking-wider uppercase hover:text-[#C89B62] transition-colors py-1.5 border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenReservation();
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#C89B62] text-white text-xs font-btn uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#C89B62]/30"
                >
                  <Calendar size={16} />
                  <span>Reserve Your Table</span>
                </button>

                <a
                  href="tel:+919876543210"
                  className="w-full py-3 rounded-xl border border-white/20 text-white text-xs font-btn uppercase tracking-widest text-center flex items-center justify-center gap-2"
                >
                  <Phone size={14} />
                  <span>Call +91 98765 43210</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
