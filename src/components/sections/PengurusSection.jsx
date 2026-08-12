import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { API_BASE_URL } from '../../utils/api';
import { useEffect, useRef } from 'react';

const PengurusSection = ({ limit, hideHeader }) => {
  const { pengurus } = useData();
  const displayedPengurus = limit ? pengurus.slice(0, Math.max(limit, 6)) : pengurus;
  
  const scrollRef = useRef(null);
  const isSlider = !!limit;

  useEffect(() => {
    if (!isSlider || displayedPengurus.length <= 1) return;
    
    const timer = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Scroll by approx one card width
          const cardWidth = scrollRef.current.firstElementChild?.clientWidth || 300;
          scrollRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' }); // 24 is gap-6
        }
      }
    }, 3500);
    
    return () => clearInterval(timer);
  }, [isSlider, displayedPengurus.length]);

  return (
    <section className="section-padding relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        {!hideHeader && (
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gold-gradient">
              Struktur Pengurus
            </h2>
            <div className="ornament-line mt-4 mb-4">
              <span className="text-gold-400 text-sm animate-pulse">✦</span>
            </div>
            <p className="text-slate-600 dark:text-dark-300">Para pemimpin yang berdedikasi untuk kemajuan PAKSI</p>
          </div>
        )}

        {/* List Content */}
        {isSlider ? (
          <div 
            ref={scrollRef}
            className="flex gap-6 mt-16 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 pt-4 -mx-4 px-4 sm:mx-0 sm:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {displayedPengurus.map((person, idx) => (
              <div 
                key={person.id} 
                className="glass-card rounded-2xl p-6 text-center group cursor-default shrink-0 snap-center w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
              >
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden bg-slate-200 dark:bg-dark-900 border-2 border-gold-400/30 flex items-center justify-center text-slate-800 dark:text-white mb-4 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
                  {person.image_url ? (
                    <img src={API_BASE_URL + person.image_url} alt={person.nama} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl opacity-50">👤</span>
                  )}
                </div>
                <h3 className="text-slate-900 dark:text-white font-semibold text-lg">{person.nama}</h3>
                <p className="text-gold-600 dark:text-gold-400 text-sm font-medium mt-1">{person.jabatan}</p>
                <p className="text-slate-500 dark:text-dark-400 text-xs mt-1">{person.periode}</p>
                <div className="w-12 h-0.5 bg-gold-400/30 mx-auto my-3"></div>
                <p className="text-slate-600 dark:text-dark-300 text-sm leading-relaxed line-clamp-3">
                  {person.deskripsi}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-16">
          {displayedPengurus.map((person, idx) => (
            <div 
              key={person.id} 
              className="glass-card rounded-2xl p-6 text-center group cursor-default opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
            >
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden bg-slate-200 dark:bg-dark-900 border-2 border-gold-400/30 flex items-center justify-center text-slate-800 dark:text-white mb-4 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
                {person.image_url ? (
                  <img src={API_BASE_URL + person.image_url} alt={person.nama} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl opacity-50">👤</span>
                )}
              </div>
              <h3 className="text-slate-900 dark:text-white font-semibold text-lg">{person.nama}</h3>
              <p className="text-gold-600 dark:text-gold-400 text-sm font-medium mt-1">{person.jabatan}</p>
              <p className="text-slate-500 dark:text-dark-400 text-xs mt-1">{person.periode}</p>
              <div className="w-12 h-0.5 bg-gold-400/30 mx-auto my-3"></div>
              <p className="text-slate-600 dark:text-dark-300 text-sm leading-relaxed">
                {person.deskripsi}
              </p>
            </div>
          ))}
        </div>
        )}

        {/* Footer Link */}
        {limit && (
          <div className="text-center mt-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <Link 
              to="/pengurus"
              className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 font-medium transition-colors group"
            >
              Lihat Semua Pengurus 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};

export default PengurusSection;
