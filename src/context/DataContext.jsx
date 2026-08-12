import { createContext, useContext, useState, useEffect } from 'react';
import { pengurus as defaultPengurus } from '../data/pengurus';
import { sejarah as defaultSejarah } from '../data/sejarah';
import { galeri as defaultGaleri } from '../data/galeri';
import api from '../utils/api';

const DataContext = createContext();


export function DataProvider({ children }) {
  const [pengurus, setPengurus] = useState([]);
  const [isPengurusLoading, setIsPengurusLoading] = useState(true);

  const [sejarah, setSejarah] = useState([]);
  const [isSejarahLoading, setIsSejarahLoading] = useState(true);

  const [galeri, setGaleri] = useState([]);
  const [isGaleriLoading, setIsGaleriLoading] = useState(true);

  // Fetch Pengurus
  const fetchPengurus = async () => {
    try {
      setIsPengurusLoading(true);
      const response = await api.get('/pengurus/index.php');
      setPengurus(response.data.data || []);
    } catch (error) {
      console.error("Gagal mengambil data pengurus:", error);
    } finally {
      setIsPengurusLoading(false);
    }
  };

  // Fetch Sejarah
  const fetchSejarah = async () => {
    try {
      setIsSejarahLoading(true);
      const response = await api.get('/sejarah/index.php');
      setSejarah(response.data.data || []);
    } catch (error) {
      console.error("Gagal mengambil data sejarah:", error);
    } finally {
      setIsSejarahLoading(false);
    }
  };

  // Initial Fetch All
  useEffect(() => {
    fetchPengurus();
    fetchSejarah();
    fetchGaleri();
  }, []);

  // Fetch Galeri (Awards) from API
  const fetchGaleri = async () => {
    try {
      setIsGaleriLoading(true);
      const response = await api.get('/awards/index.php');
      setGaleri(response.data.data || []);
    } catch (error) {
      console.error("Gagal mengambil data galeri dari API:", error);
    } finally {
      setIsGaleriLoading(false);
    }
  };



  const value = {
    // Pengurus CRUD
    pengurus,
    isPengurusLoading,
    refreshPengurus: fetchPengurus,
    addPengurus: async (formData) => {
      await api.post('/pengurus/index.php', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await fetchPengurus();
    },
    updatePengurus: async (id, formData) => {
      formData.append('_method', 'PUT');
      await api.post(`/pengurus/detail.php?id=${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await fetchPengurus();
    },
    deletePengurus: async (id) => {
      await api.delete(`/pengurus/detail.php?id=${id}`);
      await fetchPengurus();
    },

    // Sejarah CRUD
    sejarah,
    isSejarahLoading,
    refreshSejarah: fetchSejarah,
    addSejarah: async (data) => {
      await api.post('/sejarah/index.php', data);
      await fetchSejarah();
    },
    updateSejarah: async (id, data) => {
      await api.put(`/sejarah/detail.php?id=${id}`, data);
      await fetchSejarah();
    },
    deleteSejarah: async (id) => {
      await api.delete(`/sejarah/detail.php?id=${id}`);
      await fetchSejarah();
    },
    // Galeri CRUD (API calls)
    galeri,
    addGaleri: async (formData) => {
      await api.post('/awards/index.php', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await fetchGaleri();
    },
    updateGaleri: async (id, formData) => {
      formData.append('_method', 'PUT'); // Trick for PHP native file update via POST
      await api.post(`/awards/detail.php?id=${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await fetchGaleri();
    },
    deleteGaleri: async (id) => {
      await api.delete(`/awards/detail.php?id=${id}`);
      await fetchGaleri();
    },
    isGaleriLoading,
    refreshGaleri: fetchGaleri,
    // Reset - deprecated, tapi kita sediakan dummy agar tidak error di dashboard
    resetAll: () => {
      console.warn("Reset All tidak lagi didukung karena menggunakan API Server.");
    },
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
