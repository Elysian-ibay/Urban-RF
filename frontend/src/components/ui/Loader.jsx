/** Loader — spinner sederhana bertema. */
export default function Loader({ label = 'Memuat…', className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 py-10 text-muted ${className}`}>
      <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-border border-t-brand" />
      {label && <span className="text-sm">{label}</span>}
    </div>
  );
}
