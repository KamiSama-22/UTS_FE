import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar, MapPin, Pencil, Trash2 } from 'lucide-react';

interface Category {
  id: number;
  name: string;
}

interface Pembicara {
  id: number;
  name: string;
  title: string;
  avatar: string;
}

interface EventData {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  category: Category;
  pembicara: Pembicara;
}

interface DashboardEventProps {
  onEditAction?: (id: number) => void;
}

export const DashboardEvent: React.FC<DashboardEventProps> = ({ onEditAction }) => {
  const [events, setEvents] = useState<EventData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const navigate = useNavigate();

  // Ambil BASE_URL secara dinamis dari file .env Vite
  const BASE_URL = import.meta.env.VITE_API_URL;

  const muatUlangEvent = () => {
    setLoading(true);
    // Menggunakan backtick dan variabel BASE_URL dinamis
    fetch(`${BASE_URL}/api/events?t=${Date.now()}`)
      .then((res) => {
        if (!res.ok) throw new Error('Gagal mengambil data dari server');
        return res.json();
      })
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    muatUlangEvent();
  }, []);

  const eksekusiHapus = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus event ini?')) {
      // Menggunakan backtick dan variabel BASE_URL dinamis
      fetch(`${BASE_URL}/api/events/${id}`, {
        method: 'DELETE',
      })
        .then((res) => {
          if (!res.ok) throw new Error('Gagal menghapus data di backend');
          return res.json();
        })
        .then(() => {
          alert('Event berhasil dihapus!');
          muatUlangEvent();
        })
        .catch((err) => alert(err.message));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-950"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center border border-red-200">
        Gagal memuat event: {error}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-black text-gray-950 tracking-tight">Daftar Event Aktif</h1>
          <p className="text-sm text-gray-500">Manajemen informasi workshop dan festival informatika</p>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="px-4 py-2 bg-gray-100 text-gray-800 text-xs font-bold rounded-xl border border-gray-200">
            Total: {events.length} Event
          </span>
          <button
            onClick={() => navigate('/dashboard/event/create')}
            className="flex items-center gap-2 px-4 py-2 bg-gray-950 text-white text-xs font-bold rounded-xl hover:bg-gray-800 transition shadow-sm"
          >
            <Plus size={14} />
            Tambah Event Baru
          </button>
        </div>
      </div>

      {events.length === 0 ? (
        <div className="text-center py-12 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200 w-full">
          Belum ada data event di database.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div 
              key={event.id} 
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between group relative"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="px-3 py-1 bg-[#e7cfd5] text-gray-900 text-xs font-bold rounded-full">
                    {event.category?.name || 'Uncategorized'}
                  </span>
                  
                  <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={() => onEditAction && onEditAction(event.id)}
                      className="flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-[11px] font-bold hover:bg-gray-200 transition"
                      title="Edit Event"
                    >
                      <Pencil size={11} />
                      Edit
                    </button>
                    <button
                      onClick={() => eksekusiHapus(event.id)}
                      className="flex items-center gap-1 px-2 py-1 bg-red-50 text-red-600 rounded-md text-[11px] font-bold hover:bg-red-100 transition"
                      title="Hapus Event"
                    >
                      <Trash2 size={11} />
                      Hapus
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-950 line-clamp-2 mb-2 hover:text-gray-800 transition">
                  {event.title}
                </h3>
                
                <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                  {event.description}
                </p>

                <div className="space-y-2 border-t border-gray-50 pt-4 text-xs text-gray-500 font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-gray-400" />
                    <span>{new Date(event.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-gray-400" />
                    <span className="line-clamp-1">{event.location}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img 
                    src={event.pembicara?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb"} 
                    alt={event.pembicara?.name}
                    className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm"
                    onError={(e)=>{
                      (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=" + (event.pembicara?.name || "User");
                    }}
                  />
                  <div>
                    <h4 className="text-xs font-bold text-gray-950 line-clamp-1">
                      {event.pembicara?.name || 'No Speaker'}
                    </h4>
                    <p className="text-[10px] text-gray-400 font-medium line-clamp-1">
                      {event.pembicara?.title || 'Expert'}
                    </p>
                  </div>
                </div>
                
                <span className="text-[10px] text-gray-300 font-bold tracking-wider group-hover:text-gray-400 transition">
                  ID: #{event.id}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};