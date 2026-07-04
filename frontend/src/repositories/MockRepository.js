import { BaseRepository } from './BaseRepository.js';

const clone = (v) => (typeof structuredClone === 'function' ? structuredClone(v) : JSON.parse(JSON.stringify(v)));
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Implementasi Repository berbasis data in-memory yang di-seed dari mock JSON.
 * Mensimulasikan latency jaringan + operasi CRUD + query (search/sort/paginate)
 * agar perilaku mirip REST API sungguhan.
 */
export class MockRepository extends BaseRepository {
  /**
   * @param {string} resource nama resource
   * @param {Array|Object} seed data awal (array = koleksi, object = dokumen tunggal)
   * @param {Object} options { idKey, latency, searchable }
   */
  constructor(resource, seed, options = {}) {
    super(resource);
    this.idKey = options.idKey || 'id';
    this.latency = options.latency ?? 250;
    this.searchable = options.searchable || null; // daftar field untuk pencarian teks
    this.isDocument = !Array.isArray(seed);
    this.data = clone(seed);
  }

  async #wait() {
    if (this.latency) await delay(this.latency);
  }

  #nextId() {
    const ids = this.data.map((r) => Number(r[this.idKey]) || 0);
    return (ids.length ? Math.max(...ids) : 0) + 1;
  }

  async document() {
    await this.#wait();
    return clone(this.data);
  }

  /**
   * @param {Object} params { search, sortBy, sortDir, page, pageSize, filters }
   * @returns {{ items, total, page, pageSize, totalPages }}
   */
  async list(params = {}) {
    await this.#wait();
    const { search = '', sortBy, sortDir = 'asc', page, pageSize, filters = {} } = params;
    let rows = clone(this.data);

    // Filter berbasis kolom (mis. { pendidikan: 'SMA/SMK' })
    for (const [key, val] of Object.entries(filters)) {
      if (val === undefined || val === null || val === '' || val === 'all') continue;
      rows = rows.filter((r) => String(r[key]) === String(val));
    }

    // Pencarian teks
    if (search && this.searchable) {
      const q = search.toLowerCase();
      rows = rows.filter((r) =>
        this.searchable.some((f) => String(r[f] ?? '').toLowerCase().includes(q))
      );
    }

    // Sorting
    if (sortBy) {
      rows.sort((a, b) => {
        const av = a[sortBy];
        const bv = b[sortBy];
        if (av == null) return 1;
        if (bv == null) return -1;
        const cmp = typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av).localeCompare(String(bv), 'id', { numeric: true });
        return sortDir === 'desc' ? -cmp : cmp;
      });
    }

    const total = rows.length;
    // Paginasi (opsional)
    if (page && pageSize) {
      const start = (page - 1) * pageSize;
      rows = rows.slice(start, start + pageSize);
      return { items: rows, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
    }
    return { items: rows, total, page: 1, pageSize: total, totalPages: 1 };
  }

  async get(id) {
    await this.#wait();
    const found = this.data.find((r) => String(r[this.idKey]) === String(id));
    return found ? clone(found) : null;
  }

  async create(payload) {
    await this.#wait();
    const record = { ...payload, [this.idKey]: this.#nextId() };
    this.data.unshift(record);
    return clone(record);
  }

  async update(id, payload) {
    await this.#wait();
    const idx = this.data.findIndex((r) => String(r[this.idKey]) === String(id));
    if (idx === -1) return null;
    this.data[idx] = { ...this.data[idx], ...payload, [this.idKey]: this.data[idx][this.idKey] };
    return clone(this.data[idx]);
  }

  async remove(id) {
    await this.#wait();
    const idx = this.data.findIndex((r) => String(r[this.idKey]) === String(id));
    if (idx === -1) return false;
    this.data.splice(idx, 1);
    return true;
  }
}

export default MockRepository;
