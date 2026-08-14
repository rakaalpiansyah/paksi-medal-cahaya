import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-slate-900 transition-colors duration-300 overflow-hidden">
        {siteConfig.heroVideoUrl ? (
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
          >
            <source src={siteConfig.heroVideoUrl} type="video/mp4" />
          </video>
        ) : siteConfig.heroBgUrl ? (
          <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity transform scale-105"
            style={{ backgroundImage: `url('${siteConfig.heroBgUrl}')` }}
          ></div>
        ) : (
          <div className="absolute inset-0 bg-slate-50 dark:bg-dark-950 transition-colors duration-300"></div>
        )}
      </div>
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-950/40 to-dark-950/90"></div>
      <div className="absolute inset-0 hero-pattern opacity-40 dark:opacity-60"></div>
      <div className="absolute inset-0 hero-grid opacity-20"></div>

      {/* Corner Ornaments */}
      <div className="absolute inset-4 pointer-events-none hidden md:block">
        <div className="corner-ornament top-left"></div>
        <div className="corner-ornament top-right"></div>
        <div className="corner-ornament bottom-left"></div>
        <div className="corner-ornament bottom-right"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-5xl mx-auto px-4 mt-24 mb-16">


        <h1 
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight animate-shimmer leading-tight md:leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-400 drop-shadow-sm pb-2 whitespace-pre-line"
        >
          {siteConfig.name.replace(' ', '\n')}
        </h1>
        
        <h2 
          className="text-lg md:text-xl lg:text-2xl text-slate-300 dark:text-dark-200 font-medium tracking-[0.2em] uppercase mt-6 opacity-0 animate-fade-in-up"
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
