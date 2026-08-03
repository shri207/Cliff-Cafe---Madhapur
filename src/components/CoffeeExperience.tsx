import React from 'react';
import { COFFEE_SPECIALS } from '../data/cafeData';
import { Coffee, Flame, Droplets, Award, Sparkles } from 'lucide-react';

interface CoffeeExperienceProps {
  onOpenReservation: () => void;
}

export const CoffeeExperience: React.FC<CoffeeExperienceProps> = ({ onOpenReservation }) => {
  return (
    <section id="coffee" className="py-24 bg-[#18100E] text-white relative overflow-hidden">
      {/* Background Decorative Lighting */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#C89B62]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#6B4A3A]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C89B62]/20 text-[#C89B62] text-xs font-btn tracking-widest uppercase mb-4 border border-[#C89B62]/30">
            <Coffee size={14} />
            <span>Crafted With Passion</span>
          </div>
          <h2 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            The Specialty Coffee Experience
          </h2>
          <p className="font-sans-body text-sm text-[#EFE7DD]/80 font-light max-w-xl mx-auto">
            Ethically sourced single-origin Arabica beans grown under Western Ghats forest canopies, freshly roasted and extracted to perfection.
          </p>
        </div>

        {/* Coffee Featured Steam Graphic Hero Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-[#231815] p-8 sm:p-12 rounded-3xl border border-[#C89B62]/20 shadow-2xl">
          {/* Animated Coffee Cup & Steam Illustration */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-8">
            {/* Steam Animation Elements */}
            <div className="relative mb-2 flex justify-center gap-3 h-16 w-32">
              <div className="w-2.5 bg-gradient-to-t from-white/40 via-white/20 to-transparent rounded-full animate-steam-1" />
              <div className="w-3 bg-gradient-to-t from-white/50 via-white/20 to-transparent rounded-full animate-steam-2" />
              <div className="w-2 bg-gradient-to-t from-white/40 via-white/20 to-transparent rounded-full animate-steam-3" />
            </div>

            {/* Coffee Cup Graphic */}
            <div className="relative w-48 h-48 rounded-full bg-gradient-to-b from-[#6B4A3A] to-[#38231C] p-4 shadow-2xl flex items-center justify-center border-2 border-[#C89B62]/40">
              <div className="w-full h-full rounded-full bg-[#18100E] p-3 flex items-center justify-center relative overflow-hidden">
                {/* Espresso Crema Effect */}
                <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#4A342E] via-[#6B4A3A] to-[#C89B62] flex items-center justify-center shadow-inner">
                  <div className="w-20 h-20 rounded-full border border-white/20 opacity-40 animate-spin" style={{ animationDuration: '20s' }} />
                  <Sparkles className="w-8 h-8 text-[#EFE7DD] absolute animate-pulse" />
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <span className="font-serif-heading text-2xl font-bold text-[#EFE7DD] block">
                Artisanal V60 & Espresso Bar
              </span>
              <span className="text-xs font-sans-body text-[#C89B62] uppercase tracking-widest">
                Handcrafted in Madhapur
              </span>
            </div>
          </div>

          {/* Coffee Story & Varieties */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="font-serif-heading text-3xl font-semibold text-white mb-6">
              From High-Altitude Estates to Your Cup
            </h3>

            <p className="font-sans-body text-sm text-gray-300 font-light leading-relaxed mb-8">
              At Cliff Cafe, coffee is an art form. We select 100% shade-grown Arabica coffee cherries harvested at peak ripeness from Chikmagalur and Araku estates. Each cup is ground on-demand and brewed at exact water ratios and temperatures.
            </p>

            {/* Quick Spec Icons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-[#18100E] border border-white/10">
                <Flame className="w-5 h-5 text-[#C89B62] mb-2" />
                <div className="font-serif-heading text-lg font-bold">Medium Dark</div>
                <div className="text-[11px] text-gray-400">Custom Roast Profile</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#18100E] border border-white/10">
                <Droplets className="w-5 h-5 text-[#C89B62] mb-2" />
                <div className="font-serif-heading text-lg font-bold">18-Hour Extract</div>
                <div className="text-[11px] text-gray-400">Signature Cold Drip</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#18100E] border border-white/10 col-span-2 sm:col-span-1">
                <Award className="w-5 h-5 text-[#C89B62] mb-2" />
                <div className="font-serif-heading text-lg font-bold">85+ Specialty</div>
                <div className="text-[11px] text-gray-400">SCA Cup Score</div>
              </div>
            </div>

            <button
              onClick={onOpenReservation}
              className="self-start px-6 py-3 rounded-full bg-[#C89B62] hover:bg-[#b0844f] text-white text-xs font-btn uppercase font-semibold tracking-wider transition-all"
            >
              Book a Coffee Tasting Session
            </button>
          </div>
        </div>

        {/* Coffee Specials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COFFEE_SPECIALS.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl overflow-hidden bg-[#231815] border border-[#C89B62]/20 p-6 flex flex-col justify-between hover:border-[#C89B62] transition-all group"
            >
              <div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover rounded-2xl mb-6 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                <span className="text-[10px] font-btn uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#C89B62]/20 text-[#C89B62] mb-3 inline-block">
                  {item.origin}
                </span>

                <h4 className="font-serif-heading text-2xl font-bold mb-2 group-hover:text-[#C89B62] transition-colors">
                  {item.title}
                </h4>

                <p className="text-xs font-sans-body text-gray-400 font-light leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-sans-body">
                <span className="text-[#C89B62] font-semibold">{item.notes}</span>
                <span className="text-gray-400">{item.roast}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
