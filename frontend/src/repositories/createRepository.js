import { config } from '../config/config.js';
import { MockRepository } from './MockRepository.js';
import { HttpRepository } from './HttpRepository.js';

/**
 * Factory titik-tunggal pemilihan sumber data.
 * ENABLE_MOCK = true  -> MockRepository (seed dari JSON lokal)
 * ENABLE_MOCK = false -> HttpRepository (REST API Express/FastAPI)
 *
 * @param {string} resource nama resource / endpoint
 * @param {Array|Object} seed data mock
 * @param {Object} options { idKey, latency, searchable }
 */
export function createRepository(resource, seed, options = {}) {
  return config.ENABLE_MOCK
    ? new MockRepository(resource, seed, options)
    : new HttpRepository(resource, options);
}

export default createRepository;
