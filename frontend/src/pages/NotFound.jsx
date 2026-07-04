import { Link } from 'react-router-dom';

/** Halaman 404. */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="font-display text-7xl font-extrabold text-brand">404</p>
      <h1 className="text-xl font-bold">Halaman tidak ditemukan</h1>
      <p className="max-w-sm text-muted">Halaman yang Anda cari tidak tersedia atau telah dipindahkan.</p>
      <Link to="/dashboard" className="btn-brand">
        <i className="bi bi-house-door" /> Kembali ke Dashboard
      </Link>
    </div>
  );
}
