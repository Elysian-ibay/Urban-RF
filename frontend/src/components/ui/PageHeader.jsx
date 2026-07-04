import Breadcrumb from './Breadcrumb.jsx';

/**
 * PageHeader — judul halaman + subjudul + breadcrumb + area aksi (kanan).
 */
export default function PageHeader({ title, subtitle, breadcrumb = [], action }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {breadcrumb.length > 0 && (
          <div className="mb-2">
            <Breadcrumb items={breadcrumb} />
          </div>
        )}
        <h1 className="font-display text-2xl font-bold sm:text-[28px]">{title}</h1>
        {subtitle && <p className="mt-0.5 text-muted">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  );
}
