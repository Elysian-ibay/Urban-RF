/**
 * Card — kontainer konten reusable dengan header opsional (judul, subjudul, aksi).
 */
export default function Card({ title, subtitle, action, icon, className = '', bodyClass = '', children }) {
  return (
    <section className={`card p-5 animate-fade-in ${className}`}>
      {(title || action) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {icon && (
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand/10 text-brand">
                <i className={`bi ${icon} text-lg`} />
              </span>
            )}
            <div>
              {title && <h3 className="text-base font-semibold leading-tight">{title}</h3>}
              {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
            </div>
          </div>
          {action}
        </header>
      )}
      <div className={bodyClass}>{children}</div>
    </section>
  );
}
