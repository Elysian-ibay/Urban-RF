import { useTheme } from '../../core/ThemeContext.jsx';

/**
 * ThemeSwitcher — pemilih tema segmented (Light / Dark / Cyberpunk).
 * Mengganti tema tanpa reload; pilihan tersimpan di localStorage.
 */
export default function ThemeSwitcher({ compact = false }) {
  const { theme, setTheme, cycleTheme, themes, meta } = useTheme();

  if (compact) {
    // Mode tombol tunggal (cycle) untuk navbar sempit
    return (
      <button
        type="button"
        onClick={cycleTheme}
        title={`Tema: ${meta[theme].label}`}
        className="btn-ghost h-10 w-10 !p-0"
        aria-label="Ganti tema"
      >
        <i className={`bi ${meta[theme].icon} text-lg`} />
      </button>
    );
  }

  return (
    <div className="inline-flex rounded-xl border border-border bg-surface p-1">
      {themes.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => setTheme(t)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            theme === t ? 'bg-brand text-brand-contrast shadow-soft' : 'text-muted hover:text-content'
          }`}
        >
          <i className={`bi ${meta[t].icon}`} />
          <span className="hidden sm:inline">{meta[t].label}</span>
        </button>
      ))}
    </div>
  );
}
