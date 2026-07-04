import Modal from '../../components/ui/Modal.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { FEATURE_FIELDS } from './constants.js';

/** RespondentDetailModal — menampilkan detail lengkap satu responden (read-only). */
export default function RespondentDetailModal({ open, onClose, data, onEdit }) {
  if (!data) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      icon="bi-person-vcard"
      title={data.nama}
      subtitle={`Responden #${data.id} • ${data.daerah_asal}`}
      footer={
        <>
          <button className="btn-outline" onClick={onClose}>Tutup</button>
          <button className="btn-brand" onClick={() => onEdit(data)}>
            <i className="bi bi-pencil-square" /> Edit
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-5 sm:flex-row">
        <div className="flex flex-col items-center gap-2">
          {data.foto ? (
            <img src={data.foto} alt={data.nama} className="h-28 w-28 rounded-2xl object-cover shadow-soft" />
          ) : (
            <span className="grid h-28 w-28 place-items-center rounded-2xl bg-brand/10 text-3xl font-bold text-brand">
              {data.nama?.[0]}
            </span>
          )}
          <Badge urbanClass={data.status_urbanisasi} dot>{data.status_label}</Badge>
        </div>

        <div className="flex-1">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {[
              ['Jenis Kelamin', data.jenis_kelamin],
              ['Usia', `${data.usia} tahun`],
              ['Pendidikan', data.pendidikan],
              ['Pendapatan', data.pendapatan],
              ['Pekerjaan', data.pekerjaan],
              ['Dataset', data.dataset],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-muted">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-sm font-semibold">Fitur Penilaian (1–5)</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {FEATURE_FIELDS.map((f) => (
            <div key={f.key} className="flex items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2">
              <span className="flex-1 text-sm">{f.label}</span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span
                    key={n}
                    className={`h-2 w-2 rounded-full ${n <= data[f.key] ? 'bg-brand' : 'bg-border'}`}
                  />
                ))}
              </div>
              <span className="w-4 text-right text-sm font-semibold">{data[f.key]}</span>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}
