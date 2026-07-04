/**
 * StatCard — kartu statistik dashboard (ikon berwarna + angka besar + label + sub).
 * Meniru gaya kartu pada desain referensi.
 */
const TONES = {
  brand: 'bg-brand/12 text-brand',
  success: 'bg-success/12 text-success',
  warning: 'bg-warning/15 text-warning',
  info: 'bg-info/12 text-info',
  danger: 'bg-danger/12 text-danger',
};

export default function StatCard({ icon, value, label, sub, tone = 'brand', loading = false }) {
  return (
    <div className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${TONES[tone] || TONES.brand}`}>
        <i className={`bi ${icon} text-2xl`} />
      </span>
      <div className="min-w-0">
        {loading ? (
          <div className="h-7 w-16 animate-pulse rounded bg-elevate" />
        ) : (
          <div className="font-display text-2xl font-bold leading-none">{value}</div>
        )}
        <div className="mt-1 truncate text-sm font-medium text-muted">{label}</div>
        {sub && <div className="text-xs text-muted/80">{sub}</div>}
      </div>
    </div>
  );
}
