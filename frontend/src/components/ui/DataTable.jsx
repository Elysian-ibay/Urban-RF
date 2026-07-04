import Skeleton from './Skeleton.jsx';
import EmptyState from './EmptyState.jsx';

/**
 * DataTable — tabel presentasional reusable dengan header sortable.
 *
 * @param {Array<{key,label,sortable?,align?,render?,className?}>} columns
 * @param {Array} rows
 * @param {string} rowKey  properti unik baris (default 'id')
 * @param {{by,dir}} sort  state sorting aktif
 * @param {(key)=>void} onSort
 * @param {boolean} loading
 * @param {object} empty   props untuk EmptyState
 */
export default function DataTable({
  columns,
  rows,
  rowKey = 'id',
  sort,
  onSort,
  loading = false,
  empty = {},
}) {
  const align = (a) => (a === 'right' ? 'text-right' : a === 'center' ? 'text-center' : 'text-left');

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-xs uppercase tracking-wide text-muted">
            {columns.map((c) => (
              <th key={c.key} className={`whitespace-nowrap px-3 py-2.5 font-semibold ${align(c.align)}`}>
                {c.sortable ? (
                  <button
                    onClick={() => onSort?.(c.key)}
                    className="inline-flex items-center gap-1 hover:text-content"
                  >
                    {c.label}
                    <i
                      className={`bi text-[10px] ${
                        sort?.by === c.key
                          ? sort.dir === 'asc'
                            ? 'bi-caret-up-fill text-brand'
                            : 'bi-caret-down-fill text-brand'
                          : 'bi-arrow-down-up opacity-40'
                      }`}
                    />
                  </button>
                ) : (
                  c.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <tr key={i} className="border-b border-border/50">
                {columns.map((c) => (
                  <td key={c.key} className="px-3 py-3">
                    <Skeleton className="h-4 w-full" />
                  </td>
                ))}
              </tr>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-6">
                <EmptyState {...empty} />
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row[rowKey]} className="border-b border-border/60 last:border-0 hover:bg-elevate/60">
                {columns.map((c) => (
                  <td key={c.key} className={`px-3 py-2.5 ${align(c.align)} ${c.className || ''}`}>
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
