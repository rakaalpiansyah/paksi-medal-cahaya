import { useState } from 'react';
import { useData } from '../../context/DataContext';

const AdminSejarah = () => {
  const { sejarah, addSejarah, updateSejarah, deleteSejarah } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState('');
  
  const initialForm = { tahun: '', judul: '', deskripsi: '', icon: '📜' };
  const [formData, setFormData] = useState(initialForm);
  const [editId, setEditId] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleOpenModal = (item = null) => {
    if (item) {
      setFormData(item);
      setEditId(item.id);
    } else {
      setFormData(initialForm);
      setEditId(null);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateSejarah(editId, formData);
        showToast('Data sejarah diperbarui!');
      } else {
        await addSejarah(formData);
        showToast('Data sejarah ditambahkan!');
      }
      setIsModalOpen(false);
    } catch (err) {
      showToast('Gagal menyimpan data');
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deleteSejarah(deleteId);
        showToast('Data dihapus!');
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
          <h1 className="text-3xl font-heading font-bold text-white mb-1">Kelola Sejarah</h1>
          <p className="text-dark-300 text-sm">Atur linimasa perjalanan PAKSI</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-gradient-to-r from-gold-400 to-gold-600 text-dark-950 px-5 py-2.5 rounded-xl font-bold hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2 text-sm"
        >
          <span>+</span> Tambah Event
        </button>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-dark-950/50 border-b border-white/5 text-dark-300 text-sm">
                <th className="px-6 py-4 font-medium w-32">Tahun</th>
                <th className="px-6 py-4 font-medium">Judul Event</th>
                <th className="px-6 py-4 font-medium">Deskripsi Singkat</th>
                <th className="px-6 py-4 font-medium text-right w-32">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {sejarah.sort((a,b) => a.tahun.localeCompare(b.tahun)).map(s => (
                <tr key={s.id} className="hover:bg-white/5 transition-colors text-sm">
                  <td className="px-6 py-4 font-bold text-gold-400">{s.tahun}</td>
                  <td className="px-6 py-4 font-medium text-white flex items-center gap-2">
                    <span>{s.icon}</span> {s.judul}
                  </td>
                  <td className="px-6 py-4 text-dark-200 truncate max-w-xs">{s.deskripsi}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleOpenModal(s)} className="p-2 glass rounded-lg text-dark-300 hover:text-gold-400 hover:bg-gold-400/10">✏️</button>
                      <button onClick={() => setDeleteId(s.id)} className="p-2 glass rounded-lg text-dark-300 hover:text-red-400 hover:bg-red-400/10">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
              {sejarah.length === 0 && (
                <tr><td colSpan="4" className="px-6 py-8 text-center text-dark-400">Belum ada data sejarah.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className="md:hidden divide-y divide-white/5">
          {sejarah.sort((a,b) => a.tahun.localeCompare(b.tahun)).map(s => (
            <div key={s.id} className="p-4 flex flex-col gap-2">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{s.icon}</span>
                  <h3 className="text-white font-medium">{s.judul}</h3>
                </div>
                <span className="text-gold-400 font-bold bg-gold-400/10 px-2 py-1 rounded text-xs">{s.tahun}</span>
              </div>
              <p className="text-dark-300 text-xs line-clamp-2 mt-1">{s.deskripsi}</p>
              <div className="flex justify-end gap-2 mt-2">
                <button onClick={() => handleOpenModal(s)} className="p-2 glass rounded-lg text-dark-300 text-xs">✏️ Edit</button>
                <button onClick={() => setDeleteId(s.id)} className="p-2 glass rounded-lg text-red-400/70 text-xs">🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 pt-10 pb-10">
          <div className="bg-dark-900 border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl relative">
            <button className="absolute top-4 right-4 text-dark-300 hover:text-white" onClick={() => setIsModalOpen(false)}>✕</button>
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-bold font-heading text-white mb-6">
                {editId ? 'Edit Event' : 'Tambah Event'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-1">
                    <label className="block text-dark-300 text-xs font-medium mb-1">Ikon Emoji</label>
                    <input type="text" value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-center text-xl focus:outline-none focus:border-gold-400/50" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-dark-300 text-xs font-medium mb-1">Tahun *</label>
                    <input type="text" required value={formData.tahun} onChange={e => setFormData({...formData, tahun: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-400/50" placeholder="Contoh: 1985" />
                  </div>
                </div>
                <div>
                  <label className="block text-dark-300 text-xs font-medium mb-1">Judul Event *</label>
                  <input type="text" required value={formData.judul} onChange={e => setFormData({...formData, judul: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-400/50 text-sm" placeholder="Contoh: Berdirinya PAKSI" />
                </div>
                <div>
                  <label className="block text-dark-300 text-xs font-medium mb-1">Deskripsi Lengkap</label>
                  <textarea rows="4" value={formData.deskripsi} onChange={e => setFormData({...formData, deskripsi: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-400/50 text-sm resize-none"></textarea>
                </div>
                <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-white/5">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl text-dark-300 hover:text-white text-sm font-medium">Batal</button>
                  <button type="submit" className="bg-gold-400 hover:bg-gold-500 text-dark-950 px-6 py-2.5 rounded-xl font-bold text-sm">Simpan</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-dark-900 border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">Hapus Event?</h3>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 rounded-lg text-dark-300 hover:text-white text-sm">Batal</button>
              <button onClick={handleDelete} className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm font-medium">Hapus</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminSejarah;
