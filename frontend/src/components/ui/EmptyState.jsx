/** EmptyState — tampilan saat data kosong / belum ada hasil. */
export default function EmptyState({ icon = 'bi-inbox', title = 'Tidak ada data', description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-4 py-12 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-elevate text-muted">
        <i className={`bi ${icon} text-3xl`} />
      </span>
      <h4 className="mt-2 text-base font-semibold">{title}</h4>
      {description && <p className="max-w-sm text-sm text-muted">{description}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
