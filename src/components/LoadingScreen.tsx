import React, { useEffect, useState } from 'react';
import { CliffLogo } from './CliffLogo';

interface LoadingScreenProps {
  onFinished: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onFinished, 400);
          return 100;
        }
        return prev + 12;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onFinished]);

  return (
    <div className="fixed inset-0 z-50 bg-[#18100E] flex flex-col items-center justify-center text-white transition-opacity duration-500">
      <div className="flex flex-col items-center animate-pulse">
        <CliffLogo variant="gold" size="xl" />
        <div className="mt-8 font-serif-heading text-[#C89B62] text-xl font-light italic tracking-wider">
          Where Great Coffee Meets Elevated Dining
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-48 h-1 bg-white/10 rounded-full mt-8 overflow-hidden">
        <div
          className="h-full bg-[#C89B62] transition-all duration-150 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="text-[10px] font-sans-body uppercase tracking-[0.3em] text-gray-500 mt-3">
        Loading Experience {progress}%
      </div>
    </div>
  );
};
