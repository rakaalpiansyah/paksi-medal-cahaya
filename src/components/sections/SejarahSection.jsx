import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';

const SejarahSection = ({ limit, hideHeader }) => {
  const { sejarah } = useData();
  const displayedSejarah = limit ? sejarah.slice(0, limit) : sejarah;

  return (
    <section className="section-padding bg-slate-100/50 dark:bg-dark-900/30 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        {!hideHeader && (
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gold-gradient">
              Perjalanan Sejarah
            </h2>
            <div className="ornament-line mt-4 mb-4">
              <span className="text-gold-400 text-sm animate-pulse">✦</span>
            </div>
            <p className="text-slate-600 dark:text-dark-300">Jejak langkah PAKSI dari masa ke masa</p>
          </div>
        )}

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto mt-16">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-[50%] md:-translate-x-[50%] top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-400/50 via-gold-400/20 to-transparent"></div>

          {/* Items */}
          {displayedSejarah.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={item.id} 
                className={`relative flex items-start mb-12 last:mb-0 opacity-0 animate-fade-in-up ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                style={{ animationDelay: `${0.2 * (index + 1)}s` }}
              >
                {/* Timeline Dot */}
                <div 
                  className="absolute left-6 md:left-[50%] transform -translate-x-1/2 md:-translate-x-[50%] mt-6 w-4 h-4 rounded-full bg-gold-400 border-4 border-dark-950 z-10"
                  style={{ animation: 'pulseGold 2s infinite' }}
                ></div>

                {/* Desktop Empty Space */}
                <div className="hidden md:block w-1/2 shrink-0"></div>

                {/* Content Card */}
                <div className={`w-full md:w-[45%] ml-16 md:ml-0 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="glass-card rounded-2xl p-6 relative">
                    <div className="absolute top-6 right-6 text-2xl opacity-50">{item.icon}</div>
                    <div className="text-gold-500 dark:text-gold-400 font-heading text-2xl font-bold">{item.tahun}</div>
                    <h3 className="text-slate-900 dark:text-white text-lg font-semibold mt-1 pr-8">{item.judul}</h3>
                    <p className="text-slate-600 dark:text-dark-300 text-sm mt-2 leading-relaxed">
                      {item.deskripsi}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Link */}
        {limit && (
          <div className="text-center mt-16 opacity-0 animate-fade-in-up" style={{ animationDelay: '1s' }}>
            <Link 
              to="/sejarah"
              className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 font-medium transition-colors group"
            >
              Lihat Selengkapnya 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};

export default SejarahSection;
