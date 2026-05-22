import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react';

interface Speaker {
  id: number;
  name: string;
  title: string;
}

export const DashboardSpeaker: React.FC = () => {
  const [speakers, setSpeakers] = useState<Speaker[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const navigate = useNavigate();

  const BASE_URL = import.meta.env.VITE_API_URL;

  // 1. GET: Mengambil data pembicara dari backend
  const fetchSpeakers = () => {
    fetch(`${BASE_URL}/api/pembicara`)
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat pembicara');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) setSpeakers(data);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchSpeakers();
  }, []);

  // 2. PUT: Menyimpan Perubahan Edit Pembicara
  const handleSaveEdit = async (id: number) => {
    if (!editName.trim() || !editTitle.trim()) return;

    try {
      const res = await fetch(`${BASE_URL}/api/pembicara/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editName.trim(), title: editTitle.trim() }),
      });
      if (!res.ok) throw new Error('Gagal memperbarui pembicara');
      setEditingId(null);
      fetchSpeakers();
    } catch (err) {
      console.error(err);
    }
  };

  // 3. DELETE: Menghapus Data Pembicara
  const handleDelete = async (id: number) => {
    if (!window.confirm('Yakin ingin menghapus pembicara ini?')) return;

    try {
      const res = await fetch(`${BASE_URL}/api/pembicara/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Gagal menghapus pembicara');
      fetchSpeakers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-black text-gray-950 tracking-tight">Daftar Pembicara</h1>
          <p className="text-sm text-gray-500">Manajemen data pemateri workshop dan festival</p>
        </div>
        <button
          onClick={() => navigate('/dashboard/speaker/create')}
          className="flex items-center gap-2 px-4 py-2 bg-gray-950 text-white text-xs font-bold rounded-xl hover:bg-gray-800 transition shadow-sm"
        >
          <Plus size={14} /> Tambah Pembicara
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
              <th className="p-4">ID</th>
              <th className="p-4">Nama Pembicara</th>
              <th className="p-4">Keahlian / Title</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700 divide-y divide-gray-50">
            {speakers.map((spk) => (
              <tr key={spk.id} className="hover:bg-gray-50/50 transition">
                <td className="p-4 font-mono text-xs text-gray-400">#{spk.id}</td>
                
                {editingId === spk.id ? (
                  <>
                    <td className="p-4">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="px-2 py-1 border border-gray-300 rounded-lg text-sm w-full"
                      />
                    </td>
                    <td className="p-4">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="px-2 py-1 border border-gray-300 rounded-lg text-sm w-full"
                      />
                    </td>
                    <td className="p-4 text-center flex justify-center gap-2 mt-1">
                      <button onClick={() => handleSaveEdit(spk.id)} className="text-green-600 hover:text-green-800 p-1">
                        <Check size={16} />
                      </button>
                      <button onClick={() => setEditingId(null)} className="text-red-600 hover:text-red-800 p-1">
                        <X size={16} />
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="p-4 font-bold text-gray-950">{spk.name}</td>
                    <td className="p-4 text-gray-500">{spk.title || 'Expert'}</td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => { setEditingId(spk.id); setEditName(spk.name); setEditTitle(spk.title); }}
                          className="p-1.5 text-gray-400 hover:text-gray-900 transition rounded-lg hover:bg-gray-50"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(spk.id)}
                          className="p-1.5 text-gray-400 hover:text-red-600 transition rounded-lg hover:bg-red-50"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};