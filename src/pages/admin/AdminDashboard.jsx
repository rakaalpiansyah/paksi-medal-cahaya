import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const { pengurus, sejarah, galeri, resetAll } = useData();
  const [showConfirm, setShowConfirm] = useState(false);

  const stats = [
    { label: 'Total Pengurus', count: pengurus.length, icon: '👥', color: 'text-gold-400', path: '/admin/pengurus' },
    { label: 'Event Sejarah', count: sejarah.length, icon: '📜', color: 'text-emerald-400', path: '/admin/sejarah' },
    { label: 'Item Galeri', count: galeri.length, icon: '📸', color: 'text-purple-400', path: '/admin/galeri' },
  ];

  const handleReset = () => {
    resetAll();
    setShowConfirm(false);
  };

  return (
    <>
      <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-slate-900 dark:text-white mb-2">Dashboard</h1>
          <p className="text-slate-600 dark:text-dark-300">Ringkasan data website PAKSI</p>
        </div>
        <button 
          onClick={() => setShowConfirm(true)}
          className="px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 rounded-lg transition-colors self-start md:self-auto text-sm font-medium"
        >
          Reset ke Default
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-card rounded-2xl p-6 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div className={`text-4xl ${stat.color}`}>{stat.icon}</div>
              <div className="text-4xl font-heading font-bold text-slate-900 dark:text-white">{stat.count}</div>
            </div>
            <h3 className="text-slate-600 dark:text-dark-300 font-medium mb-4">{stat.label}</h3>
            <Link 
              to={stat.path}
              className="text-sm text-gold-400 hover:text-gold-300 flex items-center gap-1 group-hover:gap-2 transition-all"
            >
              Kelola <span className="text-lg leading-none">→</span>
            </Link>
          </div>
        ))}
      </div>

      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-dark-900 border border-black/20 dark:border-white/10 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Konfirmasi Reset</h3>
            <p className="text-slate-600 dark:text-dark-300 mb-6 text-sm">
              Apakah Anda yakin ingin mereset semua data (Pengurus, Sejarah, Galeri) kembali ke data bawaan awal? Semua perubahan yang telah Anda buat akan hilang.
            </p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-lg text-slate-600 dark:text-dark-300 hover:text-slate-900 dark:hover:text-white transition-colors text-sm"
              >
                Batal
              </button>
              <button 
                onClick={handleReset}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors text-sm font-medium"
              >
                Ya, Reset Semua
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminDashboard;
