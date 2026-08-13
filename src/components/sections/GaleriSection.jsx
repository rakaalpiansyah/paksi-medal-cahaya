import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { API_BASE_URL } from '../../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingOrbs, FloatingShapes, SectionDivider } from '../ui/Ornaments';

const categories = ['Semua', 'Prestasi', 'Kegiatan', 'Acara', 'Lainnya'];

const GaleriSection = ({ limit, hideHeader }) => {
  const { galeri, isGaleriLoading } = useData();
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredGaleri = galeri.filter(item => 
    activeFilter === 'Semua' ? true : item.category === activeFilter
  );
  
  const displayedGaleri = limit ? filteredGaleri.slice(0, Math.max(limit, 5)) : filteredGaleri;

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="section-padding bg-slate-50 dark:bg-dark-950 transition-colors duration-300 relative overflow-visible">
      
      {/* Background Decor */}
      <FloatingOrbs />
      <FloatingShapes />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        {!hideHeader && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 drop-shadow-sm">
              Galeri & Momen
            </h2>
            <SectionDivider />
          </motion.div>
        )}

        {/* Filters */}
        {!limit && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex overflow-x-auto flex-nowrap hide-scrollbar justify-start md:justify-center gap-3 mb-10 pb-2 -mx-4 px-4 md:mx-0 md:px-0"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 cursor-pointer whitespace-nowrap shadow-sm hover:shadow-md active:scale-95 ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-dark-950 shadow-gold-500/30'
                    : 'bg-white/70 dark:bg-dark-800/70 backdrop-blur-md text-slate-600 dark:text-dark-300 hover:text-gold-600 dark:hover:text-gold-400 border border-black/5 dark:border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        )}

        {isGaleriLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-gold-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 auto-rows-[180px] sm:auto-rows-[250px]"
          >
            {displayedGaleri.map((item, idx) => {
              // Asymmetrical Grid Logic to break the boring layout
              // For mobile (col-span-2) and desktop variations
              let spanClasses = "";
              if (idx === 0) {
                spanClasses = "col-span-2 row-span-2"; // Hero image (Big square)
              } else if (idx === 3 && limit) {
                spanClasses = "col-span-2 md:col-span-1"; // Wide on mobile, normal on desktop
              } else if (idx === 4 && limit) {
                spanClasses = "col-span-2 md:col-span-2"; // Wide banner
              } else if (idx % 7 === 0) {
                spanClasses = "col-span-2 md:col-span-2 row-span-2"; // Occasional giant block
              } else if (idx % 5 === 0) {
                spanClasses = "col-span-2 md:col-span-1"; // Wide on mobile
              } else {
                spanClasses = "col-span-1 row-span-1"; // Normal square
              }

              return (
                <motion.div 
                  variants={itemVariants}
                  key={item.id} 
                  className={`group relative cursor-pointer rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-gold-500/20 transition-all duration-500 bg-slate-200 dark:bg-dark-800 border border-white/10 ${spanClasses}`}
                  onClick={() => setSelectedItem(item)}
                  whileHover={{ y: -5, scale: 0.98 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.image_url ? (
                    <img 
                      src={`${API_BASE_URL}${item.image_url}`} 
                      alt={item.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-4xl sm:text-6xl opacity-30 group-hover:scale-110 transition-transform duration-500">
                      🏆
                    </div>
                  )}
                  
                  {/* Premium Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
                  
                  {/* Content (Modern Glass Pill & Typography) */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="mb-2 sm:mb-3">
                      <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[10px] sm:text-xs uppercase tracking-widest font-extrabold backdrop-blur-md bg-white/20 text-white border border-white/30 shadow-lg">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-base sm:text-xl md:text-2xl leading-tight mb-1 drop-shadow-md line-clamp-2">{item.title}</h3>
                    {spanClasses.includes("span-2") && (
                      <p className="text-gold-400 text-xs sm:text-sm font-medium drop-shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-1">{item.recipient}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {displayedGaleri.length === 0 && !isGaleriLoading && (
          <div className="text-center text-slate-500 dark:text-dark-400 py-12 glass-card rounded-3xl">
            Belum ada foto untuk kategori ini.
          </div>
        )}

        {/* Footer Link */}
        {limit && !isGaleriLoading && galeri.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <Link 
              to="/galeri"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
            >
              Lihat Koleksi Lengkap 
              <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </Link>
          </motion.div>
        )}

      </div>

      {/* Lightbox Modal (Modernized) */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 sm:p-6 md:p-10"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="max-w-5xl w-full mx-auto bg-white/10 dark:bg-black/40 border border-white/20 backdrop-blur-2xl rounded-3xl overflow-hidden relative flex flex-col md:flex-row shadow-[0_0_50px_rgba(0,0,0,0.5)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md text-white border border-white/20 hover:bg-gold-500 hover:border-gold-400 hover:text-dark-950 transition-all duration-300"
                onClick={() => setSelectedItem(null)}
              >
                ✕
              </button>
              
              {/* Image side */}
              <div className="w-full md:w-3/5 bg-black/50 flex items-center justify-center min-h-[350px] md:min-h-[500px] relative overflow-hidden p-6">
                <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/10 to-transparent"></div>
                {selectedItem.image_url ? (
                  <motion.img 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    src={`${API_BASE_URL}${selectedItem.image_url}`} 
                    alt={selectedItem.title} 
                    className="w-full h-full object-contain drop-shadow-2xl z-10"
                  />
                ) : (
                  <div className="text-8xl opacity-30 z-10">🏆</div>
                )}
              </div>
              
              {/* Info side */}
              <div className="w-full md:w-2/5 p-6 sm:p-8 flex flex-col justify-center bg-gradient-to-b from-white/95 to-white/90 dark:from-dark-900/95 dark:to-dark-950/95">
                <div className="mb-6">
                  <span className="inline-block px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-extrabold mb-4 bg-gold-500/20 text-gold-700 dark:text-gold-400 border border-gold-500/30">
                    Kategori {selectedItem.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white font-heading leading-tight mb-2">
                    {selectedItem.title}
                  </h3>
                </div>
                
                <div className="space-y-5 border-t border-slate-200 dark:border-white/10 pt-6">
                  <div>
                    <p className="text-slate-400 dark:text-dark-400 text-[10px] font-bold uppercase tracking-widest mb-1">Penerima / Keterangan</p>
                    <p className="text-gold-600 dark:text-gold-400 font-bold text-lg">{selectedItem.recipient}</p>
                  </div>
                  
                  <div>
                    <p className="text-slate-400 dark:text-dark-400 text-[10px] font-bold uppercase tracking-widest mb-1">Tanggal Kegiatan</p>
                    <p className="text-slate-800 dark:text-white font-medium">{selectedItem.date_won}</p>
                  </div>
                  
                  {selectedItem.description && (
                    <div className="pt-2">
                      <p className="text-slate-400 dark:text-dark-400 text-[10px] font-bold uppercase tracking-widest mb-2">Deskripsi Lengkap</p>
                      <p className="text-slate-600 dark:text-dark-300 text-sm leading-relaxed font-medium">
                        {selectedItem.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default GaleriSection;
