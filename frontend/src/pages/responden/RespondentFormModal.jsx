import { useEffect, useState } from 'react';
import Modal from '../../components/ui/Modal.jsx';
import ImageUploader from '../../components/ui/ImageUploader.jsx';
import { useAutosave } from '../../utils/autosave.js';
import { validate, required, numberRange } from '../../utils/validators.js';
import {
  PENDIDIKAN, PENDAPATAN, PEKERJAAN, JENIS_KELAMIN, DAERAH, DATASET,
  STATUS_OPTIONS, FEATURE_FIELDS, EMPTY_RESPONDENT,
} from './constants.js';

/**
 * RespondentFormModal — form tambah/edit responden dengan validasi + auto-save draft.
 * Draft hanya di-autosave saat mode tambah (bukan edit).
 */
export default function RespondentFormModal({ open, onClose, onSubmit, initial }) {
  const isEdit = !!initial?.id;
  const [form, setForm] = useState(EMPTY_RESPONDENT);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const autosave = useAutosave('respondent-form', form, { enabled: open && !isEdit });

  // Isi form saat modal dibuka (edit -> data awal, tambah -> draft tersimpan / kosong)
  useEffect(() => {
    if (!open) return;
    if (isEdit) {
      setForm({ ...EMPTY_RESPONDENT, ...initial });
    } else {
      const draft = autosave.restore();
      setForm(draft || EMPTY_RESPONDENT);
    }
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initial]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e) => {
    e.preventDefault();
    const { valid, errors: errs } = validate(form, {
      nama: [required('Nama')],
      usia: [numberRange(10, 60, 'Usia')],
    });
    setErrors(errs);
    if (!valid) return;

    setSaving(true);
    try {
      const status = Number(form.status_urbanisasi);
      const payload = {
        ...form,
        usia: Number(form.usia),
        status_urbanisasi: status,
        status_label: STATUS_OPTIONS[status].label,
      };
      FEATURE_FIELDS.forEach((f) => (payload[f.key] = Number(form[f.key])));
      await onSubmit(payload, isEdit);
      if (!isEdit) autosave.clear();
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      icon={isEdit ? 'bi-pencil-square' : 'bi-person-plus'}
      title={isEdit ? 'Edit Responden' : 'Tambah Responden'}
      subtitle={isEdit ? `Memperbarui data #${initial.id}` : 'Isi data responden baru'}
      footer={
        <>
          <button type="button" className="btn-outline" onClick={onClose}>Batal</button>
          <button type="submit" form="respondent-form" className="btn-brand" disabled={saving}>
            {saving ? <i className="bi bi-arrow-repeat animate-spin" /> : <i className="bi bi-check-lg" />}
            {isEdit ? 'Simpan Perubahan' : 'Simpan'}
          </button>
        </>
      }
    >
      <form id="respondent-form" onSubmit={submit} className="space-y-5">
        {!isEdit && autosave.savedAt && (
          <p className="flex items-center gap-1.5 text-xs text-success">
            <i className="bi bi-cloud-check" /> Draft tersimpan otomatis {autosave.savedAt.toLocaleTimeString('id-ID')}
          </p>
        )}

        {/* Foto */}
        <div className="flex flex-col items-center gap-2">
          <ImageUploader
            value={form.foto}
            onChange={(res) => set('foto', res.url)}
            folder="respondents"
            label="Foto Responden (opsional)"
          />
        </div>

        {/* Identitas */}
        <fieldset className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Nama Lengkap" error={errors.nama} className="sm:col-span-2">
            <input className="field" value={form.nama} onChange={(e) => set('nama', e.target.value)} placeholder="Nama responden" />
          </Field>
          <Field label="Jenis Kelamin">
            <select className="field" value={form.jenis_kelamin} onChange={(e) => set('jenis_kelamin', e.target.value)}>
              {JENIS_KELAMIN.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field label="Usia" error={errors.usia}>
            <input type="number" className="field" value={form.usia} onChange={(e) => set('usia', e.target.value)} min={10} max={60} />
          </Field>
          <Field label="Pendidikan">
            <select className="field" value={form.pendidikan} onChange={(e) => set('pendidikan', e.target.value)}>
              {PENDIDIKAN.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field label="Pendapatan Keluarga">
            <select className="field" value={form.pendapatan} onChange={(e) => set('pendapatan', e.target.value)}>
              {PENDAPATAN.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field label="Pekerjaan">
            <select className="field" value={form.pekerjaan} onChange={(e) => set('pekerjaan', e.target.value)}>
              {PEKERJAAN.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field label="Daerah Asal">
            <select className="field" value={form.daerah_asal} onChange={(e) => set('daerah_asal', e.target.value)}>
              {DAERAH.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </fieldset>

        {/* Fitur skala 1-5 */}
        <div>
          <p className="mb-2 text-sm font-semibold">Fitur Penilaian (skala 1–5)</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FEATURE_FIELDS.map((f) => (
              <div key={f.key} className="rounded-xl border border-border bg-surface p-3">
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-sm">{f.label}</label>
                  <span className="badge bg-brand/12 text-brand">{form[f.key]}</span>
                </div>
                <input
                  type="range" min={1} max={5} step={1}
                  value={form[f.key]}
                  onChange={(e) => set(f.key, Number(e.target.value))}
                  className="w-full accent-brand"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Label & dataset */}
        <fieldset className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Status Urbanisasi (Label)">
            <select className="field" value={form.status_urbanisasi} onChange={(e) => set('status_urbanisasi', Number(e.target.value))}>
              {STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label} ({o.value})</option>)}
            </select>
          </Field>
          <Field label="Dataset">
            <select className="field" value={form.dataset} onChange={(e) => set('dataset', e.target.value)}>
              {DATASET.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </Field>
        </fieldset>
      </form>
    </Modal>
  );
}

function Field({ label, error, className = '', children }) {
  return (
    <div className={className}>
      <label className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}
