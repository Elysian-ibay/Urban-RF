/**
 * Badge — label status kecil. `tone` mengikuti kelas urbanisasi & status umum.
 */
const TONES = {
  brand: 'bg-brand/12 text-brand',
  success: 'bg-success/15 text-success',
  warning: 'bg-warning/18 text-warning',
  danger: 'bg-danger/15 text-danger',
  info: 'bg-info/12 text-info',
  muted: 'bg-muted/15 text-muted',
};

// Peta kelas urbanisasi -> tone
const CLASS_TONE = { 0: 'brand', 1: 'success', 2: 'warning' };

export default function Badge({ children, tone = 'muted', dot = false, urbanClass }) {
  const resolved = urbanClass !== undefined ? CLASS_TONE[urbanClass] : tone;
  return (
    <span className={`badge ${TONES[resolved] || TONES.muted}`}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
