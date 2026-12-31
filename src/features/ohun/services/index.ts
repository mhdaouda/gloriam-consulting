import { LocalOhunRepository } from './localRepository';
import type { OhunRepository } from './repository';

let instance: OhunRepository | null = null;

/**
 * Factory returning the active Ohun repository.
 * Phase 1 always returns `LocalOhunRepository` (localStorage).
 */
export function getOhunRepository(): OhunRepository {
  if (!instance) {
    instance = new LocalOhunRepository();
  }
  return instance;
}
