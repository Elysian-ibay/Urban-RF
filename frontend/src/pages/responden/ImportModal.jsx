import { useRef, useState } from 'react';
import Modal from '../../components/ui/Modal.jsx';
import { parseSpreadsheet } from '../../helpers/export.js';
import { STATUS_OPTIONS } from './constants.js';

/**
 * ImportModal — impor responden dari Excel/CSV dengan pratinjau sebelum simpan.
 * Kolom yang dikenali: nama, jenis_kelamin, usia, pendidikan, pendapatan,
 * pekerjaan, daerah_asal, status_urbanisasi/Status Urbanisasi, dataset.
 */
export default function ImportModal({ open, onClose, onImport }) {
  const inputRef = useRef(null);
  const [rows, setRows] = useState([]);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const reset = () => {
    setRows([]);
    setFileName('');
    setError(null);
  };

  const handleFile = async (file) => {
    setError(null);
    try {
      const parsed = await parseSpreadsheet(file);
      if (!parsed.length) throw new Error('Berkas kosong atau format tidak dikenali.');
      const normalized = parsed.map(normalizeRow);
      setRows(normalized);
      setFileName(file.name);
    } catch (e) {
      setError(e.message);
    }
  };

  const doImport = async () => {
    setSaving(true);
    try {
      await onImport(rows);
      reset();
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={() => { reset(); onClose(); }}
      size="lg"
      icon="bi-file-earmark-arrow-up"
      title="Import Data Responden"
      subtitle="Unggah berkas Excel (.xlsx) atau CSV"
      footer={
        <>
          <button className="btn-outline" onClick={() => { reset(); onClose(); }}>Batal</button>
          <button className="btn-brand" onClick={doImport} disabled={!rows.length || saving}>
            {saving ? <i className="bi bi-arrow-repeat animate-spin" /> : <i className="bi bi-download" />}
            Import {rows.length ? `(${rows.length})` : ''}
          </button>
        </>
      }
    >
      {!rows.length ? (
        <button
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-border p-8 text-center hover:border-brand/60 hover:bg-elevate"
        >
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand">
            <i className="bi bi-cloud-arrow-up text-2xl" />
          </span>
          <span className="font-semibold">Pilih berkas Excel / CSV</span>
          <span className="text-xs text-muted">Baris pertama = header kolom</span>
        </button>
      ) : (
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm">
            <i className="bi bi-file-earmark-check text-success" />
            <b>{fileName}</b> — {rows.length} baris siap diimpor
            <button onClick={reset} className="ml-auto text-xs text-brand hover:underline">Ganti berkas</button>
          </p>
          <div className="max-h-72 overflow-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-surface text-xs uppercase text-muted">
                <tr>
                  <th className="px-3 py-2 text-left">Nama</th>
                  <th className="px-3 py-2 text-left">Usia</th>
                  <th className="px-3 py-2 text-left">Pendidikan</th>
                  <th className="px-3 py-2 text-left">Status</th>
                  <th className="px-3 py-2 text-left">Dataset</th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 50).map((r, i) => (
                  <tr key={i} className="border-t border-border/60">
                    <td className="px-3 py-1.5">{r.nama}</td>
                    <td className="px-3 py-1.5">{r.usia}</td>
                    <td className="px-3 py-1.5">{r.pendidikan}</td>
                    <td className="px-3 py-1.5">{r.status_label}</td>
                    <td className="px-3 py-1.5">{r.dataset}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {error && <p className="mt-3 text-sm text-danger"><i className="bi bi-exclamation-circle" /> {error}</p>}

      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls,.csv"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
    </Modal>
  );
}

/** Petakan baris mentah (header bebas) ke bentuk responden standar. */
function normalizeRow(raw) {
  const g = (...keys) => {
    for (const k of keys) {
      const found = Object.keys(raw).find((rk) => rk.toLowerCase().trim() === k.toLowerCase());
      if (found && raw[found] !== '') return raw[found];
    }
    return undefined;
  };
  const statusRaw = g('status_urbanisasi', 'Status Urbanisasi', 'status', 'label');
  let status = Number(statusRaw);
  if (Number.isNaN(status)) {
    const found = STATUS_OPTIONS.find((s) => String(statusRaw).toLowerCase().includes(s.label.toLowerCase()));
    status = found ? found.value : 0;
  }
  return {
    nama: g('nama', 'name') || 'Tanpa Nama',
    jenis_kelamin: g('jenis_kelamin', 'Jenis Kelamin', 'gender') || 'Laki-laki',
    usia: Number(g('usia', 'age')) || 20,
    pendidikan: g('pendidikan', 'education') || 'SMA/SMK',
    pendapatan: g('pendapatan', 'Pendapatan') || '1 - 2 jt',
    pekerjaan: g('pekerjaan', 'job') || 'Pelajar',
    daerah_asal: g('daerah_asal', 'Daerah Asal', 'daerah') || '-',
    aspirasi_urbanisasi: Number(g('aspirasi_urbanisasi')) || 3,
    kesempatan_kerja_desa: Number(g('kesempatan_kerja_desa')) || 3,
    persepsi_peluang_kota: Number(g('persepsi_peluang_kota')) || 3,
    mobilitas_sosial: Number(g('mobilitas_sosial')) || 3,
    jaringan_sosial: Number(g('jaringan_sosial')) || 3,
    dukungan_lingkungan: Number(g('dukungan_lingkungan')) || 3,
    kepemilikan_aset: Number(g('kepemilikan_aset')) || 3,
    status_urbanisasi: status,
    status_label: STATUS_OPTIONS[status]?.label || STATUS_OPTIONS[0].label,
    dataset: (g('dataset') || 'training').toLowerCase().includes('test') ? 'testing' : 'training',
    foto: null,
  };
}
