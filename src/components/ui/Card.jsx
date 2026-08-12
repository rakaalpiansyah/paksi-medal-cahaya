import React from 'react';

const Card = ({ children, className = '', hover = true, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`glass-card rounded-2xl p-6 md:p-8 ${
        hover
          ? 'transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-gold-500/10'
          : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
