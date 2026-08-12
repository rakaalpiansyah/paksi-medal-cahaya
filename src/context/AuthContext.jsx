import { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cek apakah ada token di localStorage saat aplikasi dimuat
    const token = localStorage.getItem('paksi_token');
    const storedUser = localStorage.getItem('paksi_user');
    
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const response = await api.post('/auth/login.php', { username, password });
      
      const { token, user: userData } = response.data;
      
      localStorage.setItem('paksi_token', token);
      localStorage.setItem('paksi_user', JSON.stringify(userData));
      
      setUser(userData);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || 'Koneksi ke server gagal' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('paksi_token');
    localStorage.removeItem('paksi_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
