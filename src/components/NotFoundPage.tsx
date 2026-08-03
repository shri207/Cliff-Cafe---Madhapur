import React from 'react';
import { CliffLogo } from './CliffLogo';
import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  onBackHome: () => void;
  isDark: boolean;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onBackHome, isDark }) => {
  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-6 text-center ${
      isDark ? 'bg-[#18100E] text-white' : 'bg-[#F8F3ED] text-[#222222]'
    }`}>
      <CliffLogo variant={isDark ? 'gold' : 'dark'} size="xl" className="mb-8" />

      <span className="font-stats font-bold text-6xl text-[#C89B62] mb-2">404</span>
      <h1 className="font-serif-heading text-4xl sm:text-5xl font-bold mb-4">
        Page Lost in the Clouds
      </h1>
      <p className="font-sans-body text-sm font-light text-gray-400 max-w-md mb-8">
        The page you are looking for doesn't exist or has moved. Return to the Cliff Cafe homepage to explore our menu and reserve a table.
      </p>

      <button
        onClick={onBackHome}
        className="px-8 py-3.5 rounded-full bg-[#C89B62] text-white text-xs font-btn uppercase font-semibold tracking-wider flex items-center gap-2 shadow-lg"
      >
        <ArrowLeft size={16} />
        <span>Return to Cliff Cafe</span>
      </button>
    </div>
  );
};
