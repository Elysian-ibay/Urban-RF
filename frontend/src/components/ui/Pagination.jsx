/**
 * Pagination — navigasi halaman + info rentang data + pemilih ukuran halaman.
 */
export default function Pagination({ page, pageSize, total, totalPages, onPageChange, onPageSizeChange }) {
  if (!total) return null;
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  // Bangun daftar nomor halaman ringkas (dengan elipsis)
  const pages = [];
  const push = (p) => pages.push(p);
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) push(i);
  } else {
    push(1);
    if (page > 3) push('…');
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) push(i);
    if (page < totalPages - 2) push('…');
    push(totalPages);
  }

  return (
    <div className="flex flex-col items-center justify-between gap-3 pt-4 sm:flex-row">
      <div className="flex items-center gap-3 text-sm text-muted">
        <span>
          Menampilkan <b className="text-content">{start}</b>–<b className="text-content">{end}</b> dari{' '}
          <b className="text-content">{total}</b>
        </span>
        {onPageSizeChange && (
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="field !w-auto !py-1.5 !text-sm"
            aria-label="Baris per halaman"
          >
            {[10, 25, 50, 100].map((n) => (
              <option key={n} value={n}>{n} / hal</option>
            ))}
          </select>
        )}
      </div>

      <div className="flex items-center gap-1">
        <button
          className="btn-outline h-9 w-9 !p-0"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Sebelumnya"
        >
          <i className="bi bi-chevron-left" />
        </button>
        {pages.map((p, i) =>
          p === '…' ? (
            <span key={`e${i}`} className="px-2 text-muted">…</span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`h-9 min-w-9 rounded-xl px-3 text-sm font-medium transition ${
                p === page ? 'bg-brand text-brand-contrast shadow-soft' : 'border border-border hover:bg-elevate'
              }`}
            >
              {p}
            </button>
          )
        )}
        <button
          className="btn-outline h-9 w-9 !p-0"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label="Berikutnya"
        >
          <i className="bi bi-chevron-right" />
        </button>
      </div>
    </div>
  );
}
