import React from 'react';
import { MATCH_EVENTS } from '../data/cafeData';
import { Tv, Calendar, Clock, Trophy, Flame, Ticket } from 'lucide-react';

interface FootballNightsProps {
  onOpenReservation: () => void;
}

export const FootballNights: React.FC<FootballNightsProps> = ({ onOpenReservation }) => {
  return (
    <section id="football" className="py-24 bg-[#120B09] text-white relative overflow-hidden">
      {/* Stadium Light FX */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-[#C89B62] to-emerald-500" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-btn tracking-widest uppercase mb-3">
              <Tv size={14} />
              <span>4K Stadium Screenings</span>
            </div>
            <h2 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              Live Football Nights
            </h2>
          </div>
          <p className="max-w-md font-sans-body text-sm text-gray-300 font-light leading-relaxed">
            Feel the electric stadium energy with high-definition multi-screen projections, acoustic surround sound, and exclusive match-day combos.
          </p>
        </div>

        {/* Featured Big Match Screening Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#1A261C] via-[#221714] to-[#120B09] border border-emerald-500/30 p-8 sm:p-12 mb-16 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Details */}
            <div className="lg:col-span-7">
              <span className="text-xs font-btn uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500 text-black font-bold mb-4 inline-block">
                Featured Big Screening
              </span>

              <h3 className="font-serif-heading text-3xl sm:text-4xl font-bold text-white mb-2">
                UEFA Champions League Quarter Finals
              </h3>

              <div className="flex flex-wrap items-center gap-4 text-xs font-sans-body text-gray-300 mb-6">
                <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
                  <Calendar size={14} className="text-emerald-400" />
                  <span>This Saturday Night</span>
                </span>
                <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
                  <Clock size={14} className="text-emerald-400" />
                  <span>12:30 AM (Midnight)</span>
                </span>
                <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
                  <Trophy size={14} className="text-[#C89B62]" />
                  <span>Real Madrid vs Man City</span>
                </span>
              </div>

              {/* Match Combo Offer */}
              <div className="p-4 rounded-2xl bg-black/60 border border-emerald-500/20 mb-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-serif-heading text-lg font-bold text-white">
                    Match-Day Special Combo
                  </div>
                  <div className="text-xs font-sans-body text-emerald-300">
                    2 Wings Portion + 2 Cold Brews / Mocktails @ ₹899
                  </div>
                </div>
              </div>

              <button
                onClick={onOpenReservation}
                className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-btn font-bold text-xs uppercase tracking-widest shadow-xl shadow-emerald-500/20 transition-all flex items-center gap-2"
              >
                <Ticket size={16} />
                <span>Reserve Sports Lounge Table</span>
              </button>
            </div>

            {/* Right Graphic Stadium Display */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80"
                  alt="Stadium Football Match Night"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className="text-xs font-stats uppercase font-bold text-emerald-400 tracking-widest">
                    Live Commentary • Surrounding Audio
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Match Schedule Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MATCH_EVENTS.map((event) => (
            <div
              key={event.id}
              className="p-6 rounded-3xl bg-[#1A110E] border border-white/10 hover:border-emerald-500/50 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-btn uppercase tracking-widest text-emerald-400 block mb-2">
                  {event.league}
                </span>

                <h4 className="font-serif-heading text-xl font-bold mb-3">{event.title}</h4>

                <div className="text-xs text-gray-300 font-sans-body space-y-1.5 mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar size={12} className="text-[#C89B62]" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={12} className="text-[#C89B62]" />
                    <span>{event.time}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-emerald-300 font-sans-body mb-6">
                  🎁 {event.comboOffer}
                </div>
              </div>

              <button
                onClick={onOpenReservation}
                className="w-full py-2.5 rounded-full border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500 hover:text-black text-xs font-btn uppercase tracking-wider font-semibold transition-all text-center"
              >
                Book Table for Match
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
