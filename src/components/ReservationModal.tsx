import React, { useState } from 'react';
import { ReservationFormData } from '../types';
import { X, Calendar, Clock, Users, MapPin, CheckCircle, MessageSquare } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  isDark,
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [bookingRef, setBookingRef] = useState('');
  const [formData, setFormData] = useState<ReservationFormData>({
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: new Date().toISOString().split('T')[0],
    time: '20:00',
    seating: 'rooftop',
    specialRequest: '',
  });

  if (!isOpen) return null;

  const timeSlots = [
    '12:00 PM', '01:00 PM', '02:30 PM', '04:00 PM', '06:00 PM',
    '07:30 PM', '09:00 PM', '10:30 PM', '12:00 AM', '01:30 AM', '02:30 AM',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomRef = 'CLIFF-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(randomRef);
    setStep('success');
  };

  const resetAndClose = () => {
    setStep('form');
    onClose();
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Cliff Cafe, I have booked a table!\nRef: ${bookingRef}\nName: ${formData.name}\nGuests: ${formData.guests}\nDate: ${formData.date}\nTime: ${formData.time}\nSeating: ${formData.seating}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className={`relative w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 my-8 ${
        isDark ? 'bg-[#231815] text-white border border-[#C89B62]/30' : 'bg-[#F8F3ED] text-[#222222] border border-[#4A342E]/10'
      }`}>
        <button
          onClick={resetAndClose}
          className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-black/30 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
        >
          <X size={18} />
        </button>

        {step === 'form' ? (
          <div>
            <div className="mb-6">
              <span className="text-xs font-btn uppercase text-[#C89B62] tracking-widest block mb-1">
                Cliff Cafe Madhapur
              </span>
              <h3 className="font-serif-heading text-3xl font-bold">Reserve Your Table</h3>
              <p className="text-xs font-sans-body text-gray-400 font-light mt-1">
                Open 11:00 AM – 3:00 AM • 5th Floor, Krishna Tower, 100 Feet Road
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-btn uppercase tracking-wider block mb-1.5 font-semibold text-[#C89B62]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl text-xs font-sans-body border outline-none ${
                      isDark ? 'bg-[#18100E] border-white/10 text-white focus:border-[#C89B62]' : 'bg-white border-gray-300 focus:border-[#C89B62]'
                    }`}
                  />
                </div>

                <div>
                  <label className="text-xs font-btn uppercase tracking-wider block mb-1.5 font-semibold text-[#C89B62]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl text-xs font-sans-body border outline-none ${
                      isDark ? 'bg-[#18100E] border-white/10 text-white focus:border-[#C89B62]' : 'bg-white border-gray-300 focus:border-[#C89B62]'
                    }`}
                  />
                </div>
              </div>

              {/* Date & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-btn uppercase tracking-wider block mb-1.5 font-semibold text-[#C89B62]">
                    Reservation Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl text-xs font-sans-body border outline-none ${
                      isDark ? 'bg-[#18100E] border-white/10 text-white focus:border-[#C89B62]' : 'bg-white border-gray-300 focus:border-[#C89B62]'
                    }`}
                  />
                </div>

                <div>
                  <label className="text-xs font-btn uppercase tracking-wider block mb-1.5 font-semibold text-[#C89B62]">
                    Number of Guests
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                    className={`w-full px-4 py-2.5 rounded-xl text-xs font-sans-body border outline-none ${
                      isDark ? 'bg-[#18100E] border-white/10 text-white focus:border-[#C89B62]' : 'bg-white border-gray-300 focus:border-[#C89B62]'
                    }`}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((num) => (
                      <option key={num} value={num} className="bg-[#231815] text-white">
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <label className="text-xs font-btn uppercase tracking-wider block mb-1.5 font-semibold text-[#C89B62]">
                  Select Time Slot (Open till 3 AM)
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-32 overflow-y-auto p-1">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setFormData({ ...formData, time: slot })}
                      className={`py-2 px-2 rounded-lg text-[11px] font-btn uppercase transition-all ${
                        formData.time === slot
                          ? 'bg-[#C89B62] text-white font-bold'
                          : isDark
                          ? 'bg-[#18100E] text-gray-300 border border-white/5 hover:border-[#C89B62]'
                          : 'bg-white text-gray-700 border border-gray-200 hover:border-[#C89B62]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Seating Preference */}
              <div>
                <label className="text-xs font-btn uppercase tracking-wider block mb-1.5 font-semibold text-[#C89B62]">
                  Seating Ambience Preference
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'rooftop', label: 'Rooftop View' },
                    { id: 'indoor', label: 'Cozy Indoor Lounge' },
                    { id: 'workspace', label: 'Workspace Booth' },
                    { id: 'sports_lounge', label: 'Sports Match Section' },
                  ].map((seat) => (
                    <button
                      key={seat.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, seating: seat.id as any })}
                      className={`py-2 px-3 rounded-xl text-xs font-btn uppercase text-left transition-all ${
                        formData.seating === seat.id
                          ? 'bg-[#C89B62] text-white font-semibold'
                          : isDark
                          ? 'bg-[#18100E] text-gray-300 border border-white/5'
                          : 'bg-white text-gray-700 border border-gray-200'
                      }`}
                    >
                      {seat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="text-xs font-btn uppercase tracking-wider block mb-1.5 font-semibold text-[#C89B62]">
                  Special Occasion or Dietary Preferences
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Anniversary dinner, birthday candle dessert, Jain food requirement..."
                  value={formData.specialRequest}
                  onChange={(e) => setFormData({ ...formData, specialRequest: e.target.value })}
                  className={`w-full px-4 py-2 rounded-xl text-xs font-sans-body border outline-none ${
                    isDark ? 'bg-[#18100E] border-white/10 text-white' : 'bg-white border-gray-300'
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#C89B62] hover:bg-[#b0844f] text-white text-xs font-btn font-bold uppercase tracking-widest shadow-xl shadow-[#C89B62]/20 transition-all mt-4"
              >
                Confirm Reservation
              </button>
            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="text-center py-6 animate-fade-in">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
              <CheckCircle size={36} />
            </div>

            <span className="text-xs font-btn uppercase text-[#C89B62] tracking-widest block mb-1">
              Reservation Confirmed!
            </span>
            <h3 className="font-serif-heading text-3xl font-bold mb-2">We Look Forward to Hosting You</h3>
            <p className="text-xs font-sans-body text-gray-400 font-light mb-6">
              Your table reference is <strong className="text-[#C89B62] font-stats">{bookingRef}</strong>.
            </p>

            <div className={`p-4 rounded-2xl mb-6 text-left text-xs font-sans-body space-y-2 border ${
              isDark ? 'bg-[#18100E] border-white/10' : 'bg-white border-gray-200'
            }`}>
              <div><strong>Guest Name:</strong> {formData.name}</div>
              <div><strong>Party Size:</strong> {formData.guests} Guests</div>
              <div><strong>Date & Time:</strong> {formData.date} at {formData.time}</div>
              <div><strong>Ambience:</strong> {formData.seating.toUpperCase()}</div>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/919876543210?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-btn uppercase font-bold tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageSquare size={16} />
                <span>Send Booking Slip via WhatsApp</span>
              </a>

              <button
                onClick={resetAndClose}
                className="w-full py-2.5 rounded-xl border border-white/20 text-xs font-btn uppercase tracking-wider text-gray-300"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
