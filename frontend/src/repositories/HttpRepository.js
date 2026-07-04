import { BaseRepository } from './BaseRepository.js';
import { config } from '../config/config.js';

/**
 * Implementasi Repository berbasis REST API (Express/FastAPI).
 * Dipakai otomatis saat config.ENABLE_MOCK = false.
 * Belum diaktifkan pada tahap frontend-only, tetapi antarmukanya sudah siap
 * sehingga migrasi ke backend cukup mengubah flag ENABLE_MOCK.
 */
export class HttpRepository extends BaseRepository {
  constructor(resource, options = {}) {
    super(resource);
    this.baseUrl = `${config.API_BASE_URL}/${resource}`.replace(/\/+$/, '');
    this.idKey = options.idKey || 'id';
  }

  #headers() {
    const session = JSON.parse(localStorage.getItem(config.STORAGE_KEYS.SESSION) || 'null');
    const headers = { 'Content-Type': 'application/json' };
    if (session?.token) headers.Authorization = `Bearer ${session.token}`;
    return headers;
  }

  async #request(url, init = {}) {
    const res = await fetch(url, { headers: this.#headers(), ...init });
    if (!res.ok) throw new Error(`HTTP ${res.status} pada ${url}`);
    if (res.status === 204) return null;
    return res.json();
  }

  async document() {
    return this.#request(this.baseUrl);
  }

  async list(params = {}) {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '' && typeof v !== 'object') qs.append(k, v);
    });
    if (params.filters) {
      Object.entries(params.filters).forEach(([k, v]) => {
        if (v !== undefined && v !== '' && v !== 'all') qs.append(k, v);
      });
    }
    const query = qs.toString();
    return this.#request(`${this.baseUrl}${query ? `?${query}` : ''}`);
  }

  get(id) {
    return this.#request(`${this.baseUrl}/${id}`);
  }

  create(payload) {
    return this.#request(this.baseUrl, { method: 'POST', body: JSON.stringify(payload) });
  }

  update(id, payload) {
    return this.#request(`${this.baseUrl}/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
  }

  async remove(id) {
    await this.#request(`${this.baseUrl}/${id}`, { method: 'DELETE' });
    return true;
  }
}

export default HttpRepository;
