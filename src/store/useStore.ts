import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  theme: 'light' | 'dark';
  selectedBairro: string | null;
  toggleTheme: () => void;
  setBairro: (bairro: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark', // Default to Dark as per user requirement
      selectedBairro: null,
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setBairro: (bairro) => set({ selectedBairro: bairro }),
    }),
    {
      name: 'mstelecom-storage',
    }
  )
);
