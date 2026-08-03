import React from 'react';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook, MessageSquare, Calendar } from 'lucide-react';

interface ContactSectionProps {
  isDark: boolean;
  onOpenReservation: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ isDark, onOpenReservation }) => {
  return (
    <section id="contact" className={`py-24 transition-colors duration-300 ${isDark ? 'bg-[#18100E] text-white' : 'bg-[#F8F3ED] text-[#222222]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-btn tracking-[0.25em] uppercase text-[#C89B62] font-semibold block mb-3">
            Visit & Connect
          </span>
          <h2 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Locate Cliff Cafe
          </h2>
          <p className={`font-sans-body text-sm font-light ${isDark ? 'text-gray-300' : 'text-[#4A342E]'}`}>
            Conveniently located on 100 Feet Road in Madhapur, Hyderabad.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Information Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className={`p-8 rounded-3xl border shadow-lg ${
              isDark ? 'bg-[#231815] border-white/10' : 'bg-[#EFE7DD] border-[#4A342E]/10'
            }`}>
              <h3 className="font-serif-heading text-2xl font-bold mb-6 text-[#C89B62]">
                Contact Information
              </h3>

              <div className="space-y-6 text-sm font-sans-body">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#C89B62]/20 text-[#C89B62] flex items-center justify-center shrink-0 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif-heading font-bold text-lg mb-1">Address</h4>
                    <p className={`text-xs font-light leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      5th Floor, Krishna Tower, 100 Feet Road, Madhapur, Hyderabad, Telangana 500081
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#C89B62]/20 text-[#C89B62] flex items-center justify-center shrink-0 mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif-heading font-bold text-lg mb-1">Phone & Reservations</h4>
                    <p className={`text-xs font-light ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      +91 98765 43210 / +91 040 2345 6789
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#C89B62]/20 text-[#C89B62] flex items-center justify-center shrink-0 mt-1">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif-heading font-bold text-lg mb-1">Operating Hours</h4>
                    <p className={`text-xs font-light ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Monday – Sunday: <strong>11:00 AM – 3:00 AM</strong> (Open 7 Days)
                    </p>
                  </div>
                </div>
              </div>

              {/* Social & Action Links */}
              <div className="mt-8 pt-6 border-t border-[#C89B62]/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#C89B62]/15 text-[#C89B62] flex items-center justify-center hover:bg-[#C89B62] hover:text-white transition-all"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#C89B62]/15 text-[#C89B62] flex items-center justify-center hover:bg-[#C89B62] hover:text-white transition-all"
                  >
                    <Facebook size={18} />
                  </a>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#C89B62]/15 text-[#C89B62] flex items-center justify-center hover:bg-[#C89B62] hover:text-white transition-all"
                  >
                    <MessageSquare size={18} />
                  </a>
                </div>

                <button
                  onClick={onOpenReservation}
                  className="px-5 py-2.5 rounded-full bg-[#C89B62] text-white text-xs font-btn uppercase font-semibold tracking-wider flex items-center gap-2"
                >
                  <Calendar size={14} />
                  <span>Reserve Table</span>
                </button>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-white/10 shadow-2xl min-h-[400px]">
            <iframe
              title="Cliff Cafe Madhapur Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.280145293297!2d78.3888323!3d17.4462214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9158f201b205%3A0x1111111111111111!2sMadhapur%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
