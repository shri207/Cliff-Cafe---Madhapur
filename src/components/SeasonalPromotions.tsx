import React from 'react';
import { Sparkles, ArrowRight, Gift } from 'lucide-react';

interface SeasonalPromotionsProps {
  isDark: boolean;
  onOpenReservation: () => void;
}

export const SeasonalPromotions: React.FC<SeasonalPromotionsProps> = ({
  isDark,
  onOpenReservation,
}) => {
  return (
    <section className={`py-20 transition-colors duration-300 ${isDark ? 'bg-[#18100E] text-white' : 'bg-[#F8F3ED] text-[#222222]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#6B4A3A] via-[#4A342E] to-[#2E1F1B] text-white relative overflow-hidden shadow-2xl border border-[#C89B62]/30">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C89B62]/30 text-[#EFE7DD] text-xs font-btn tracking-widest uppercase mb-4 border border-[#C89B62]/50">
                <Gift size={14} className="text-[#C89B62]" />
                <span>Monsoon & Midnight Specials</span>
              </div>

              <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold mb-4">
                Midnight Brew & Dessert Pairing @ ₹499
              </h2>

              <p className="font-sans-body text-sm font-light text-[#EFE7DD]/90 leading-relaxed max-w-xl mb-6">
                Available daily from 11:00 PM to 2:30 AM. Choose any single-origin pour-over or specialty cold brew paired with our warm sizzling brownie or speculoos cheesecake slice.
              </p>

              <button
                onClick={onOpenReservation}
                className="px-6 py-3 rounded-full bg-[#C89B62] hover:bg-[#b0844f] text-white text-xs font-btn font-semibold uppercase tracking-wider transition-all flex items-center gap-2"
              >
                <span>Claim Offer with Reservation</span>
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="w-48 h-48 rounded-full border-4 border-[#C89B62] p-2 overflow-hidden shadow-2xl rotate-3 transform hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"
                  alt="Sizzling Brownie Dessert"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
