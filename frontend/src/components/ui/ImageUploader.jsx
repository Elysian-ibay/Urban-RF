import { useRef, useState } from 'react';
import { UploadService } from '../../services/UploadService.js';

/**
 * ImageUploader — komponen reusable upload gambar (drag & drop + klik + preview).
 * Dipakai untuk foto profil dan lampiran responden.
 *
 * @param {string} value  URL/DataURL gambar saat ini
 * @param {(res)=>void} onChange dipanggil dengan { url, name, size, type }
 * @param {string} folder folder tujuan (mock diabaikan, dipakai saat REST)
 */
export default function ImageUploader({ value, onChange, folder = 'general', label = 'Unggah Gambar', hint }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = async (file) => {
    setError(null);
    const validationError = UploadService.validate(file);
    if (validationError) {
      setError(validationError);
      return;
    }
    setBusy(true);
    try {
      const res = await UploadService.upload(file, { folder });
      onChange?.(res);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition ${
          dragOver ? 'border-brand bg-brand/5' : 'border-border hover:border-brand/60 hover:bg-elevate'
        }`}
      >
        {value ? (
          <img src={value} alt="Pratinjau" className="h-24 w-24 rounded-2xl object-cover shadow-soft" />
        ) : (
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand">
            <i className={`bi ${busy ? 'bi-arrow-repeat animate-spin' : 'bi-cloud-arrow-up'} text-2xl`} />
          </span>
        )}
        <span className="text-sm font-semibold">{busy ? 'Mengunggah…' : label}</span>
        <span className="text-xs text-muted">{hint || 'Seret & lepas atau klik • PNG/JPG/WEBP • maks 2 MB'}</span>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />

      {error && <p className="mt-2 text-xs font-medium text-danger">{error}</p>}
    </div>
  );
}
