import { config } from '../config/config.js';

/**
 * UploadService — menangani upload image.
 * Mode mock (dev): berkas dikonversi ke Data URL (base64) sehingga bisa langsung dipratinjau
 *                  & disimpan tanpa backend.
 * Mode produksi: unggah ke REST API (multipart) -> disimpan di Supabase Storage.
 */
const MAX_SIZE = 2 * 1024 * 1024; // 2 MB
const ACCEPTED = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

export const UploadService = {
  validate(file) {
    if (!file) return 'Tidak ada berkas dipilih.';
    if (!ACCEPTED.includes(file.type)) return 'Format harus PNG, JPG, atau WEBP.';
    if (file.size > MAX_SIZE) return 'Ukuran maksimal 2 MB.';
    return null;
  },

  /** @returns {Promise<{url, name, size, type}>} */
  async upload(file, { folder = 'general' } = {}) {
    const error = this.validate(file);
    if (error) throw new Error(error);

    if (config.ENABLE_MOCK) {
      const url = await toDataUrl(file);
      return { url, name: file.name, size: file.size, type: file.type, folder };
    }

    // Mode REST API (Express/FastAPI -> Supabase Storage)
    const form = new FormData();
    form.append('file', file);
    form.append('folder', folder);
    const res = await fetch(`${config.API_BASE_URL}/uploads`, { method: 'POST', body: form });
    if (!res.ok) throw new Error('Gagal mengunggah berkas.');
    return res.json();
  },
};

/** Konversi File -> Data URL (base64) untuk mode mock. */
function toDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Gagal membaca berkas.'));
    reader.readAsDataURL(file);
  });
}

export default UploadService;
