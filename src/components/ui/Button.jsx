import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  ...rest
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 transition-all duration-300 font-medium active:scale-95';
  
  const variants = {
    primary: 'bg-gradient-to-r from-gold-400 to-gold-600 text-dark-950 font-semibold hover:from-gold-300 hover:to-gold-500 shadow-lg shadow-gold-400/20',
    secondary: 'bg-gradient-to-r from-crimson-500 to-crimson-700 text-white hover:from-crimson-400 hover:to-crimson-600 shadow-lg shadow-crimson-500/20',
    outline: 'border-2 border-gold-400 text-gold-400 hover:bg-gold-400/10',
    ghost: 'text-gold-400 hover:bg-white/5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-lg',
    md: 'px-6 py-3 text-base rounded-xl',
    lg: 'px-8 py-4 text-lg rounded-xl',
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    // If it's an external link
    if (href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) {
      return (
        <a href={href} className={combinedClasses} {...rest}>
          {children}
        </a>
      );
    }
    // Internal routing link
    return (
      <Link to={href} className={combinedClasses} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...rest}>
      {children}
    </button>
  );
};

export default Button;
