import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { config } from '../config/config.js';
import { storage } from '../helpers/storage.js';

const ThemeContext = createContext(null);

const THEME_META = {
  light: { label: 'Light', icon: 'bi-sun-fill' },
  dark: { label: 'Dark', icon: 'bi-moon-stars-fill' },
  cyberpunk: { label: 'Cyberpunk', icon: 'bi-lightning-charge-fill' },
};

/**
 * ThemeManager: mengelola 3 tema (light/dark/cyberpunk) via atribut data-theme
 * pada <html>, disimpan di localStorage. Penggantian tanpa reload.
 */
export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(
    () => storage.get(config.STORAGE_KEYS.THEME) || config.DEFAULT_THEME
  );

  const applyTheme = useCallback((next) => {
    document.documentElement.setAttribute('data-theme', next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const colors = { light: '#4f6ef7', dark: '#0b1120', cyberpunk: '#05010f' };
      meta.setAttribute('content', colors[next] || '#4f6ef7');
    }
  }, []);

  useEffect(() => {
    applyTheme(theme);
    storage.set(config.STORAGE_KEYS.THEME, theme);
  }, [theme, applyTheme]);

  const setTheme = useCallback(
    (next) => {
      if (config.THEMES.includes(next)) setThemeState(next);
    },
    []
  );

  const cycleTheme = useCallback(() => {
    setThemeState((curr) => {
      const idx = config.THEMES.indexOf(curr);
      return config.THEMES[(idx + 1) % config.THEMES.length];
    });
  }, []);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      cycleTheme,
      themes: config.THEMES,
      meta: THEME_META,
    }),
    [theme, setTheme, cycleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme harus dipakai di dalam <ThemeProvider>');
  return ctx;
}
