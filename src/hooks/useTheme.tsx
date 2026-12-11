import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { readStore, writeStore } from '@/lib/storage';

type Theme = 'light' | 'dark';
const Ctx = createContext<{ theme: Theme; toggle: () => void } | null>(null);

function initialTheme(): Theme {
    const stored = readStore<Theme | null>('theme', null);
    if (stored) return stored;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>(initialTheme);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        writeStore('theme', theme);
    }, [theme]);

    const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
    return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}

export function useTheme() {
    const v = useContext(Ctx);
    if (!v) throw new Error('useTheme must be used inside ThemeProvider');
    return v;
}
