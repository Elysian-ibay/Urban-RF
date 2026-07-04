import { Link } from 'react-router-dom';

/** Breadcrumb — jejak navigasi. items: [{ label, to }]. Item terakhir aktif. */
export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex items-center gap-1.5 text-sm text-muted" aria-label="Breadcrumb">
      <Link to="/dashboard" className="hover:text-content">
        <i className="bi bi-house-door" />
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <i className="bi bi-chevron-right text-[10px] opacity-60" />
          {item.to && i < items.length - 1 ? (
            <Link to={item.to} className="hover:text-content">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-content">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
