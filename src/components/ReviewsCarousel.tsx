import React, { useState, useEffect } from 'react';
import { REVIEWS } from '../data/cafeData';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

interface ReviewsCarouselProps {
  isDark: boolean;
}

export const ReviewsCarousel: React.FC<ReviewsCarouselProps> = ({ isDark }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  return (
    <section id="reviews" className={`py-24 transition-colors duration-300 ${isDark ? 'bg-[#231815] text-white' : 'bg-[#EFE7DD] text-[#222222]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C89B62]/20 text-[#C89B62] text-xs font-btn tracking-widest uppercase mb-3">
            <div className="flex text-[#C89B62]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#C89B62]" />
              ))}
            </div>
            <span className="font-bold ml-1">4.7 ★ on Google</span>
          </div>

          <h2 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Guest Testimonials
          </h2>
          <p className={`font-sans-body text-sm font-light ${isDark ? 'text-gray-300' : 'text-[#4A342E]'}`}>
            Read authentic experiences from coffee connoisseurs, late-night diners, and regular guests.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Main Card */}
          <div className={`p-8 sm:p-12 rounded-3xl transition-all duration-500 shadow-2xl relative border ${
            isDark
              ? 'bg-[#18100E] border-[#C89B62]/30'
              : 'bg-[#F8F3ED] border-[#4A342E]/10'
          }`}>
            <Quote className="absolute top-6 right-8 w-16 h-16 text-[#C89B62]/15 pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
              {/* Customer Avatar */}
              <div className="relative shrink-0">
                <img
                  src={REVIEWS[currentIndex].avatar}
                  alt={REVIEWS[currentIndex].author}
                  className="w-20 h-20 rounded-full object-cover border-4 border-[#C89B62]"
                  referrerPolicy="no-referrer"
                />
                {REVIEWS[currentIndex].verified && (
                  <div className="absolute bottom-0 right-0 bg-emerald-600 text-white rounded-full p-1" title="Verified Guest">
                    <CheckCircle size={14} />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                {/* Rating Stars */}
                <div className="flex justify-center md:justify-start gap-1 text-[#C89B62] mb-4">
                  {[...Array(REVIEWS[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#C89B62]" />
                  ))}
                </div>

                <p className={`font-serif-heading text-xl sm:text-2xl font-light italic leading-relaxed mb-6 ${
                  isDark ? 'text-gray-200' : 'text-[#222222]'
                }`}>
                  "{REVIEWS[currentIndex].comment}"
                </p>

                <div className="flex flex-col md:flex-row md:items-center justify-between border-t border-[#C89B62]/20 pt-4 gap-2">
                  <div>
                    <h4 className="font-serif-heading text-xl font-bold">
                      {REVIEWS[currentIndex].author}
                    </h4>
                    <span className="text-xs font-sans-body text-[#C89B62]">
                      {REVIEWS[currentIndex].role}
                    </span>
                  </div>

                  <span className={`text-xs font-sans-body ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    Verified {REVIEWS[currentIndex].source} Review • {REVIEWS[currentIndex].date}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className={`p-3 rounded-full transition-all ${
                isDark
                  ? 'bg-[#18100E] text-white hover:bg-[#C89B62]'
                  : 'bg-[#F8F3ED] text-[#222222] hover:bg-[#C89B62] hover:text-white'
              }`}
              aria-label="Previous Review"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? 'w-8 bg-[#C89B62]' : 'w-2.5 bg-[#C89B62]/30'
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className={`p-3 rounded-full transition-all ${
                isDark
                  ? 'bg-[#18100E] text-white hover:bg-[#C89B62]'
                  : 'bg-[#F8F3ED] text-[#222222] hover:bg-[#C89B62] hover:text-white'
              }`}
              aria-label="Next Review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
