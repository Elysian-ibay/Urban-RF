import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlobalSearchService } from '../../services/GlobalSearchService.js';
import { useDebounce } from '../../utils/debounce.js';

/**
 * GlobalSearch — pencarian global di navbar (halaman, responden, prediksi).
 * Menampilkan dropdown hasil; klik hasil -> navigasi.
 */
export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const debounced = useDebounce(query, 300);
  const boxRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    if (debounced.trim().length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    GlobalSearchService.search(debounced).then((res) => {
      if (active) {
        setResults(res);
        setLoading(false);
        setOpen(true);
      }
    });
    return () => {
      active = false;
    };
  }, [debounced]);

  // Tutup dropdown saat klik di luar
  useEffect(() => {
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const go = (to) => {
    setOpen(false);
    setQuery('');
    navigate(to);
  };

  return (
    <div ref={boxRef} className="relative w-full max-w-md">
      <div className="relative">
        <i className="bi bi-search pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length && setOpen(true)}
          placeholder="Cari responden, prediksi, halaman…"
          className="field pl-10"
          aria-label="Pencarian global"
        />
        {loading && (
          <span className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-border border-t-brand" />
        )}
      </div>

      {open && results.length > 0 && (
        <div className="glass absolute z-50 mt-2 max-h-[60vh] w-full overflow-y-auto p-1.5 shadow-card animate-fade-in">
          {results.map((r, i) => (
            <button
              key={i}
              onClick={() => go(r.to)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-elevate"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                <i className={`bi ${r.icon}`} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{r.label}</span>
                {r.sub && <span className="block truncate text-xs text-muted">{r.sub}</span>}
              </span>
              <span className="shrink-0 rounded-md bg-elevate px-2 py-0.5 text-[10px] font-medium text-muted">
                {r.type}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
