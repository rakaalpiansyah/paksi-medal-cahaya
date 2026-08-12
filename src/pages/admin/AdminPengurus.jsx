import { useState, useRef } from 'react';
import { useData } from '../../context/DataContext';
import { API_BASE_URL } from '../../utils/api';

const AdminPengurus = () => {
  const { pengurus, addPengurus, updatePengurus, deletePengurus } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState('');
  
  const initialForm = {
    nama: '', jabatan: '', periode: '', deskripsi: ''
  };
  const [formData, setFormData] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  
  // Image handling state
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const fileInputRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleOpenModal = (item = null) => {
    if (item) {
      setFormData({
        nama: item.nama,
        jabatan: item.jabatan,
        periode: item.periode,
        deskripsi: item.deskripsi
      });
      setEditId(item.id);
      setPreviewUrl(item.image_url ? API_BASE_URL + item.image_url : '');
    } else {
      setFormData(initialForm);
      setEditId(null);
      setPreviewUrl('');
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        showToast('Gagal: Format file harus JPG, PNG, atau WEBP');
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        showToast('Gagal: Ukuran file maksimal 2MB');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = new FormData();
    data.append('nama', formData.nama);
    data.append('jabatan', formData.jabatan);
    data.append('periode', formData.periode);
    data.append('deskripsi', formData.deskripsi);
    
    if (imageFile) {
      data.append('image', imageFile);
    }

    try {
      if (editId) {
        await updatePengurus(editId, data);
        showToast('Data berhasil diperbarui!');
      } else {
        await addPengurus(data);
        showToast('Data berhasil ditambahkan!');
      }
      setIsModalOpen(false);
    } catch (err) {
      showToast('Gagal menyimpan data');
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deletePengurus(deleteId);
        showToast('Data berhasil dihapus!');
        setDeleteId(null);
      } catch (err) {
        showToast('Gagal menghapus data');
      }
    }
  };

  return (
    <>
      <div className="animate-fade-in-up">
        {toast && (
          <div className="fixed top-4 right-4 z-50 bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 px-4 py-3 rounded-xl shadow-lg backdrop-blur-sm animate-fade-in">
            {toast}
          </div>
        )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white mb-1">Kelola Pengurus</h1>
          <p className="text-dark-300 text-sm">Atur data struktur organisasi PAKSI</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-gradient-to-r from-gold-400 to-gold-600 text-dark-950 px-5 py-2.5 rounded-xl font-bold hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2 text-sm"
        >
          <span>+</span> Tambah Pengurus
        </button>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-dark-950/50 border-b border-white/5 text-dark-300 text-sm">
                <th className="px-6 py-4 font-medium">Nama</th>
                <th className="px-6 py-4 font-medium">Jabatan</th>
                <th className="px-6 py-4 font-medium">Periode</th>
                <th className="px-6 py-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {pengurus.map(p => (
                <tr key={p.id} className="hover:bg-white/5 transition-colors text-sm">
                  <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-dark-900 border border-white/10 flex items-center justify-center">
                      {p.image_url ? (
                        <img src={API_BASE_URL + p.image_url} alt={p.nama} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-dark-400 text-lg">👤</span>
                      )}
                    </div>
                    {p.nama}
                  </td>
                  <td className="px-6 py-4 text-dark-200">{p.jabatan}</td>
                  <td className="px-6 py-4 text-dark-200">{p.periode}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleOpenModal(p)} className="p-2 glass rounded-lg text-dark-300 hover:text-gold-400 hover:bg-gold-400/10 transition-colors" title="Edit">✏️</button>
                      <button onClick={() => setDeleteId(p.id)} className="p-2 glass rounded-lg text-dark-300 hover:text-red-400 hover:bg-red-400/10 transition-colors" title="Hapus">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
              {pengurus.length === 0 && (
                <tr><td colSpan="4" className="px-6 py-8 text-center text-dark-400">Belum ada data pengurus.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="md:hidden divide-y divide-white/5">
          {pengurus.map(p => (
            <div key={p.id} className="p-4 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-dark-900 border border-white/10 flex items-center justify-center shrink-0">
                  {p.image_url ? (
                    <img src={API_BASE_URL + p.image_url} alt={p.nama} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-dark-400 text-xl">👤</span>
                  )}
                </div>
                <div>
                  <h3 className="text-white font-medium">{p.nama}</h3>
                  <p className="text-gold-400 text-xs">{p.jabatan}</p>
                </div>
              </div>
              <div className="flex justify-between items-end mt-2">
                <span className="text-dark-400 text-xs bg-dark-950 px-2 py-1 rounded-md">{p.periode}</span>
                <div className="flex gap-2">
                  <button onClick={() => handleOpenModal(p)} className="p-2 glass rounded-lg text-dark-300 text-sm">✏️ Edit</button>
                  <button onClick={() => setDeleteId(p.id)} className="p-2 glass rounded-lg text-red-400/70 text-sm">🗑️</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto py-10">
          <div className="bg-dark-900 border border-white/10 rounded-2xl w-full max-w-3xl shadow-2xl relative my-auto flex flex-col md:flex-row overflow-hidden">
            <button 
              className="absolute top-4 right-4 text-white z-10 bg-black/50 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gold-400 hover:text-dark-950 transition-colors"
              onClick={() => setIsModalOpen(false)}
            >✕</button>
            
            <div className="w-full p-6 md:p-8">
              <h2 className="text-xl font-bold font-heading text-white mb-6">
                {editId ? 'Edit Pengurus' : 'Tambah Pengurus'}
              </h2>
              
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Left Col: Text Inputs */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-dark-300 text-xs font-medium mb-1">Nama Lengkap *</label>
                      <input 
                        type="text" required
                        value={formData.nama}
                        onChange={(e) => setFormData({...formData, nama: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-dark-400 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/30 transition-all text-sm"
                        placeholder="Contoh: H. Ahmad Suryadi, S.H."
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-dark-300 text-xs font-medium mb-1">Jabatan *</label>
                        <input 
                          type="text" required
                          value={formData.jabatan}
                          onChange={(e) => setFormData({...formData, jabatan: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-dark-400 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/30 transition-all text-sm"
                          placeholder="Contoh: Ketua Umum"
                        />
                      </div>
                      <div>
                        <label className="block text-dark-300 text-xs font-medium mb-1">Periode</label>
                        <input 
                          type="text"
                          value={formData.periode}
                          onChange={(e) => setFormData({...formData, periode: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-dark-400 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/30 transition-all text-sm"
                          placeholder="Contoh: 2022 - 2026"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-dark-300 text-xs font-medium mb-1">Deskripsi Singkat</label>
                      <textarea 
                        rows="3"
                        value={formData.deskripsi}
                        onChange={(e) => setFormData({...formData, deskripsi: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-dark-400 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/30 transition-all text-sm resize-none"
                      ></textarea>
                    </div>
                  </div>

                  {/* Right Col: Image Upload */}
                  <div className="flex flex-col">
                    <label className="block text-dark-300 text-xs font-medium mb-1">Foto Profil</label>
                    <div 
                      className={`flex-1 min-h-[200px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors ${previewUrl ? 'border-gold-400/50 bg-gold-400/5' : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30'}`}
                      onClick={() => fileInputRef.current?.click()}
                      style={{ cursor: 'pointer' }}
                    >
                      {previewUrl ? (
                        <>
                          <img src={previewUrl} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-60" />
                          <div className="relative z-10 bg-black/60 px-4 py-2 rounded-lg text-white text-sm font-medium backdrop-blur-sm">
                            Ganti Foto
                          </div>
                        </>
                      ) : (
                        <div className="text-center">
                          <div className="text-4xl mb-2 opacity-50">👤</div>
                          <div className="text-gold-400 text-sm font-medium">Klik untuk upload foto</div>
                          <div className="text-dark-400 text-xs mt-1">Format: JPG, PNG, WEBP (Max 2MB)</div>
                        </div>
                      )}
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageChange} 
                        accept="image/jpeg,image/png,image/webp" 
                        className="hidden" 
                      />
                    </div>
                  </div>
                  
                </div>

                <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-white/5">
                  <button 
                    type="button" onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl text-dark-300 hover:text-white transition-colors text-sm font-medium"
                  >Batal</button>
                  <button 
                    type="submit"
                    className="bg-gold-400 hover:bg-gold-500 text-dark-950 px-6 py-2.5 rounded-xl font-bold transition-colors text-sm"
                  >Simpan Data</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-dark-900 border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">Hapus Data?</h3>
            <p className="text-dark-300 mb-6 text-sm">Data yang dihapus beserta fotonya tidak dapat dikembalikan lagi.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 rounded-lg text-dark-300 hover:text-white text-sm">Batal</button>
              <button onClick={handleDelete} className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm font-medium">Hapus</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminPengurus;
