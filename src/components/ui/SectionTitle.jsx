import React from 'react';

const SectionTitle = ({
  title,
  subtitle,
  light = true,
  centered = true,
  className = '',
}) => {
  return (
    <div
      className={`animate-fade-in-up opacity-0 [animation-fill-mode:forwards] ${
        centered ? 'text-center' : 'text-left'
      } ${className}`}
    >
      <h2
        className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? 'text-gold-gradient' : 'text-dark-900'
        }`}
      >
        {title}
      </h2>
      
      {/* Ornamental Divider */}
      <div
        className={`flex items-center mt-4 mb-6 ${
          centered ? 'justify-center' : 'justify-start'
        }`}
      >
        <div className="h-[2px] w-12 bg-gradient-to-r from-transparent to-gold-500"></div>
        <div className="w-2 h-2 rotate-45 bg-gold-400 mx-2 shadow-[0_0_8px_rgba(250,204,21,0.6)]"></div>
        <div className="h-[2px] w-12 bg-gradient-to-l from-transparent to-gold-500"></div>
      </div>

      {subtitle && (
        <p
          className={`text-base md:text-lg mt-4 ${
            centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          } ${light ? 'text-dark-200' : 'text-dark-500'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
