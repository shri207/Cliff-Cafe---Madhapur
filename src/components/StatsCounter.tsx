import React from 'react';

interface StatsCounterProps {
  isDark: boolean;
}

export const StatsCounter: React.FC<StatsCounterProps> = ({ isDark }) => {
  const stats = [
    { label: 'Google Rating', value: '4.7 ★', sub: '550+ Verified Reviews' },
    { label: 'Gourmet Items', value: '50+', sub: 'Pizzas, Wings, Shakes' },
    { label: 'Happy Guests Served', value: '100K+', sub: 'Since Opening' },
    { label: 'Late Night Dining', value: '3 AM', sub: 'Open 7 Days a Week' },
  ];

  return (
    <section className={`py-16 transition-colors duration-300 border-y ${
      isDark
        ? 'bg-[#18100E] border-[#C89B62]/20 text-white'
        : 'bg-[#F8F3ED] border-[#4A342E]/10 text-[#222222]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-[#C89B62]/20">
          {stats.map((stat, idx) => (
            <div key={idx} className={`pt-6 md:pt-0 ${idx !== 0 ? 'md:pl-8' : ''}`}>
              <div className="font-stats font-bold text-4xl sm:text-5xl text-[#C89B62] mb-2 tracking-tight">
                {stat.value}
              </div>
              <div className="font-serif-heading font-semibold text-lg sm:text-xl mb-1">
                {stat.label}
              </div>
              <div className={`text-xs font-sans-body ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
