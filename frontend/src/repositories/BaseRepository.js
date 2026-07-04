/**
 * Kontrak Repository. Semua repository (Mock maupun Http) mengimplementasikan
 * antarmuka yang sama sehingga Service tidak peduli sumber data-nya.
 *
 * Perpindahan mock -> REST API cukup mengganti implementasi di createRepository.js
 * tanpa menyentuh Service atau komponen UI.
 */
export class BaseRepository {
  constructor(resource) {
    this.resource = resource;
  }

  /* eslint-disable no-unused-vars */
  async list(params = {}) {
    throw new Error('list() belum diimplementasikan');
  }
  async get(id) {
    throw new Error('get() belum diimplementasikan');
  }
  async create(payload) {
    throw new Error('create() belum diimplementasikan');
  }
  async update(id, payload) {
    throw new Error('update() belum diimplementasikan');
  }
  async remove(id) {
    throw new Error('remove() belum diimplementasikan');
  }
  /** Untuk resource berbentuk dokumen tunggal (mis. dashboard, evaluasi). */
  async document() {
    throw new Error('document() belum diimplementasikan');
  }
  /* eslint-enable no-unused-vars */
}

export default BaseRepository;
