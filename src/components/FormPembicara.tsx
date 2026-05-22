import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const FormPembicara: React.FC = () => {
  const [name, setName] = useState('');
  const [expertise, setExpertise] = useState('');
  const navigate = useNavigate();

  // Ambil BASE_URL secara dinamis dari file .env Vite
  const BASE_URL = import.meta.env.VITE_API_URL;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // MEMPERBAIKI PAYLOAD: Sesuaikan nama properti ke backend
    const bodyData = {
      name: name,
      title: expertise, // Mengubah 'expertise' dari form menjadi 'title' sesuai tabel
      avatar: ""        // Memberikan nilai default kosong agar tidak error NOT NULL di database
    };

    // Menggunakan backtick dan variabel BASE_URL dinamis
    fetch(`${BASE_URL}/api/pembicara`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyData) // Kirim objek bodyData yang sudah disesuaikan
    })
    .then(res => {
      if (res.ok) {
        alert('Pembicara baru berhasil ditambahkan!');
        setName('');
        setExpertise('');
        navigate('/dashboard/event');
      } else {
        alert('Gagal menambahkan pembicara. Silakan cek struktur data backend.');
      }
    })
    .catch(err => console.error(err));
  };

  return (
    <div className="max-w-xl bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mx-auto">
      <h2 className="text-xl font-black text-gray-950 mb-6 tracking-tight">Form Tambah Pembicara</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nama Pembicara</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-gray-950 text-sm" required />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Keahlian / Bidang</label>
          <input type="text" value={expertise} onChange={e => setExpertise(e.target.value)} className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-gray-950 text-sm" placeholder="Contoh: UI/UX Designer, Fullstack" required />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate('/dashboard/event')} className="flex-1 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition text-sm">Batal</button>
          <button type="submit" className="flex-1 py-3 bg-gray-950 text-white font-bold rounded-xl hover:bg-gray-800 transition text-sm shadow-sm">Simpan Pembicara</button>
        </div>
      </form>
    </div>
  );
};