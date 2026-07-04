import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import Swal from 'sweetalert2';

const ToastContext = createContext(null);

let idSeq = 0;

/**
 * Sistem notifikasi terpusat:
 * - toast()  -> notifikasi ringan (pojok layar, auto-dismiss)
 * - alert()  -> dialog SweetAlert2 (info/success/error/warning)
 * - confirm()-> dialog konfirmasi (mengembalikan boolean)
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (message, { type = 'info', title, duration = 3500 } = {}) => {
      const id = ++idSeq;
      setToasts((list) => [...list, { id, message, type, title }]);
      if (duration > 0) setTimeout(() => dismiss(id), duration);
      return id;
    },
    [dismiss]
  );

  const alert = useCallback(
    (message, { type = 'info', title } = {}) =>
      Swal.fire({
        icon: type,
        title: title || '',
        text: message,
        confirmButtonColor: '#4f6ef7',
        heightAuto: false,
      }),
    []
  );

  const confirm = useCallback(
    async (message, { title = 'Konfirmasi', confirmText = 'Ya', cancelText = 'Batal' } = {}) => {
      const res = await Swal.fire({
        icon: 'question',
        title,
        text: message,
        showCancelButton: true,
        confirmButtonText: confirmText,
        cancelButtonText: cancelText,
        confirmButtonColor: '#4f6ef7',
        cancelButtonColor: '#94a3b8',
        heightAuto: false,
      });
      return res.isConfirmed;
    },
    []
  );

  const value = useMemo(
    () => ({ toasts, toast, alert, confirm, dismiss }),
    [toasts, toast, alert, confirm, dismiss]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast harus dipakai di dalam <ToastProvider>');
  return ctx;
}
