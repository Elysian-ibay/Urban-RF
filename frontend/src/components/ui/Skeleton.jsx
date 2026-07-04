/** Skeleton — placeholder shimmer saat data dimuat. */
export default function Skeleton({ className = '', rounded = 'rounded-lg' }) {
  return (
    <div className={`relative overflow-hidden bg-elevate ${rounded} ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}
