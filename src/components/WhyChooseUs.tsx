import React from 'react';
import { WHY_CHOOSE_US } from '../data/cafeData';
import { Sparkles, Moon, Coffee, UtensilsCrossed, Heart, Laptop, Tv, Smile, ShieldCheck } from 'lucide-react';

interface WhyChooseUsProps {
  isDark: boolean;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ isDark }) => {
  const getIcon = (title: string) => {
    if (title.includes('Ambience')) return Sparkles;
    if (title.includes('Late Night')) return Moon;
    if (title.includes('Specialty Coffee')) return Coffee;
    if (title.includes('Gourmet Food')) return UtensilsCrossed;
    if (title.includes('Date Spot')) return Heart;
    if (title.includes('Work Friendly')) return Laptop;
    if (title.includes('Screening')) return Tv;
    return ShieldCheck;
  };

  return (
    <section className={`py-24 transition-colors duration-300 ${isDark ? 'bg-[#1D1310] text-white' : 'bg-[#EFE7DD] text-[#222222]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-btn tracking-[0.25em] uppercase text-[#C89B62] font-semibold block mb-3">
            The Cliff Difference
          </span>
          <h2 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Why Choose Cliff Cafe?
          </h2>
          <p className={`font-sans-body text-sm font-light ${isDark ? 'text-gray-300' : 'text-[#4A342E]'}`}>
            Crafted to be Madhapur's most complete hospitality experience, morning till late night.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, index) => {
            const IconComp = getIcon(item.title);
            return (
              <div
                key={index}
                className={`p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'bg-[#281B17] border border-[#C89B62]/20 hover:border-[#C89B62]'
                    : 'bg-[#F8F3ED] border border-[#4A342E]/10 hover:border-[#C89B62] shadow-sm hover:shadow-md'
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#C89B62]/15 text-[#C89B62] flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="font-serif-heading text-xl font-bold mb-2">{item.title}</h3>
                <p className={`text-xs font-sans-body font-light leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
