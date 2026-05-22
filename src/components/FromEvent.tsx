import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const FormEvent: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  
  const [categories, setCategories] = useState<{id: number, name: string}[]>([]);
  const [speakers, setSpeakers] = useState<{id: number, name: string}[]>([]);
  
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSpeaker, setSelectedSpeaker] = useState('');

  const navigate = useNavigate();

  // Ambil BASE_URL secara dinamis dari file .env Vite
  const BASE_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    // Mengambil data kategori untuk dropdown pilihan
    fetch(`${BASE_URL}/api/categories`)
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error("Gagal load kategori:", err));

    // Mengambil data pembicara untuk dropdown pilihan
    fetch(`${BASE_URL}/api/pembicara`)
      .then(res => res.json())
      .then(data => setSpeakers(data)) 
      .catch(err => console.error("Gagal load pembicara:", err));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCategory || !selectedSpeaker) {
      alert('Pilih Kategori dan Pembicara terlebih dahulu!');
      return;
    }
    
    const bodyData = {
      title,
      description,
      date,
      location,
      categoryId: Number(selectedCategory),
      pembicaraId: Number(selectedSpeaker)
    };

    // Menyimpan data event baru ke backend secara dinamis
    fetch(`${BASE_URL}/api/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyData)
    })
    .then(res => {
      if(res.ok) {
        alert('Event baru berhasil disimpan murni ke Supabase!');
        navigate('/dashboard/event');
      } else {
        res.json().then(errData => {
          alert('Gagal menyimpan: ' + (errData.error || 'Terjadi kesalahan pada server'));
        });
      }
    })
    .catch(err => {
      alert('Koneksi ke backend gagal: ' + err.message);
    });
  };

  return (
    <div className="max-w-xl bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mx-auto">
      <h2 className="text-xl font-black text-gray-950 mb-6 tracking-tight">Form Tambah Event</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Judul Event</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-gray-950 text-sm" required />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Deskripsi</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-gray-950 text-sm h-24 resize-none" required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Tanggal</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-gray-950 text-sm" required />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Lokasi</label>
            <input type="text" value={location} onChange={e => setLocation(e.target.value)} className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-gray-950 text-sm" required />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Kategori Event (Dinamis)</label>
          <select 
            value={selectedCategory} 
            onChange={e => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2 border bg-white rounded-xl outline-none focus:ring-2 focus:ring-gray-950 text-sm"
            required
          >
            <option value="">-- Pilih Kategori --</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Pembicara (Dinamis)</label>
          <select 
            value={selectedSpeaker} 
            onChange={e => setSelectedSpeaker(e.target.value)}
            className="w-full px-3 py-2 border bg-white rounded-xl outline-none focus:ring-2 focus:ring-gray-950 text-sm"
            required
          >
            <option value="">-- Pilih Pembicara --</option>
            {speakers.map(spk => (
              <option key={spk.id} value={spk.id}>{spk.name}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-3 pt-2">
          <button 
            type="button"
            onClick={() => navigate('/dashboard/event')}
            className="flex-1 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition tracking-wide text-sm"
          >
            Batal
          </button>
          <button 
            type="submit" 
            className="flex-1 py-3 bg-gray-950 text-white font-bold rounded-xl hover:bg-gray-800 transition tracking-wide text-sm shadow-sm"
          >
            Simpan Data Event
          </button>
        </div>
      </form>
    </div>
  );
};