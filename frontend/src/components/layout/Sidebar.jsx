import { NavLink } from 'react-router-dom';
import { navigation } from '../../router/navigation.js';
import { useAuth } from '../../core/AuthContext.jsx';
import { config } from '../../config/config.js';

/**
 * Sidebar — navigasi utama. Responsif: bisa collapse (desktop) & drawer (mobile).
 * Menu difilter berdasarkan peran pengguna.
 */
export default function Sidebar({ collapsed, mobileOpen, onCloseMobile }) {
  const { user, hasRole, logout } = useAuth();
  const items = navigation.filter((n) => !n.roles.length || hasRole(...n.roles));

  return (
    <>
      {/* Overlay untuk mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden" onClick={onCloseMobile} />
      )}

      <aside
        className={`fixed z-50 flex h-screen flex-col border-r border-border bg-surface transition-all duration-300
          lg:sticky lg:top-0 lg:translate-x-0
          ${collapsed ? 'lg:w-[76px]' : 'lg:w-64'}
          ${mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'}`}
      >
        {/* Brand */}
        <div className="flex h-16 items-center gap-3 px-4">
          <img src="/icons/logo.svg" alt="UrbanRF" className="h-9 w-9 shrink-0" />
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold leading-tight">{config.APP_NAME}</p>
              <p className="truncate text-[11px] text-muted">Random Forest</p>
            </div>
          )}
        </div>

        {!collapsed && <p className="px-5 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-muted">Menu</p>}

        {/* Nav */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : ''} ${collapsed ? 'lg:justify-center lg:px-0' : ''}`
              }
            >
              <i className={`bi ${item.icon} text-lg`} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer: user + logout */}
        <div className="border-t border-border p-3">
          <div className={`flex items-center gap-3 rounded-xl px-2 py-2 ${collapsed ? 'lg:justify-center' : ''}`}>
            <Avatar user={user} />
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{user?.name}</p>
                <p className="truncate text-xs capitalize text-muted">{user?.role}</p>
              </div>
            )}
          </div>
          <button
            onClick={logout}
            className={`nav-link mt-1 w-full text-danger hover:bg-danger/10 hover:text-danger ${
              collapsed ? 'lg:justify-center lg:px-0' : ''
            }`}
          >
            <i className="bi bi-box-arrow-right text-lg" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

function Avatar({ user }) {
  if (user?.avatar) {
    return <img src={user.avatar} alt={user.name} className="h-9 w-9 rounded-full object-cover" />;
  }
  const initials = (user?.name || '?')
    .split(' ')
    .slice(0, 2)
    .map((s) => s[0])
    .join('')
    .toUpperCase();
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-brand-contrast">
      {initials}
    </span>
  );
}
