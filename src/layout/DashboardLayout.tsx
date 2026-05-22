import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../Store/AuthStore';
import { User, Eye, Users, LayoutGrid, LogOut } from 'lucide-react';

const DashboardLayout: React.FC = () => {
  const { nim, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-gray-950 text-white flex flex-col justify-between p-6 h-screen sticky top-0 border-r border-gray-800">
        <div className="space-y-8">
          <div>
            <p className="text-[15px] text-gray-400 mt-1 font-medium">Event Management System</p>
          </div>

          <nav className="space-y-1.5">
            <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 px-3">
              Menu Utama
            </span>
            
            <Link 
              to="/dashboard"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${location.pathname === '/dashboard' ? 'bg-[#e7cfd5] text-gray-950 shadow-sm' : 'text-gray-400 hover:bg-gray-900 hover:text-white '}`}
            >
              <User size={16} />
              Biodata Anda
            </Link>

            <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider pt-4 mb-2 px-3">
              Manajemen Data
            </span>

            <Link 
              to="/dashboard/event"
              className={`flex items-center mb-5 gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${location.pathname.startsWith('/dashboard/event') ? 'bg-[#e7cfd5] text-gray-950 shadow-sm' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}
            >
              <Eye size={16} />
              Daftar Event
            </Link>

            <Link 
              to="/dashboard/speaker"
              className={`flex items-center gap-3 mb-5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${location.pathname.startsWith('/dashboard/speaker') ? 'bg-[#e7cfd5] text-gray-950 shadow-sm' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}
            >
              <Users size={16} />
              Daftar Pembicara
            </Link>

            <Link 
              to="/dashboard/category"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${location.pathname.startsWith('/dashboard/category') ? 'bg-[#e7cfd5] text-gray-950 shadow-sm' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}
            >
              <LayoutGrid size={16} />
              Daftar Kategori
            </Link>
          </nav>
        </div>

        <div className="border-t border-gray-900 pt-4 space-y-3">
          <div className="px-3 py-2 bg-gray-900 rounded-xl border border-gray-800">
            <p className="text-[10px] font-bold text-gray-500 uppercase">Akun Aktif</p>
            <p className="text-xs font-black text-green-400 tracking-wide truncate mt-0.5">NIM: {nim}</p>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-bold text-red-400 hover:bg-red-950/30 hover:text-red-300 rounded-xl transition duration-150"
          >
            <LogOut size={16} />
            Keluar Akun
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto max-w-5xl mx-auto w-full">
        <Outlet /> 
      </main>
    </div>
  );
};

export default DashboardLayout;