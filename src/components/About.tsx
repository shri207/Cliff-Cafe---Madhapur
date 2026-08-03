import React from 'react';
import { Coffee, Moon, Heart, Laptop, Users, Award } from 'lucide-react';

interface AboutProps {
  isDark: boolean;
}

export const About: React.FC<AboutProps> = ({ isDark }) => {
  const highlights = [
    {
      icon: Coffee,
      title: 'Specialty Coffee Culture',
      text: 'Single-origin Arabica beans roasted with precision, brewed manually by expert baristas.',
    },
    {
      icon: Moon,
      title: '3 AM Late Night Haven',
      text: 'Madhapur’s sanctuary for late night conversations, midnight cravings, and starlight brews.',
    },
    {
      icon: Heart,
      title: 'Intimate Date Destination',
      text: 'Warm ambient lighting, soft acoustic playlists, and private rooftop booth seating.',
    },
    {
      icon: Laptop,
      title: 'Nomad & Work Sanctuary',
      text: 'Quiet focus corners equipped with 300Mbps fiber internet and accessible power ports.',
    },
  ];

  return (
    <section id="about" className={`py-24 transition-colors duration-300 ${isDark ? 'bg-[#231815] text-white' : 'bg-[#F8F3ED] text-[#222222]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-btn tracking-[0.25em] uppercase text-[#C89B62] font-semibold block mb-3">
            The Cliff Cafe Story
          </span>
          <h2 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            An Oasis of Coffee & Culinary Excellence
          </h2>
          <div className="w-16 h-1 bg-[#C89B62] mx-auto rounded-full" />
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-[#C89B62]/20">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85"
                alt="Cliff Cafe Interior Ambience"
                className="w-full h-[480px] object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Inset Secondary Image */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 z-20 w-3/5 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#F8F3ED] dark:border-[#231815] hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80"
                alt="Artisanal Barista Pour-Over Coffee"
                className="w-full h-56 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Experience Floating Badge */}
            <div className="absolute -top-6 -left-4 sm:-left-6 z-20 bg-[#6B4A3A] text-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-[#C89B62]/30">
              <div className="w-12 h-12 rounded-full bg-[#C89B62] flex items-center justify-center text-white shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="font-stats font-bold text-2xl text-[#EFE7DD]">4.7 ★</div>
                <div className="text-xs font-sans-body text-[#EFE7DD]/80">550+ Guest Ratings</div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3 className="font-serif-heading text-3xl sm:text-4xl font-semibold mb-6 leading-snug">
              Elevated High Above Hyderabad's Tech Hub
            </h3>

            <p className={`font-sans-body text-base leading-relaxed mb-6 font-light ${isDark ? 'text-gray-300' : 'text-[#4A342E]'}`}>
              Perched on the 5th floor in Madhapur, <strong>Cliff Cafe</strong> was conceptualized as a serene retreat from the bustling city rhythm. Inspired by mountain tranquility and modern coffee house culture, we blend artisanal coffee craft with elevated gourmet dining.
            </p>

            <p className={`font-sans-body text-base leading-relaxed mb-10 font-light ${isDark ? 'text-gray-300' : 'text-[#4A342E]'}`}>
              Whether you are seeking a quiet sunrise espresso with your laptop, an intimate candlelight dinner, a midnight gathering with friends after work, or a high-energy football screening night, Cliff Cafe offers an unmatched atmospheric experience.
            </p>

            {/* Highlight Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className={`p-4 rounded-2xl transition-all duration-300 ${
                      isDark
                        ? 'bg-[#2E201B] border border-[#C89B62]/15 hover:border-[#C89B62]/40'
                        : 'bg-[#EFE7DD]/60 border border-[#4A342E]/10 hover:border-[#C89B62]'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#C89B62]/15 text-[#C89B62] flex items-center justify-center mb-3">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="font-serif-heading font-semibold text-lg mb-1">{item.title}</h4>
                    <p className={`text-xs font-sans-body leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
