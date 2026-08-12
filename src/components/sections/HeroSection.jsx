import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-slate-50 dark:bg-dark-950 transition-colors duration-300"></div>
      <div className="absolute inset-0 hero-pattern opacity-50 dark:opacity-100"></div>
      <div className="absolute inset-0 hero-grid"></div>

      {/* Corner Ornaments */}
      <div className="absolute inset-4 pointer-events-none hidden md:block">
        <div className="corner-ornament top-left"></div>
        <div className="corner-ornament top-right"></div>
        <div className="corner-ornament bottom-left"></div>
        <div className="corner-ornament bottom-right"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto px-4 mt-24 mb-16">


        <h1 
          className="font-heading text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight animate-shimmer"
        >
          {siteConfig.name}
        </h1>
        
        <h2 
          className="text-xl md:text-2xl text-slate-700 dark:text-dark-200 font-light tracking-widest uppercase mt-4 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          {siteConfig.fullName}
        </h2>

        <p 
          className="text-lg md:text-xl text-slate-600 dark:text-dark-300 mt-6 max-w-2xl mx-auto opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          {siteConfig.tagline}
        </p>

        <div 
          className="flex flex-wrap justify-center gap-8 md:gap-12 mt-12 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.8s' }}
        >
          {siteConfig.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gold-500 dark:text-gold-400 font-heading">{stat.value}</div>
              <div className="text-sm text-slate-600 dark:text-dark-300 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div 
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10 opacity-0 animate-fade-in-up relative z-30"
          style={{ animationDelay: '1s' }}
        >
          <a 
            href="#about" 
            className="bg-gradient-to-r from-gold-400 to-gold-600 text-slate-900 font-semibold px-8 py-3 rounded-xl hover:from-gold-300 hover:to-gold-500 transition-all w-full sm:w-auto"
          >
            Tentang Kami
          </a>
          <Link 
            to="/sejarah" 
            className="border border-gold-400/50 text-gold-600 dark:text-gold-400 font-semibold px-8 py-3 rounded-xl hover:bg-gold-400/10 transition-all w-full sm:w-auto"
          >
            Lihat Sejarah
          </Link>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 dark:from-dark-950 to-transparent z-10 transition-colors duration-300 pointer-events-none"></div>
    </section>
  );
};

export default HeroSection;
