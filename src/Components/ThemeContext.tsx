import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { ThemeContext } from './useTheme';
import type { Theme } from './useTheme';
export function ThemeProvider({ children }: {
    children: ReactNode;
}) {
    const [theme, setTheme] = useState<Theme>(() => {
        try {
            const saved = localStorage.getItem('theme');
            if (saved === 'light' || saved === 'dark')
                return saved;
        }
        catch { /* Storage is optional. */ }
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#151610' : '#faf9f6');
        try {
            localStorage.setItem('theme', theme);
        }
        catch { /* Storage is optional. */ }
    }, [theme]);
    return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}
