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
        <div className="relative z-10 px-6">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-gold-gradient">
            Sejarah PAKSI
          </h1>
          <p className="text-dark-200 mt-4 text-lg max-w-2xl mx-auto">
            Perjalanan panjang melestarikan pencak silat nusantara
          </p>
        </div>
      </section>
      <SejarahSection hideHeader={true} />
    </div>
  );
};

export default SejarahPage;
