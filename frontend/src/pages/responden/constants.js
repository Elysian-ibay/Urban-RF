/** Opsi & metadata field untuk form/tabel Data Responden. */

export const PENDIDIKAN = ['SMA/SMK', 'D3', 'S1'];
export const PENDAPATAN = ['< 1 jt', '1 - 2 jt', '2 - 3 jt', '> 3 jt'];
export const PEKERJAAN = ['Pelajar', 'Petani', 'Wiraswasta', 'Buruh', 'Karyawan Swasta', 'Belum Bekerja'];
export const JENIS_KELAMIN = ['Laki-laki', 'Perempuan'];
export const DAERAH = [
  'Kab. Bandung', 'Kab. Garut', 'Kab. Cianjur', 'Kab. Sukabumi',
  'Kab. Tasikmalaya', 'Kab. Ciamis', 'Kab. Kuningan', 'Kab. Majalengka',
];
export const DATASET = [
  { value: 'training', label: 'Training' },
  { value: 'testing', label: 'Testing' },
];

export const STATUS_OPTIONS = [
  { value: 0, label: 'Tidak Urbanisasi' },
  { value: 1, label: 'Urbanisasi Menetap' },
  { value: 2, label: 'Urbanisasi Fleksibel' },
];

/** Fitur skala 1..5 yang dipakai model Random Forest. */
export const FEATURE_FIELDS = [
  { key: 'aspirasi_urbanisasi', label: 'Aspirasi Urbanisasi' },
  { key: 'kesempatan_kerja_desa', label: 'Kesempatan Kerja di Desa' },
  { key: 'persepsi_peluang_kota', label: 'Persepsi Peluang Kota' },
  { key: 'mobilitas_sosial', label: 'Mobilitas Sosial' },
  { key: 'jaringan_sosial', label: 'Jaringan Sosial' },
  { key: 'dukungan_lingkungan', label: 'Dukungan Lingkungan' },
  { key: 'kepemilikan_aset', label: 'Kepemilikan Aset' },
];

/** Kolom untuk ekspor Excel/PDF. */
export const EXPORT_COLUMNS = [
  { key: 'id', label: 'ID' },
  { key: 'nama', label: 'Nama' },
  { key: 'jenis_kelamin', label: 'Jenis Kelamin' },
  { key: 'usia', label: 'Usia' },
  { key: 'pendidikan', label: 'Pendidikan' },
  { key: 'pendapatan', label: 'Pendapatan' },
  { key: 'pekerjaan', label: 'Pekerjaan' },
  { key: 'daerah_asal', label: 'Daerah Asal' },
  { key: 'status_label', label: 'Status Urbanisasi' },
  { key: 'dataset', label: 'Dataset' },
];

export const EMPTY_RESPONDENT = {
  nama: '',
  jenis_kelamin: 'Laki-laki',
  usia: 20,
  pendidikan: 'SMA/SMK',
  pendapatan: '1 - 2 jt',
  pekerjaan: 'Pelajar',
  daerah_asal: 'Kab. Bandung',
  aspirasi_urbanisasi: 3,
  kesempatan_kerja_desa: 3,
  persepsi_peluang_kota: 3,
  mobilitas_sosial: 3,
  jaringan_sosial: 3,
  dukungan_lingkungan: 3,
  kepemilikan_aset: 3,
  status_urbanisasi: 0,
  dataset: 'training',
  foto: null,
};
