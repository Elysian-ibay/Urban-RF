import { useEffect } from 'react';

/**
 * Modal — dialog reusable (overlay + panel). Tutup via tombol X, klik overlay, atau Esc.
 *
 * @param {{open, onClose, title, subtitle, icon, size, footer, children}} props
 * size: 'sm' | 'md' | 'lg' | 'xl'
 */
const SIZES = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' };

export default function Modal({ open, onClose, title, subtitle, icon, size = 'md', footer, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto p-4 sm:items-center">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      <div className={`card relative z-10 my-8 w-full ${SIZES[size]} animate-fade-in`}>
        <header className="flex items-start justify-between gap-3 border-b border-border p-5">
          <div className="flex items-center gap-3">
            {icon && (
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand">
                <i className={`bi ${icon} text-lg`} />
              </span>
            )}
            <div>
              <h3 className="font-display text-lg font-bold leading-tight">{title}</h3>
              {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost h-9 w-9 !p-0" aria-label="Tutup">
            <i className="bi bi-x-lg" />
          </button>
        </header>

        <div className="max-h-[70vh] overflow-y-auto p-5">{children}</div>

        {footer && <footer className="flex justify-end gap-2 border-t border-border p-4">{footer}</footer>}
      </div>
    </div>
  );
}
