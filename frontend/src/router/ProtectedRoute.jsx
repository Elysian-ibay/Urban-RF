import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../core/AuthContext.jsx';

/**
 * Guard rute: memastikan pengguna terautentikasi (dan opsional memiliki peran tertentu).
 * - Belum login -> redirect ke /login (menyimpan lokasi tujuan).
 * - Login tapi peran tidak sesuai -> redirect ke /dashboard.
 */
export default function ProtectedRoute({ children, roles = [] }) {
  const { isAuthenticated, hasRole } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (roles.length && !hasRole(...roles)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}
