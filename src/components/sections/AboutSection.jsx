import { siteConfig } from '../../data/siteConfig';

const AboutSection = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center animate-fade-in-up">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gold-gradient">
            Tentang PAKSI
          </h2>
          <div className="ornament-line mt-4 mb-6">
            <span className="text-gold-400 text-sm animate-pulse">✦</span>
          </div>
          <p className="text-center text-slate-700 dark:text-dark-200 max-w-3xl mx-auto text-lg leading-relaxed">
            {siteConfig.description}
          </p>
        </div>

        {/* Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-16 max-w-5xl mx-auto">
          {siteConfig.values.map((val, idx) => (
            <div 
              key={idx} 
              className="glass-card rounded-2xl p-8 text-center opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${0.2 * (idx + 1)}s` }}
            >
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3 font-heading">{val.title}</h3>
              <p className="text-slate-600 dark:text-dark-300 text-sm leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>

        {/* Visi & Misi */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
          <div 
            className="glass-card rounded-2xl p-8 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.8s' }}
          >
            <h3 className="text-2xl font-bold text-gold-gradient font-heading mb-6">Visi</h3>
            <p className="text-slate-700 dark:text-dark-200 text-sm md:text-base text-justify leading-relaxed">
              {siteConfig.visi}
            </p>
          </div>
          
          <div 
            className="glass-card rounded-2xl p-8 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '1s' }}
          >
            <h3 className="text-2xl font-bold text-gold-gradient font-heading mb-6">Misi</h3>
            <ol className="space-y-4">
              {siteConfig.misi.map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 text-slate-700 dark:text-dark-200 text-sm leading-relaxed">
                  <span className="w-7 h-7 flex-shrink-0 mt-0 rounded-full bg-gold-500/20 dark:bg-gold-400/20 text-gold-600 dark:text-gold-400 flex items-center justify-center font-bold text-xs">
                    {idx + 1}
                  </span>
                  <span className="text-justify">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
