import { useState, useRef } from 'react';
import { useData } from '../../context/DataContext';
import { API_BASE_URL } from '../../utils/api';

const AdminGaleri = () => {
  const { galeri, addGaleri, updateGaleri, deleteGaleri, isGaleriLoading } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);
  
  const initialForm = { title: '', recipient: '', category: 'Kegiatan', date_won: '', description: '', image: null };
  const [formData, setFormData] = useState(initialForm);
  const [previewImage, setPreviewImage] = useState(null);
  const [editId, setEditId] = useState(null);

  const kategoriOptions = ['Prestasi', 'Kegiatan', 'Acara', 'Lainnya'];

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleOpenModal = (item = null) => {
    if (item) {
      setFormData({
        title: item.title,
        recipient: item.recipient,
        category: item.category,
        date_won: item.date_won,
        description: item.description || '',
        image: null // tidak mengisi file input
      });
      setPreviewImage(item.image_url ? `${API_BASE_URL}${item.image_url}` : null);
      setEditId(item.id);
    } else {
      setFormData(initialForm);
      setPreviewImage(null);
      setEditId(null);
    }
    setIsModalOpen(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const data = new FormData();
    data.append('title', formData.title);
    data.append('recipient', formData.recipient);
    data.append('category', formData.category);
    data.append('date_won', formData.date_won);
    data.append('description', formData.description);
    if (formData.image) {
      data.append('image', formData.image);
    }

    try {
      if (editId) {
        await updateGaleri(editId, data);
        showToast('Data medali diperbarui!');
      } else {
        await addGaleri(data);
        showToast('Data medali ditambahkan!');
      }
      setIsModalOpen(false);
    } catch (error) {
      showToast('Terjadi kesalahan saat menyimpan data.');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deleteGaleri(deleteId);
        showToast('Data dihapus!');
      } catch (err) {
        showToast('Gagal menghapus data.');
      }
      setDeleteId(null);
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
          <h1 className="text-3xl font-heading font-bold text-white mb-1">Kelola Galeri & Prestasi</h1>
          <p className="text-dark-300 text-sm">Atur data foto kegiatan dan dokumentasi kejuaraan</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-gradient-to-r from-gold-400 to-gold-600 text-dark-950 px-5 py-2.5 rounded-xl font-bold hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2 text-sm"
        >
          <span>+</span> Tambah Foto
        </button>
      </div>

      {isGaleriLoading ? (
        <div className="text-center text-gold-400 py-12">Memuat data dari server...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galeri.map(item => (
            <div key={item.id} className="glass-card rounded-2xl overflow-hidden group">
              <div className="aspect-video bg-dark-900 relative flex items-center justify-center overflow-hidden">
                {item.image_url ? (
                  <img src={`${API_BASE_URL}${item.image_url}`} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <span className="text-4xl opacity-20">🏆</span>
                )}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <button onClick={() => handleOpenModal(item)} className="w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-gold-400 hover:text-dark-950 transition-colors">✏️</button>
                  <button onClick={() => setDeleteId(item.id)} className="w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-red-500 transition-colors">🗑️</button>
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-3 left-3">
                  <span className={`inline-block px-2 py-1 rounded text-[10px] uppercase tracking-wider font-bold mb-1 ${
                    item.category === 'Prestasi' ? 'bg-amber-400 text-amber-950' : 
                    item.category === 'Kegiatan' ? 'bg-blue-400 text-blue-950' : 
                    item.category === 'Acara' ? 'bg-emerald-400 text-emerald-950' : 'bg-dark-700 text-white'
                  }`}>
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-4 relative">
                <h3 className="text-white font-medium text-sm mb-1 truncate">{item.title}</h3>
                <div className="flex justify-between items-center text-xs">
                  <p className="text-gold-400 font-medium truncate">{item.recipient}</p>
                  <p className="text-dark-400">{item.date_won}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {!isGaleriLoading && galeri.length === 0 && (
        <div className="glass-card rounded-2xl p-12 text-center text-dark-400 border border-white/10">
          Belum ada data prestasi. Silakan tambah medali baru.
        </div>
      )}

      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto py-10">
          <div className="bg-dark-900 border border-white/10 rounded-2xl w-full max-w-3xl shadow-2xl relative my-auto flex flex-col md:flex-row overflow-hidden">
            <button className="absolute top-4 right-4 text-white z-10 bg-black/50 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gold-400 hover:text-dark-950 transition-colors" onClick={() => setIsModalOpen(false)}>✕</button>
            
            {/* Form Panel */}
            <div className="w-full p-6 md:p-8">
              <h2 className="text-xl font-bold font-heading text-white mb-6">
                {editId ? 'Edit Data Galeri' : 'Tambah Data Galeri'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-dark-300 text-xs font-medium mb-1">Judul Kegiatan / Prestasi *</label>
                      <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-gold-400/50 text-sm" placeholder="Contoh: Latihan Rutin / Juara 1" />
                    </div>
                    <div>
                      <label className="block text-dark-300 text-xs font-medium mb-1">Subjek / Keterangan Singkat *</label>
                      <input type="text" required value={formData.recipient} onChange={e => setFormData({...formData, recipient: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-gold-400/50 text-sm" placeholder="Contoh: Anggota Cabang A / Budi" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-dark-300 text-xs font-medium mb-1">Kategori *</label>
                        <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-dark-950 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-gold-400/50 text-sm">
                          {kategoriOptions.map(k => <option key={k} value={k}>{k}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-dark-300 text-xs font-medium mb-1">Tanggal *</label>
                        <input type="date" required value={formData.date_won} onChange={e => setFormData({...formData, date_won: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-gold-400/50 text-sm [color-scheme:dark]" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-dark-300 text-xs font-medium mb-1">Deskripsi Tambahan</label>
                      <textarea rows="2" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-gold-400/50 text-sm resize-none" placeholder="(Opsional)"></textarea>
                    </div>
                  </div>

                  {/* Image Upload Area */}
                  <div className="flex flex-col">
                    <label className="block text-dark-300 text-xs font-medium mb-1">Foto Medali / Dokumentasi {!editId && '*'}</label>
                    <div 
                      className="flex-1 border-2 border-dashed border-white/20 rounded-xl bg-white/5 flex flex-col items-center justify-center p-4 relative overflow-hidden group cursor-pointer hover:border-gold-400/50 transition-colors"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {previewImage ? (
                        <>
                          <img src={previewImage} alt="Preview" className="w-full h-full object-contain absolute inset-0 p-2" />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <span className="text-white text-sm font-medium bg-black/80 px-3 py-1.5 rounded-lg">Ganti Foto</span>
                          </div>
                        </>
                      ) : (
                        <div className="text-center">
                          <span className="text-4xl block mb-2 opacity-50">📸</span>
                          <span className="text-dark-300 text-sm group-hover:text-gold-400 transition-colors">Klik untuk upload foto</span>
                          <span className="text-dark-500 text-xs block mt-1">Format: JPG, PNG, WEBP</span>
                        </div>
                      )}
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageChange} 
                        accept="image/jpeg, image/png, image/webp" 
                        className="hidden" 
                        required={!editId}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl text-dark-300 hover:text-white text-sm transition-colors">Batal</button>
                  <button type="submit" disabled={isSubmitting} className="bg-gold-400 hover:bg-gold-500 text-dark-950 px-8 py-2.5 rounded-xl font-bold text-sm transition-colors disabled:opacity-50 flex items-center gap-2">
                    {isSubmitting ? 'Menyimpan...' : 'Simpan Data'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-dark-900 border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">Hapus Data Prestasi?</h3>
            <p className="text-dark-300 text-sm mb-6">Tindakan ini tidak dapat dibatalkan dan akan menghapus foto dari server.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 rounded-lg text-dark-300 hover:text-white text-sm bg-white/5">Batal</button>
              <button onClick={handleDelete} className="px-5 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm font-medium">Ya, Hapus</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminGaleri;
