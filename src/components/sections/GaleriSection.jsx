import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { API_BASE_URL } from '../../utils/api';

const categories = ['Semua', 'Prestasi', 'Kegiatan', 'Acara', 'Lainnya'];

const GaleriSection = ({ limit, hideHeader }) => {
  const { galeri, isGaleriLoading } = useData();
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredGaleri = galeri.filter(item => 
    activeFilter === 'Semua' ? true : item.category === activeFilter
  );
  
  const displayedGaleri = limit ? filteredGaleri.slice(0, limit) : filteredGaleri;

  return (
    <section className="section-padding bg-slate-100/50 dark:bg-dark-900/30 transition-colors duration-300 relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        {!hideHeader && (
          <div className="text-center animate-fade-in-up">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gold-gradient">
              Galeri Kegiatan & Prestasi
            </h2>
            <div className="ornament-line mt-4 mb-4">
              <span className="text-gold-400 text-sm animate-pulse">✦</span>
            </div>
          </div>
        )}

        {/* Filters */}
        {!limit && (
          <div className="flex overflow-x-auto flex-nowrap scrollbar-hide justify-start md:justify-center gap-3 mt-8 animate-fade-in-up pb-2" style={{ animationDelay: '0.2s' }}>
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  activeFilter === cat
                    ? 'bg-gold-500 dark:bg-gold-400 text-white dark:text-dark-950 shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                    : 'glass text-slate-600 dark:text-dark-300 hover:text-gold-600 dark:hover:text-gold-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {isGaleriLoading ? (
          <div className="text-center text-gold-400 py-20 animate-pulse">
            Mengambil data galeri prestasi dari server...
          </div>
        ) : (
          <>
            {/* Grid */}
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${limit ? 'lg:grid-cols-4 auto-rows-[250px] gap-4' : 'lg:grid-cols-3 gap-6'} mt-10`}>
              {displayedGaleri.map((item, idx) => (
                <div 
                  key={item.id} 
                  className={`group cursor-pointer opacity-0 animate-fade-in-up ${
                    limit && idx === 0 ? 'sm:col-span-2 sm:row-span-2' : 
                    limit && idx === 3 ? 'sm:col-span-2' : 
                    limit && idx === 4 ? 'sm:row-span-2' : ''
                  }`}
                  style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
                  onClick={() => setSelectedItem(item)}
                >
                  <div className={`rounded-2xl overflow-hidden relative bg-slate-200 dark:bg-dark-950 border border-black/10 dark:border-white/5 w-full h-full ${limit ? '' : 'aspect-[4/3]'}`}>
                    {item.image_url ? (
                      <img 
                        src={`${API_BASE_URL}${item.image_url}`} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30 group-hover:scale-110 transition-transform duration-500">
                        🏆
                      </div>
                    )}
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 dark:from-dark-950 via-black/40 dark:via-dark-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="mb-2">
                        <span className={`inline-block px-2 py-1 rounded text-[10px] uppercase tracking-wider font-bold shadow-lg ${
                          item.category === 'Prestasi' ? 'bg-amber-400 text-amber-950' : 
                          item.category === 'Kegiatan' ? 'bg-blue-400 text-blue-950' : 
                          item.category === 'Acara' ? 'bg-emerald-400 text-emerald-950' : 'bg-dark-700 text-white'
                        }`}>
                          {item.category}
                        </span>
                      </div>
                      <h3 className="text-white font-semibold text-lg leading-tight mb-1">{item.title}</h3>
                      <p className="text-gold-400 text-sm font-medium">{item.recipient}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {displayedGaleri.length === 0 && (
              <div className="text-center text-slate-500 dark:text-dark-400 py-12">
                Tidak ada data galeri untuk kategori ini.
              </div>
            )}
          </>
        )}

        {/* Footer Link */}
        {limit && !isGaleriLoading && galeri.length > 0 && (
          <div className="text-center mt-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <Link 
              to="/galeri"
              className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 font-medium transition-colors group px-6 py-3 rounded-full border border-gold-400/30 hover:border-gold-400 hover:bg-gold-400/10"
            >
              Lihat Semua Prestasi 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-10 animate-fade-in"
          onClick={() => setSelectedItem(null)}
        >
          <div 
            className="max-w-4xl w-full mx-auto bg-slate-50 dark:bg-dark-900 border border-black/20 dark:border-white/10 rounded-2xl overflow-hidden animate-scale-in relative flex flex-col md:flex-row shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-gold-400 hover:text-dark-950 transition-colors"
              onClick={() => setSelectedItem(null)}
            >
              ✕
            </button>
            
            {/* Image side */}
            <div className="w-full md:w-3/5 bg-slate-200 dark:bg-dark-950 flex items-center justify-center min-h-[300px]">
              {selectedItem.image_url ? (
                <img 
                  src={`${API_BASE_URL}${selectedItem.image_url}`} 
                  alt={selectedItem.title} 
                  className="w-full h-full object-contain max-h-[60vh]"
                />
              ) : (
                <div className="text-8xl opacity-30">🏆</div>
              )}
            </div>
            
            {/* Info side */}
            <div className="w-full md:w-2/5 p-6 md:p-8 flex flex-col justify-center">
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded text-xs uppercase tracking-wider font-bold mb-3 ${
                  selectedItem.category === 'Prestasi' ? 'bg-amber-400 text-amber-950' : 
                  selectedItem.category === 'Kegiatan' ? 'bg-blue-300 text-blue-900' : 
                  selectedItem.category === 'Acara' ? 'bg-emerald-300 text-emerald-900' : 'bg-dark-700 text-white'
                }`}>
                  Kategori {selectedItem.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-heading leading-tight mb-2">
                  {selectedItem.title}
                </h3>
              </div>
              
              <div className="space-y-4 border-t border-black/20 dark:border-white/10 pt-4 mt-2">
                <div>
                  <p className="text-slate-500 dark:text-dark-400 text-xs font-medium uppercase tracking-wider">Keterangan Subjek</p>
                  <p className="text-gold-600 dark:text-gold-400 font-bold text-lg">{selectedItem.recipient}</p>
                </div>
                
                <div>
                  <p className="text-slate-500 dark:text-dark-400 text-xs font-medium uppercase tracking-wider">Tanggal Kegiatan</p>
                  <p className="text-slate-900 dark:text-white">{selectedItem.date_won}</p>
                </div>
                
                {selectedItem.description && (
                  <div>
                    <p className="text-slate-500 dark:text-dark-400 text-xs font-medium uppercase tracking-wider mb-1">Keterangan</p>
                    <p className="text-slate-700 dark:text-dark-200 text-sm leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default GaleriSection;
