import { GraduationCap, Code2, Palette, Sparkles, House, Baby } from 'lucide-react';

export const Biodata: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mt-6">
      <div className="h-32 bg-[#e7cfd5] w-full relative"></div>
      
      <div className="px-8 pb-8 relative flex flex-col items-center sm:items-start sm:flex-row gap-6 -mt-16">
        <img 
          src="https://i.pinimg.com/originals/d0/50/57/d05057ee644a72ff0d4ed6bcff98943f.jpg" 
          alt="Muhammad Irhash Syahid" 
          className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md relative z-10"
        />
        
        <div className="pt-16 sm:pt-20 text-center sm:text-left space-y-2 flex-1 ">
          <h1 className="text-2xl font-black text-gray-950 tracking-tight">Muhammad Irhash Syahid</h1>
          <p className="text-sm font-semibold text-gray-500 bg-gray-100 inline-block px-3 py-1 rounded-full">
            NIM: 24090131
          </p>
          <p className="text-sm font-semibold text-gray-500 bg-gray-100 inline-block px-3 py-1 rounded-full">
            Laki - laki
          </p>
          
          <div className="border-t border-gray-100 pt-4 mt-4 space-y-3 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <GraduationCap size={18} className="text-gray-400 shrink-0" />
              <span>D4 Teknik Informatika - Universitas Harkat Negeri Tegal</span>
            </div>
            <div className="flex items-center gap-3">
              <House size={18} className="text-gray-400 shrink-0" />
              <span>Alamat: Kajen, Talang, Kab.Tegal</span>
            </div>
            <div className="flex items-center gap-3">
              <Baby size={18} className="text-gray-400 shrink-0" />
              <span>Tanggal Lahir: 22 April 2006</span>
            </div>
            <div className="flex items-center gap-3">
              <Code2 size={18} className="text-gray-400 shrink-0" />
              <span>Mata Kuliah: Pemrograman Web (UTS Project)</span>
            </div>
            <div className="flex items-center gap-3">
              <Palette size={18} className="text-gray-400 shrink-0" />
              <span>Spesialisasi: UI/UX Design & Frontend development</span>
            </div>
          </div>
          
          <div className="flex items-center justify-center sm:justify-start gap-2 pt-4 border-t border-dashed border-gray-100 text-xs italic text-gray-400">
            <Sparkles size={12} className="text-gray-300" />
            <p>"Me gustas tu"</p>
          </div>
        </div>
      </div>
    </div>
  );
};