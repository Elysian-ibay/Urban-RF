import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';

/**
 * ComingSoon — halaman placeholder rapi untuk menu yang dibangun pada batch berikutnya.
 * Menjaga agar semua menu dapat diklik & tidak ada halaman kosong.
 *
 * @param {{title, icon, description, features?: string[], batch?: string}} props
 */
export default function ComingSoon({ title, icon = 'bi-hourglass-split', description, features = [], batch }) {
  return (
    <>
      <PageHeader title={title} subtitle={description} breadcrumb={[{ label: title }]} />

      <Card className="text-center">
        <div className="flex flex-col items-center gap-4 py-8">
          <span className="grid h-20 w-20 place-items-center rounded-3xl bg-brand/10 text-brand animate-pulse-glow">
            <i className={`bi ${icon} text-4xl`} />
          </span>
          <div>
            <h3 className="font-display text-xl font-bold">Segera Hadir</h3>
            <p className="mx-auto mt-1 max-w-md text-muted">
              Modul <span className="font-semibold text-content">{title}</span> sedang dikembangkan.
              {batch && <> Direncanakan pada <span className="font-semibold text-brand">{batch}</span>.</>}
            </p>
          </div>

          {features.length > 0 && (
            <div className="mt-2 w-full max-w-lg">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">Fitur yang direncanakan</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {features.map((f) => (
                  <div key={f} className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-left text-sm">
                    <i className="bi bi-check-circle-fill text-success" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </>
  );
}
