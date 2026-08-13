import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Sejarah', path: '/sejarah' },
    { name: 'Pengurus', path: '/pengurus' },
    { name: 'Galeri', path: '/galeri' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-[100] transition-all duration-300 h-20 border-b ${
          scrolled && !mobileMenuOpen
            ? 'bg-white dark:bg-dark-950 border-black/10 dark:border-white/10 shadow-md'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="w-full px-6 sm:px-16 lg:px-24 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 z-50">
            {siteConfig.logoUrl ? (
              <img src={siteConfig.logoUrl} alt={siteConfig.name} className="h-10 md:h-12 w-auto object-contain rounded-full shadow-sm" />
            ) : (
              <span className="font-heading text-2xl md:text-3xl font-bold text-gold-gradient">
                {siteConfig.name}
              </span>
            )}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium uppercase tracking-wider transition-colors relative pb-1 group ${
                    isActive
                      ? 'text-gold-500 dark:text-gold-400'
                      : 'text-slate-600 dark:text-dark-200 hover:text-gold-500 dark:hover:text-gold-400'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {/* Indicator */}
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold-500 dark:bg-gold-400 transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                      }`}
                    ></span>
                  </>
                )}
              </NavLink>
            ))}
            
            <button 
              onClick={toggleTheme} 
              className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-200 dark:bg-dark-800 text-slate-700 dark:text-gold-400 hover:bg-slate-300 dark:hover:bg-dark-700 transition-colors shadow-inner"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={toggleMenu}
            className="md:hidden z-50 flex flex-col justify-center items-center w-8 h-8 focus:outline-none"
          >
            <span
              className={`bg-gold-400 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                mobileMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'
              }`}
            ></span>
            <span
              className={`bg-gold-400 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${
                mobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            ></span>
            <span
              className={`bg-gold-400 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'
              }`}
            ></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay (Moved outside of nav to fix containing block jump bug) */}
      <div
        className={`fixed inset-0 backdrop-blur-xl bg-slate-50/95 dark:bg-dark-950/95 flex flex-col items-center justify-center transition-all duration-500 z-[90] md:hidden ${
          mobileMenuOpen
            ? 'opacity-100 visible pointer-events-auto translate-y-0'
            : 'opacity-0 invisible pointer-events-none -translate-y-10'
        }`}
      >
        <div className="flex flex-col items-center gap-8 text-center">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `text-2xl font-heading font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-gold-gradient'
                    : 'text-slate-700 dark:text-dark-200 hover:text-gold-500 dark:hover:text-gold-400'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          
          <button 
            onClick={toggleTheme} 
            className="mt-4 px-6 py-3 rounded-full flex items-center justify-center gap-3 bg-slate-200 dark:bg-dark-800 text-slate-800 dark:text-gold-400 shadow-inner transition-colors"
          >
            <span>{theme === 'dark' ? '☀️ Mode Terang' : '🌙 Mode Gelap'}</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
