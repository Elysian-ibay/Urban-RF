import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './router/ProtectedRoute.jsx';
import AppLayout from './layouts/AppLayout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import RespondentsPage from './pages/responden/RespondentsPage.jsx';
import Preprocessing from './pages/Preprocessing.jsx';
import RandomForest from './pages/RandomForest.jsx';
import Prediksi from './pages/Prediksi.jsx';
import Evaluasi from './pages/Evaluasi.jsx';
import Laporan from './pages/Laporan.jsx';
import Pengaturan from './pages/Pengaturan.jsx';
import NotFound from './pages/NotFound.jsx';

/**
 * Peta rute aplikasi.
 * - /login publik.
 * - Sisanya di bawah AppLayout + ProtectedRoute (butuh autentikasi).
 * - /pengaturan dibatasi peran admin.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/responden" element={<RespondentsPage />} />
        <Route path="/preprocessing" element={<Preprocessing />} />
        <Route path="/random-forest" element={<RandomForest />} />
        <Route path="/prediksi" element={<Prediksi />} />
        <Route path="/evaluasi" element={<Evaluasi />} />
        <Route path="/laporan" element={<Laporan />} />
        <Route
          path="/pengaturan"
          element={
            <ProtectedRoute roles={['admin']}>
              <Pengaturan />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
