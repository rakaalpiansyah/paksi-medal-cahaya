import { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', exact: true },
    { name: 'Pengurus', path: '/admin/pengurus' },
    { name: 'Sejarah', path: '/admin/sejarah' },
    { name: 'Galeri', path: '/admin/galeri' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-dark-900 text-slate-900 dark:text-white transition-colors duration-300">
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed md:sticky top-0 h-screen w-64 bg-white dark:bg-dark-950 border-r border-black/20 dark:border-white/10 z-50 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-heading font-bold text-gold-gradient">PAKSI Admin</h2>
            <button 
              className="md:hidden text-slate-500 dark:text-dark-300 hover:text-slate-900 dark:hover:text-white"
              onClick={() => setIsSidebarOpen(false)}
            >
              ✕
            </button>
          </div>
          
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) => 
                  `block px-4 py-3 rounded-lg transition-all ${
                    isActive 
                      ? 'text-gold-600 dark:text-gold-400 bg-gold-500/10 dark:bg-gold-400/10 font-medium' 
                      : 'text-slate-600 dark:text-dark-300 hover:text-gold-600 dark:hover:text-gold-400 hover:bg-black/5 dark:hover:bg-white/5'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>
          
          <div className="mt-auto pt-6 border-t border-black/20 dark:border-white/10 space-y-2">
            <div className="px-4 py-2 mb-2 text-xs text-slate-500 dark:text-dark-400">
              Logged in as <span className="text-slate-900 dark:text-white font-bold">{user?.username}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full text-left flex items-center gap-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors px-4 py-2 rounded-lg"
            >
              🚪 Keluar (Logout)
            </button>
            <Link 
              to="/" 
              className="flex items-center gap-2 text-slate-600 dark:text-dark-300 hover:text-gold-600 dark:hover:text-gold-400 transition-colors px-4 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
            >
              ← Kembali ke Web
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Header (Mobile only) */}
        <header className="md:hidden bg-white dark:bg-dark-950 border-b border-black/20 dark:border-white/10 p-4 flex items-center justify-between">
          <h1 className="text-lg font-heading font-bold text-gold-gradient">PAKSI Admin</h1>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-slate-600 dark:text-dark-300 hover:text-slate-900 dark:hover:text-white rounded-lg glass"
          >
            ☰
          </button>
        </header>
        
        {/* Page Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
