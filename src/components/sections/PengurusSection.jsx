import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { API_BASE_URL } from '../../utils/api';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FloatingOrbs, FloatingShapes, SectionDivider } from '../ui/Ornaments';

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
          const cardWidth = scrollRef.current.firstElementChild?.clientWidth || 300;
          scrollRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
        }
      }
    }, 4000);
    
    return () => clearInterval(timer);
  }, [isSlider, displayedPengurus.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="section-padding relative overflow-visible bg-slate-50 dark:bg-dark-950">
      
      {/* Background Decor */}
      <FloatingOrbs />
      <FloatingShapes />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        {!hideHeader && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-500 dark:from-white dark:to-slate-400 drop-shadow-sm">
              Struktur Pengurus
            </h2>
            <SectionDivider />
            <p className="text-slate-600 dark:text-dark-300 text-lg font-light mt-4">Para pemimpin yang berdedikasi untuk kemajuan PAKSI</p>
          </motion.div>
        )}

        {/* List Content */}
        {isSlider ? (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            ref={scrollRef}
            className="flex gap-6 mt-16 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-12 pt-6 -mx-4 px-4 sm:mx-0 sm:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {displayedPengurus.map((person, idx) => (
              <motion.div 
                key={person.id} 
                whileHover={{ y: -10 }}
                className="relative p-[1px] rounded-[2rem] bg-gradient-to-b from-white/40 to-white/10 dark:from-white/10 dark:to-transparent shrink-0 snap-center w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)] shadow-lg hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-300 group"
              >
                <div className="glass-card rounded-[2rem] p-8 text-center h-full backdrop-blur-md bg-white/70 dark:bg-dark-900/80">
                  <div className="w-28 h-28 mx-auto rounded-full p-1 bg-gradient-to-tr from-gold-600 via-gold-400 to-yellow-300 mb-6 group-hover:rotate-6 transition-transform duration-500 shadow-xl">
                    <div className="w-full h-full rounded-full overflow-hidden bg-slate-200 dark:bg-dark-950 flex items-center justify-center">
                      {person.image_url ? (
                        <img src={API_BASE_URL + person.image_url} alt={person.nama} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                      ) : (
                        <span className="text-4xl opacity-50">👤</span>
                      )}
                    </div>
                  </div>
                  <h3 className="text-slate-900 dark:text-white font-bold text-xl mb-1">{person.nama}</h3>
                  <p className="text-gold-600 dark:text-gold-400 font-semibold tracking-wide uppercase text-xs mb-2">{person.jabatan}</p>
                  <p className="inline-block px-3 py-1 rounded-full bg-slate-100 dark:bg-dark-800 text-slate-500 dark:text-dark-300 text-xs font-medium mb-4">{person.periode}</p>
                  <p className="text-slate-600 dark:text-dark-300 text-sm leading-relaxed line-clamp-3 font-medium">
                    {person.deskripsi}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-16"
          >
            {displayedPengurus.map((person, idx) => (
              <motion.div 
                variants={cardVariants}
                key={person.id} 
                whileHover={{ y: -10 }}
                className="relative p-[1px] rounded-[2rem] bg-gradient-to-b from-white/40 to-white/10 dark:from-white/10 dark:to-transparent shadow-lg hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-300 group"
              >
                <div className="glass-card rounded-[2rem] p-8 text-center h-full backdrop-blur-md bg-white/70 dark:bg-dark-900/80">
                  <div className="w-32 h-32 mx-auto rounded-full p-1 bg-gradient-to-tr from-gold-600 via-gold-400 to-yellow-300 mb-6 group-hover:rotate-6 transition-transform duration-500 shadow-xl">
                    <div className="w-full h-full rounded-full overflow-hidden bg-slate-200 dark:bg-dark-950 flex items-center justify-center">
                      {person.image_url ? (
                        <img src={API_BASE_URL + person.image_url} alt={person.nama} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                      ) : (
                        <span className="text-4xl opacity-50">👤</span>
                      )}
                    </div>
                  </div>
                  <h3 className="text-slate-900 dark:text-white font-bold text-xl mb-1">{person.nama}</h3>
                  <p className="text-gold-600 dark:text-gold-400 font-semibold tracking-wide uppercase text-xs mb-2">{person.jabatan}</p>
                  <p className="inline-block px-3 py-1 rounded-full bg-slate-100 dark:bg-dark-800 text-slate-500 dark:text-dark-300 text-xs font-medium mb-5">{person.periode}</p>
                  <p className="text-slate-600 dark:text-dark-300 text-sm leading-relaxed font-medium">
                    {person.deskripsi}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Footer Link */}
        {limit && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-8"
          >
            <Link 
              to="/pengurus"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
            >
              Lihat Semua Pengurus 
              <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </Link>
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default PengurusSection;
