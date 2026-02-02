import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

type Theme = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'todolist-theme';

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: 'light' | 'dark') {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

export function ThemeToggle() {
  const [stored, setStored] = useState<Theme>(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === 'light' || v === 'dark' || v === 'system') return v;
    } catch {
      // ignore
    }
    return 'system';
  });

  const [resolved, setResolved] = useState<'light' | 'dark'>(() =>
    stored === 'system' ? getSystemTheme() : stored
  );

  useEffect(() => {
    const next = stored === 'system' ? getSystemTheme() : stored;
    applyTheme(next);
    setResolved(next);
  }, [stored]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, stored);
    } catch {
      // ignore
    }
  }, [stored]);

  useEffect(() => {
    if (stored !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      const next = mq.matches ? 'dark' : 'light';
      applyTheme(next);
      setResolved(next);
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [stored]);

  const cycle = () => {
    setStored((prev) => (prev === 'light' ? 'dark' : prev === 'dark' ? 'system' : 'light'));
  };

  return (
    <button
      type="button"
      onClick={cycle}
      className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 focus-ring dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-gray-200"
      aria-label={`テーマ: ${resolved === 'dark' ? 'ダーク' : 'ライト'}（クリックで切り替え）`}
    >
      {resolved === 'dark' ? <Sun size={20} strokeWidth={2} /> : <Moon size={20} strokeWidth={2} />}
    </button>
  );
}
