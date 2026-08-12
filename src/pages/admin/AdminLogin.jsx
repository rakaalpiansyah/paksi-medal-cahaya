import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await login(username, password);
    
    if (result.success) {
      navigate('/admin');
    } else {
      setError(result.error);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4">
      {/* Background Ornaments */}
      <div className="absolute inset-0 bg-dark-900/50"></div>
      <div className="absolute inset-0 hero-pattern opacity-30"></div>
      
      <div className="relative z-10 glass-card p-8 rounded-2xl w-full max-w-md border border-white/10 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold text-gold-gradient mb-2">PAKSI Admin</h1>
          <p className="text-dark-300 text-sm">Masuk untuk mengelola konten website</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl mb-6 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-dark-300 text-xs font-medium mb-1.5">Username</label>
            <input 
              type="text" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-400/50 transition-colors"
              placeholder="Masukkan username"
            />
          </div>
          
          <div>
            <label className="block text-dark-300 text-xs font-medium mb-1.5">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-400/50 transition-colors"
              placeholder="Masukkan password"
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-gold-400 to-gold-600 text-dark-950 font-bold py-3 px-4 rounded-xl mt-4 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Memproses...' : 'Login ke Dashboard'}
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <a href="/" className="text-dark-400 hover:text-gold-400 text-sm transition-colors">
            ← Kembali ke Website
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
