import { useState } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { InstagramIcon, FacebookIcon, YoutubeIcon, TiktokIcon } from '../ui/Icons';

const ContactSection = ({ hideHeader }) => {
  const [formData, setFormData] = useState({ nama: '', email: '', pesan: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ nama: '', email: '', pesan: '' });
    }, 3000);
  };

  const socialIcons = {
    instagram: { icon: InstagramIcon, label: 'Instagram', color: 'hover:text-pink-500' },
    facebook: { icon: FacebookIcon, label: 'Facebook', color: 'hover:text-blue-500' },
    youtube: { icon: YoutubeIcon, label: 'YouTube', color: 'hover:text-red-500' },
    tiktok: { icon: TiktokIcon, label: 'TikTok', color: 'hover:text-slate-900 dark:hover:text-white' },
  };

  const contactItems = [
    {
      label: 'Alamat',
      value: siteConfig.kontak.alamat,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      ),
    },
    {
      label: 'Telepon',
      value: siteConfig.kontak.telepon,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
      ),
    },
    {
      label: 'Email',
      value: siteConfig.kontak.email,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
      ),
    },
    {
      label: 'Jadwal Latihan',
      value: siteConfig.kontak.jadwalLatihan,
      subValue: siteConfig.kontak.lokasiLatihan,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      ),
    },
  ];

  return (
    <section className="section-padding relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        {!hideHeader && (
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gold-gradient">
              Hubungi Kami
            </h2>
            <div className="ornament-line mt-4 mb-4">
              <span className="text-gold-400 text-sm animate-pulse">✦</span>
            </div>
            <p className="text-slate-600 dark:text-dark-300 max-w-2xl mx-auto">
              Tertarik bergabung atau ingin mengetahui lebih lanjut? Jangan ragu untuk menghubungi kami
            </p>

            {/* Social Media Icons */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {Object.entries(siteConfig.socialMedia).map(([platform, url]) => {
                const social = socialIcons[platform];
                if (!social) return null;
                const IconComponent = social.icon;
                return (
                  <a 
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group w-12 h-12 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-dark-300 ${social.color} hover:border-gold-400/40 hover:bg-gold-400/10 transition-all duration-300 hover:scale-110`}
                    title={social.label}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          
          {/* Form — 3 columns */}
          <div className="lg:col-span-3 glass-card rounded-2xl p-6 md:p-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center py-16 text-center animate-scale-in">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mb-5">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Pesan Terkirim!</h3>
                <p className="text-slate-500 dark:text-dark-400 text-sm max-w-xs">Terima kasih telah menghubungi kami. Kami akan segera merespons pesan Anda.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">Kirim Pesan</h3>
                <p className="text-slate-500 dark:text-dark-400 text-sm mb-4 -mt-1">Isi formulir di bawah dan kami akan menghubungi Anda kembali.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="nama" className={`text-xs font-medium mb-1.5 block transition-colors duration-200 ${focusedField === 'nama' ? 'text-gold-500' : 'text-slate-500 dark:text-dark-400'}`}>NAMA LENGKAP</label>
                    <input 
                      type="text" 
                      id="nama" 
                      required
                      value={formData.nama}
                      onFocus={() => setFocusedField('nama')}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setFormData({...formData, nama: e.target.value})}
                      className="w-full bg-black/[0.03] dark:bg-white/[0.04] border border-black/15 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-dark-500 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all text-sm"
                      placeholder="Nama Anda"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={`text-xs font-medium mb-1.5 block transition-colors duration-200 ${focusedField === 'email' ? 'text-gold-500' : 'text-slate-500 dark:text-dark-400'}`}>ALAMAT EMAIL</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      value={formData.email}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-black/[0.03] dark:bg-white/[0.04] border border-black/15 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-dark-500 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all text-sm"
                      placeholder="nama@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="pesan" className={`text-xs font-medium mb-1.5 block transition-colors duration-200 ${focusedField === 'pesan' ? 'text-gold-500' : 'text-slate-500 dark:text-dark-400'}`}>PESAN</label>
                  <textarea 
                    id="pesan" 
                    required
                    value={formData.pesan}
                    onFocus={() => setFocusedField('pesan')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => setFormData({...formData, pesan: e.target.value})}
                    className="w-full bg-black/[0.03] dark:bg-white/[0.04] border border-black/15 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-dark-500 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all min-h-[140px] resize-none text-sm"
                    placeholder="Tuliskan pesan Anda di sini..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full sm:w-auto bg-gradient-to-r from-gold-400 to-gold-600 text-slate-900 font-semibold py-3 px-10 rounded-xl hover:from-gold-300 hover:to-gold-500 transition-all shadow-[0_4px_14px_0_rgba(212,175,55,0.3)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[0_2px_8px_rgba(212,175,55,0.3)]"
                >
                  Kirim Pesan
                </button>
              </form>
            )}
          </div>

          {/* Contact Info — 2 columns */}
          <div className="lg:col-span-2 flex flex-col gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            
            {/* Contact Items */}
            {contactItems.map((item, idx) => (
              <div key={idx} className="glass-card rounded-xl p-5 flex items-start gap-4 group hover:border-gold-400/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 dark:bg-gold-400/10 text-gold-600 dark:text-gold-400 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-colors">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400 dark:text-dark-400 uppercase tracking-wider mb-0.5">{item.label}</p>
                  <p className="text-sm text-slate-800 dark:text-white leading-relaxed break-words">{item.value}</p>
                  {item.subValue && (
                    <p className="text-xs text-slate-500 dark:text-dark-400 mt-1">{item.subValue}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Google Maps */}
            <div className="glass-card rounded-xl overflow-hidden flex-1 min-h-[220px]">
              <iframe 
                title="Google Maps Lokasi PAKSI"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15849.201633519393!2d107.1994!3d-6.825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68532f17d3d1e1%3A0x1b0a70196237190!2sSukamulya%2C%20Sukaluyu%2C%20Cianjur%20Regency%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '220px' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
