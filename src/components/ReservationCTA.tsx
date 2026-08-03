import React from 'react';
import { Calendar, Phone, Sparkles } from 'lucide-react';

interface ReservationCTAProps {
  onOpenReservation: () => void;
}

export const ReservationCTA: React.FC<ReservationCTAProps> = ({ onOpenReservation }) => {
  return (
    <section className="relative py-28 overflow-hidden text-white">
      {/* Background Image with Dark Warm Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
          alt="Cliff Cafe Night Lighting"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#18100E]/95 via-[#18100E]/80 to-[#18100E]/95" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C89B62]/20 border border-[#C89B62]/40 text-[#EFE7DD] text-xs font-btn tracking-widest uppercase mb-6">
          <Sparkles size={14} className="text-[#C89B62]" />
          <span>Elevated Rooftop Dining</span>
        </div>

        <h2 className="font-serif-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6">
          Reserve Your Perfect Evening
        </h2>

        <p className="font-sans-body text-base sm:text-lg text-[#EFE7DD]/90 max-w-2xl mx-auto font-light leading-relaxed mb-10">
          Whether planning a romantic date night, a remote work afternoon, or a midnight coffee gathering with friends, secure your preferred seating in advance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-[#C89B62] hover:bg-[#b0844f] text-white text-xs font-btn font-semibold tracking-widest uppercase shadow-2xl shadow-[#C89B62]/30 transition-all flex items-center justify-center gap-2"
          >
            <Calendar size={16} />
            <span>Reserve Table Online</span>
          </button>

          <a
            href="tel:+919876543210"
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-btn font-semibold tracking-widest uppercase border border-white/30 backdrop-blur-md transition-all flex items-center justify-center gap-2"
          >
            <Phone size={16} />
            <span>Call +91 98765 43210</span>
          </a>
        </div>
      </div>
    </section>
  );
};
