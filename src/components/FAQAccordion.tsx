import React, { useState } from 'react';
import { FAQS } from '../data/cafeData';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQAccordionProps {
  isDark: boolean;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ isDark }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`py-24 transition-colors duration-300 ${isDark ? 'bg-[#231815] text-white' : 'bg-[#EFE7DD] text-[#222222]'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-btn tracking-[0.25em] uppercase text-[#C89B62] font-semibold block mb-3">
            Got Questions?
          </span>
          <h2 className="font-serif-heading text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className={`font-sans-body text-sm font-light ${isDark ? 'text-gray-300' : 'text-[#4A342E]'}`}>
            Everything you need to know about dining, reservations, and workspace setup at Cliff Cafe Madhapur.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all border ${
                  isDark
                    ? 'bg-[#18100E] border-white/10 hover:border-[#C89B62]'
                    : 'bg-[#F8F3ED] border-gray-200 hover:border-[#C89B62]'
                }`}
              >
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-serif-heading font-bold text-lg sm:text-xl">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-[#C89B62]/15 text-[#C89B62] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#C89B62] text-white' : ''
                    }`}
                  >
                    <ChevronDown size={18} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-xs sm:text-sm font-sans-body font-light leading-relaxed text-gray-400 animate-fade-in border-t border-white/5 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
