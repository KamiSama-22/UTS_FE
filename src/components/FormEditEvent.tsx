import React, { useState, useEffect } from 'react';

interface FormEditProps {
  eventId: number;
  onCancel: () => void;
  onSuccess: () => void;
}

export const FormEditEvent: React.FC<FormEditProps> = ({ eventId, onCancel, onSuccess }) => {
  // 1. State untuk input text & date biasa
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  
  const [categories, setCategories] = useState<{id: number, name: string}[]>([]);
  const [speakers, setSpeakers] = useState<{id: number, name: string}[]>([]);
  
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSpeaker, setSelectedSpeaker] = useState('');

  const BASE_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    // Mengambil data kategori untuk dropdown
    fetch(`${BASE_URL}/api/categories`)
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error("Gagal load kategori:", err));

    // Mengambil data pembicara untuk dropdown
    fetch(`${BASE_URL}/api/pembicara`)
      .then(res => res.json())
      .then(data => setSpeakers(data))
      .catch(err => console.error("Gagal load pembicara:", err));

    // Mengambil data detail event lama berdasarkan ID
    fetch(`${BASE_URL}/api/events`)
      .then(res => res.json())
      .then((data: any[]) => {
        const currentEvent = data.find(e => e.id === eventId);
        if (currentEvent) {
          setTitle(currentEvent.title);
          setDescription(currentEvent.description);
          if (currentEvent.date) {
            setDate(new Date(currentEvent.date).toISOString().split('T')[0]);
          }
          setLocation(currentEvent.location);
          setSelectedCategory(currentEvent.categoryId?.toString() || '');
          setSelectedSpeaker(currentEvent.pembicaraId?.toString() || '');
        }
      })
      .catch(err => console.error("Gagal mengambil data lama event:", err));
  }, [eventId]);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    
    const updatedData = {
      title,
      description,
      date,
      location,
      categoryId: Number(selectedCategory),
      pembicaraId: Number(selectedSpeaker)
    };

    // Melakukan request PUT untuk memperbarui data event
    fetch(`${BASE_URL}/api/events/${eventId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData)
    })
    .then(res => {
      if(res.ok) {
        alert('Data event berhasil diperbarui di database Supabase!');
        onSuccess();
      } else {
        alert('Gagal memperbarui data event.');
      }
    })
    .catch(err => console.error("Error saat PUT data:", err));
  };

  return (
    <div className="max-w-xl w-full bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <h2 className="text-xl font-black text-gray-950 mb-6 tracking-tight">Edit Data Event (ID: #{eventId})</h2>
      
      <form onSubmit={handleUpdate} className="space-y-4">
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
          <button type="submit" className="flex-1 py-3 bg-gray-950 text-white font-bold rounded-xl hover:bg-gray-800 transition tracking-wide text-sm shadow-sm">
            Simpan Perubahan
          </button>
          <button type="button" onClick={onCancel} className="px-5 py-3 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition text-sm">
            Batal
          </button>
        </div>
      </form>
    </div>
  );
};