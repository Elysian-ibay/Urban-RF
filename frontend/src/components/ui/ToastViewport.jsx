import { useToast } from '../../core/ToastContext.jsx';

const TONE = {
  success: { icon: 'bi-check-circle-fill', ring: 'text-success' },
  error: { icon: 'bi-x-circle-fill', ring: 'text-danger' },
  warning: { icon: 'bi-exclamation-triangle-fill', ring: 'text-warning' },
  info: { icon: 'bi-info-circle-fill', ring: 'text-info' },
};

/**
 * ToastViewport — merender daftar toast dari ToastContext (pojok kanan atas).
 * Dipasang sekali di AppLayout.
 */
export default function ToastViewport() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[min(92vw,360px)] flex-col gap-2">
      {toasts.map((t) => {
        const tone = TONE[t.type] || TONE.info;
        return (
          <div
            key={t.id}
            className="glass pointer-events-auto flex items-start gap-3 p-3.5 shadow-card animate-slide-in"
            role="status"
          >
            <i className={`bi ${tone.icon} ${tone.ring} mt-0.5 text-lg`} />
            <div className="min-w-0 flex-1">
              {t.title && <p className="text-sm font-semibold">{t.title}</p>}
              <p className="text-sm text-muted">{t.message}</p>
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              className="text-muted hover:text-content"
              aria-label="Tutup"
            >
              <i className="bi bi-x-lg text-xs" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
