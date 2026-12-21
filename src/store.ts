import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Accent = 'navy' | 'emerald' | 'violet' | 'rose' | 'amber' | 'sky';
export type Theme = 'light' | 'dark';

export const ACCENTS: { id: Accent; label: string; swatch: string }[] = [
  { id: 'navy', label: 'Navy', swatch: '#4f86f2' },
  { id: 'emerald', label: 'Emerald', swatch: '#34d399' },
  { id: 'violet', label: 'Violet', swatch: '#a78bfa' },
  { id: 'rose', label: 'Rose', swatch: '#fb7199' },
  { id: 'amber', label: 'Amber', swatch: '#fbbf24' },
  { id: 'sky', label: 'Sky', swatch: '#38bdf8' },
];

interface DocsState {
  theme: Theme;
  accent: Accent;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  setAccent: (a: Accent) => void;
}

export const useDocs = create<DocsState>()(
  persist(
    (set) => ({
      theme: 'dark',
      accent: 'navy',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
      setAccent: (accent) => set({ accent }),
    }),
    { name: 'nebula-docs' },
  ),
);

/** Aplica tema e acento no <html>. */
export function applyTheme(theme: Theme, accent: Accent) {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  if (accent === 'navy') root.removeAttribute('data-accent');
  else root.setAttribute('data-accent', accent);
}
