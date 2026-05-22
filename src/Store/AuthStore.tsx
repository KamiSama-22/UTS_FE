import { create } from 'zustand';

interface AuthState {
  isLoggedIn: boolean;
  nim: string | null;
  login: (nim: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  nim: null,

  login: (nim, password) => {
    if (nim.trim() === '24090131' && password === 'admin123') {
      set({ isLoggedIn: true, nim: nim });
      return true;
    }
    return false;
  },

  logout: () => set({ isLoggedIn: false, nim: null }),
}));