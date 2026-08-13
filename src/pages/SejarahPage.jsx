import React from 'react';
import SejarahSection from '../components/sections/SejarahSection';

const SejarahPage = () => {
  return (
    <div className="pt-20">
      <section className="relative py-24 md:py-32 text-center overflow-hidden">
        {/* Background - MUST be absolute */}
        <div className="absolute inset-0 bg-dark-900/50"></div>
        <div className="absolute inset-0 hero-pattern"></div>
        
        {/* Corner ornaments in positioned container */}
        <div className="absolute inset-6 pointer-events-none">
          <div className="corner-ornament top-left"></div>
          <div className="corner-ornament top-right"></div>
          <div className="corner-ornament bottom-left"></div>
          <div className="corner-ornament bottom-right"></div>
        </div>
        
        {/* Content - relative to appear above bg */}
        <div className="relative z-10 px-6 flex flex-col items-center justify-center min-h-[120px]">
          {/* Watermark Text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] dark:opacity-[0.05] pointer-events-none select-none -z-10">
            <span className="font-heading text-[5rem] md:text-[9rem] font-black text-slate-900 dark:text-white whitespace-nowrap tracking-wider">
              SEJARAH
            </span>
          </div>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-gold-gradient drop-shadow-[0_0_20px_rgba(200,169,81,0.3)]">
            Sejarah PAKSI
          </h1>
          
          <div className="mt-5 ornament-line">
            <span className="text-gold-500 text-xl">✦</span>
          </div>

          <p className="text-slate-700 dark:text-dark-200 mt-5 text-lg max-w-2xl mx-auto">
            Perjalanan panjang melestarikan pencak silat nusantara
          </p>
        </div>
      </section>
      <SejarahSection hideHeader={true} />
    </div>
  );
};

export default SejarahPage;
