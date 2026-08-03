import React from 'react';
import { Calendar, Phone, MessageSquare } from 'lucide-react';

interface StickyMobileBarProps {
  onOpenReservation: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onOpenReservation }) => {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#18100E]/95 backdrop-blur-lg border-t border-[#C89B62]/30 p-3 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* Reserve Table */}
        <button
          onClick={onOpenReservation}
          className="py-2.5 px-2 rounded-xl bg-[#C89B62] text-white text-[11px] font-btn font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md"
        >
          <Calendar size={14} />
          <span>Reserve</span>
        </button>

        {/* Call */}
        <a
          href="tel:+919876543210"
          className="py-2.5 px-2 rounded-xl bg-[#2E1F1B] text-white border border-white/10 text-[11px] font-btn font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
        >
          <Phone size={14} className="text-[#C89B62]" />
          <span>Call</span>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919876543210?text=Hello%20Cliff%20Cafe,%20I%20would%20like%20to%20inquire%20about%20a%20table%20reservation."
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-2 rounded-xl bg-emerald-600 text-white text-[11px] font-btn font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
        >
          <MessageSquare size={14} />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
