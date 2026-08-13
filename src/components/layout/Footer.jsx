import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';
import { InstagramIcon, FacebookIcon, YoutubeIcon, TiktokIcon } from '../ui/Icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const getTruncatedDescription = () => {
    if (!siteConfig.description) return '';
    return siteConfig.description.length > 100 
      ? siteConfig.description.substring(0, 100) + '...'
      : siteConfig.description;
  };

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Sejarah', path: '/sejarah' },
    { name: 'Pengurus', path: '/pengurus' },
    { name: 'Galeri', path: '/galeri' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    <footer className="bg-slate-100/50 dark:bg-dark-900/50 border-t border-black/20 dark:border-white/5 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Col 1: About */}
          <div>
            <Link to="/" className="inline-block mb-4">
              {siteConfig.logoUrl ? (
                <img src={siteConfig.logoUrl} alt={siteConfig.name} className="h-12 md:h-14 w-auto object-contain rounded-full shadow-sm" />
              ) : (
                <span className="font-heading text-gold-gradient text-2xl md:text-3xl font-bold">
                  {siteConfig.name}
                </span>
              )}
            </Link>
            <p className="text-slate-600 dark:text-dark-300 text-sm leading-relaxed">
              {getTruncatedDescription()}
            </p>
          </div>

          {/* Col 2: Navigasi */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-6">Navigasi</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-slate-600 dark:text-dark-300 hover:text-gold-500 dark:hover:text-gold-400 text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Kontak */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-6">Kontak</h3>
            <ul className="space-y-4">
              {siteConfig.kontak?.alamat && (
                <li className="flex items-start gap-3">
                  <span className="text-gold-500 dark:text-gold-400 mt-1">📍</span>
                  <span className="text-slate-600 dark:text-dark-300 text-sm leading-relaxed">
                    {siteConfig.kontak.alamat}
                  </span>
                </li>
              )}
              {siteConfig.kontak?.telepon && (
                <li className="flex items-center gap-3">
                  <span className="text-gold-500 dark:text-gold-400">📞</span>
                  <span className="text-slate-600 dark:text-dark-300 text-sm">
                    {siteConfig.kontak.telepon}
                  </span>
                </li>
              )}
              {siteConfig.kontak?.email && (
                <li className="flex items-center gap-3">
                  <span className="text-gold-500 dark:text-gold-400">✉️</span>
                  <span className="text-slate-600 dark:text-dark-300 text-sm break-all">
                    {siteConfig.kontak.email}
                  </span>
                </li>
              )}
            </ul>
          </div>

          {/* Col 4: Ikuti Kami */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-6">Ikuti Kami</h3>
            <div className="flex flex-wrap gap-4">
              {siteConfig.socialMedia?.instagram && (
                <a
                  href={siteConfig.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full w-14 h-14 glass hover:scale-110 hover:bg-gold-500/20 dark:hover:bg-gold-400/20 flex items-center justify-center transition-all shadow-lg text-slate-600 dark:text-dark-200 hover:text-gold-500 dark:hover:text-gold-400"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-6 h-6" />
                </a>
              )}
              {siteConfig.socialMedia?.facebook && (
                <a
                  href={siteConfig.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full w-14 h-14 glass hover:scale-110 hover:bg-gold-500/20 dark:hover:bg-gold-400/20 flex items-center justify-center transition-all shadow-lg text-slate-600 dark:text-dark-200 hover:text-gold-500 dark:hover:text-gold-400"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-6 h-6" />
                </a>
              )}
              {siteConfig.socialMedia?.youtube && (
                <a
                  href={siteConfig.socialMedia.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full w-14 h-14 glass hover:scale-110 hover:bg-gold-500/20 dark:hover:bg-gold-400/20 flex items-center justify-center transition-all shadow-lg text-slate-600 dark:text-dark-200 hover:text-gold-500 dark:hover:text-gold-400"
                  aria-label="YouTube"
                >
                  <YoutubeIcon className="w-6 h-6" />
                </a>
              )}
              {siteConfig.socialMedia?.tiktok && (
                <a
                  href={siteConfig.socialMedia.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full w-14 h-14 glass hover:scale-110 hover:bg-gold-500/20 dark:hover:bg-gold-400/20 flex items-center justify-center transition-all shadow-lg text-slate-600 dark:text-dark-200 hover:text-gold-500 dark:hover:text-gold-400"
                  aria-label="TikTok"
                >
                  <TiktokIcon className="w-6 h-6" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-black/20 dark:border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-slate-500 dark:text-dark-400 text-sm">
            © {currentYear} {siteConfig.name}. Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-slate-500 dark:text-dark-400 text-sm">
              Dibuat dengan ❤️ untuk pelestarian budaya
            </p>
            <Link to="/admin" className="text-slate-400 dark:text-dark-500 hover:text-gold-500 dark:hover:text-gold-400 text-sm transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
