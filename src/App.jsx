import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import SejarahPage from './pages/SejarahPage';
import PengurusPage from './pages/PengurusPage';
import GaleriPage from './pages/GaleriPage';
import ContactPage from './pages/ContactPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminPengurus from './pages/admin/AdminPengurus';
import AdminSejarah from './pages/admin/AdminSejarah';
import AdminGaleri from './pages/admin/AdminGaleri';
import AdminLogin from './pages/admin/AdminLogin';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-dark-950 text-gold-400">Loading...</div>;
  if (!user) return <Navigate to="/admin/login" replace />;
  return children;
};

function App() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  const isAdmin = pathname.startsWith('/admin');

  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen overflow-x-hidden bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-white transition-colors duration-300 ease-in-out">
          {!isAdmin && <Navbar />}
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sejarah" element={<SejarahPage />} />
            <Route path="/pengurus" element={<PengurusPage />} />
            <Route path="/galeri" element={<GaleriPage />} />
            <Route path="/kontak" element={<ContactPage />} />
            
            {/* admin routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            
            <Route path="/admin" element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }>
              <Route index element={<AdminDashboard />} />
              <Route path="pengurus" element={<AdminPengurus />} />
              <Route path="sejarah" element={<AdminSejarah />} />
              <Route path="galeri" element={<AdminGaleri />} />
            </Route>
          </Routes>
        </main>
        {!isAdmin && <Footer />}
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
