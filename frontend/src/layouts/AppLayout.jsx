import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import ToastViewport from '../components/ui/ToastViewport.jsx';
import { storage } from '../helpers/storage.js';
import { config } from '../config/config.js';

/**
 * AppLayout — kerangka utama aplikasi (sidebar + navbar + konten + footer).
 * State collapse sidebar dipersistensi di localStorage.
 */
export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(() => storage.get(config.STORAGE_KEYS.SIDEBAR, false));
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSidebar = () => {
    setCollapsed((c) => {
      storage.set(config.STORAGE_KEYS.SIDEBAR, !c);
      return !c;
    });
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar onToggleSidebar={toggleSidebar} onToggleMobile={() => setMobileOpen(true)} />

        <main className="flex-1 px-3 py-5 sm:px-6">
          <div className="mx-auto max-w-[1400px]">
            <Outlet />
          </div>
        </main>

        <footer className="border-t border-border px-6 py-4 text-center text-sm text-muted">
          © {new Date().getFullYear()} {config.APP_NAME} — {config.APP_SUBTITLE} • v{config.APP_VERSION}
        </footer>
      </div>

      <ToastViewport />
    </div>
  );
}
