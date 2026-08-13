import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { motion } from 'framer-motion';
import { FloatingOrbs, FloatingShapes, SectionDivider } from '../ui/Ornaments';

const SejarahSection = ({ limit, hideHeader }) => {
  const { sejarah } = useData();
  const displayedSejarah = limit ? sejarah.slice(0, limit) : sejarah;

  return (
    <section className="section-padding bg-slate-100/50 dark:bg-dark-900/30 transition-colors duration-300 relative overflow-visible">
      
      {/* Background Ornaments (Modern Effects) */}
      <FloatingOrbs />
      <FloatingShapes />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        {!hideHeader && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-400 drop-shadow-sm">
              Perjalanan Sejarah
            </h2>
            <SectionDivider />
            <p className="text-slate-600 dark:text-dark-300 text-lg md:text-xl font-light mt-4">Jejak langkah PAKSI dari masa ke masa</p>
          </motion.div>
        )}

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto mt-16">
          {/* Vertical line with gradient */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-6 md:left-[50%] md:-translate-x-[50%] top-0 w-1 rounded-full bg-gradient-to-b from-gold-500 via-gold-400/50 to-transparent shadow-[0_0_15px_rgba(212,175,55,0.5)]"
          ></motion.div>

          {/* Items */}
          {displayedSejarah.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={item.id} 
                className={`relative flex items-center mb-16 md:mb-24 last:mb-0 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Timeline Dot with ripple effect */}
                <div className="absolute left-6 md:left-[50%] transform -translate-x-1/2 md:-translate-x-[50%] flex items-center justify-center z-10">
                  <div className="absolute w-8 h-8 rounded-full border-2 border-gold-400/50 animate-ping"></div>
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-gold-300 to-gold-600 border-2 border-dark-950 shadow-[0_0_10px_rgba(212,175,55,0.8)] z-10"></div>
                </div>

                {/* Desktop Empty Space */}
                <div className="hidden md:block w-1/2 shrink-0"></div>

                {/* Content Card */}
                <div className={`w-full md:w-[45%] ml-16 md:ml-0 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50, scale: 0.9 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="relative p-[1px] rounded-3xl bg-gradient-to-br from-gold-500/30 via-white/5 to-transparent shadow-xl group active:scale-95 transition-transform"
                  >
                    <div className="glass-card rounded-3xl p-6 sm:p-8 relative h-full w-full backdrop-blur-xl bg-white/60 dark:bg-dark-900/60 overflow-hidden">
                      {/* Decorative inner glow */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/10 rounded-full blur-2xl -translate-y-10 translate-x-10 group-hover:bg-gold-400/20 transition-all duration-500"></div>
                      
                      <div className="absolute top-6 right-6 text-3xl sm:text-4xl opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-300 transform rotate-12">{item.icon}</div>
                      
                      <div className="text-gold-600 dark:text-gold-400 font-heading text-2xl sm:text-3xl font-black tracking-wider drop-shadow-sm">{item.tahun}</div>
                      
                      <h3 className="text-slate-900 dark:text-white text-xl sm:text-2xl font-bold mt-2 pr-12 group-hover:text-gold-500 dark:group-hover:text-gold-300 transition-colors">{item.judul}</h3>
                      
                      <p className="text-slate-700 dark:text-dark-300 text-sm sm:text-base mt-4 leading-relaxed font-medium">
                        {item.deskripsi}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Link */}
        {limit && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-20"
          >
            <Link 
              to="/sejarah"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 text-gold-600 dark:text-gold-400 font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:-translate-y-1 group"
            >
              Jelajahi Sejarah Lengkap
              <span className="group-hover:translate-x-2 transition-transform duration-300 text-xl">→</span>
            </Link>
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default SejarahSection;
