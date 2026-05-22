import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, X, Check } from 'lucide-react';

interface Category {
  id: number;
  name: string;
}

export const DashboardCategory: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Ambil BASE_URL secara dinamis dari file .env Vite
  const BASE_URL = import.meta.env.VITE_API_URL;

  // 1. GET: Ambil data dari backend
  const fetchCategories = () => {
    fetch(`${BASE_URL}/api/categories`)
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat kategori');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) setCategories(data);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 2. POST: Tambah Kategori
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    try {
      const res = await fetch(`${BASE_URL}/api/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCategoryName.trim() }),
      });
      if (!res.ok) throw new Error('Gagal menambah kategori');
      setNewCategoryName('');
      fetchCategories();
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 3. PUT: Simpan Perubahan Edit
  const handleSaveEdit = async (id: number) => {
    if (!editingName.trim()) return;

    try {
      const res = await fetch(`${BASE_URL}/api/categories/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editingName.trim() }),
      });
      if (!res.ok) throw new Error('Gagal mengupdate kategori');
      setEditingId(null);
      fetchCategories();
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 4. DELETE: Hapus Kategori
  const handleDelete = async (id: number) => {
    if (!window.confirm('Yakin ingin menghapus kategori ini?')) return;

    try {
      const res = await fetch(`${BASE_URL}/api/categories/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Gagal menghapus kategori');
      fetchCategories();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="mb-8 pb-4 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-gray-950 tracking-tight">Daftar Kategori</h1>
          <p className="text-sm text-gray-500">Kategori aktif untuk pengelompokan event</p>
        </div>
      </div>

      <form onSubmit={handleAddCategory} className="mb-6 flex gap-2 max-w-md">
        <input
          type="text"
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
          placeholder="Tambah kategori baru..."
          className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-gray-950 transition"
        />
        <button
          type="submit"
          className="flex items-center gap-1.5 px-4 py-2 bg-gray-950 text-white text-xs font-bold rounded-xl hover:bg-gray-800 transition"
        >
          <Plus size={14} /> Tambah
        </button>
      </form>

      {error && <p className="text-red-500 text-xs mb-4">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex justify-between items-center">
            {editingId === cat.id ? (
              <div className="flex items-center gap-2 w-full mr-2">
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  className="w-full px-2 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none"
                />
                <button onClick={() => handleSaveEdit(cat.id)} className="text-green-600 hover:text-green-800">
                  <Check size={16} />
                </button>
                <button onClick={() => setEditingId(null)} className="text-red-600 hover:text-red-800">
                  <X size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-950 text-sm">{cat.name}</span>
                  <span className="text-[10px] font-mono text-gray-400">ID: #{cat.id}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => { setEditingId(cat.id); setEditingName(cat.name); }}
                    className="p-1.5 text-gray-400 hover:text-gray-900 transition rounded-lg hover:bg-gray-50"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(cat.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 transition rounded-lg hover:bg-red-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};