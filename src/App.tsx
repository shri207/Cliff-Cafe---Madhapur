import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SignatureDishes } from './components/SignatureDishes';
import { InteractiveMenu } from './components/InteractiveMenu';
import { CoffeeExperience } from './components/CoffeeExperience';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GallerySection } from './components/GallerySection';
import { FootballNights } from './components/FootballNights';
import { StatsCounter } from './components/StatsCounter';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { ReservationCTA } from './components/ReservationCTA';
import { SeasonalPromotions } from './components/SeasonalPromotions';
import { FAQAccordion } from './components/FAQAccordion';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { ReservationModal } from './components/ReservationModal';
import { LoadingScreen } from './components/LoadingScreen';
import { AmbientAudio } from './components/AmbientAudio';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(true); // Default to luxurious dark warm atmosphere
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  useEffect(() => {
    // Apply dark class to root document if isDark is true
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  if (isLoading) {
    return <LoadingScreen onFinished={() => setIsLoading(false)} />;
  }

  return (
    <div className={`min-h-screen font-sans-body transition-colors duration-300 ${
      isDark ? 'bg-[#18100E] text-white' : 'bg-[#F8F3ED] text-[#222222]'
    }`}>
      {/* Ambient Audio Synthesizer */}
      <AmbientAudio isPlaying={isAudioPlaying} />

      {/* Header / Navbar */}
      <Navbar
        onOpenReservation={() => setIsReservationOpen(true)}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={() => setIsAudioPlaying(!isAudioPlaying)}
      />

      {/* Main Sections */}
      <main>
        {/* Full-Screen Hero */}
        <Hero onOpenReservation={() => setIsReservationOpen(true)} />

        {/* Brand Story & Atmosphere */}
        <About isDark={isDark} />

        {/* Signature Dishes Highlights */}
        <SignatureDishes
          isDark={isDark}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* Full Interactive Food & Coffee Menu */}
        <InteractiveMenu
          isDark={isDark}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* Specialty Coffee Craft & Steam */}
        <CoffeeExperience onOpenReservation={() => setIsReservationOpen(true)} />

        {/* Why Choose Cliff Cafe */}
        <WhyChooseUs isDark={isDark} />

        {/* Pinterest Masonry Gallery & Lightbox */}
        <GallerySection isDark={isDark} />

        {/* Live Football Screening Nights */}
        <FootballNights onOpenReservation={() => setIsReservationOpen(true)} />

        {/* Animated Statistics */}
        <StatsCounter isDark={isDark} />

        {/* Testimonials & Ratings */}
        <ReviewsCarousel isDark={isDark} />

        {/* Seasonal Offer Banner */}
        <SeasonalPromotions
          isDark={isDark}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* Reservation Call To Action */}
        <ReservationCTA onOpenReservation={() => setIsReservationOpen(true)} />

        {/* FAQ Accordion */}
        <FAQAccordion isDark={isDark} />

        {/* Location Map, Address & Contact */}
        <ContactSection
          isDark={isDark}
          onOpenReservation={() => setIsReservationOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Bar */}
      <StickyMobileBar onOpenReservation={() => setIsReservationOpen(true)} />

      {/* Table Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        isDark={isDark}
      />
    </div>
  );
}
