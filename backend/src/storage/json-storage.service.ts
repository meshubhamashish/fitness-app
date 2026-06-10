import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Generic, injectable JSON-file storage service.
 *
 * Each "collection" maps to one JSON file inside the /data directory which
 * holds an array of records. Every record is expected to have an `id` field.
 *
 * Writes are performed synchronously (fs.writeFileSync) so concurrent requests
 * cannot interleave a partial write and corrupt the file.
 */
@Injectable()
export class JsonStorageService {
  /** Absolute path to the shared /data directory (project-root/data). */
  private readonly dataDir = path.resolve(process.cwd(), '..', 'data');

  constructor() {
    this.ensureDataDir();
  }

  private ensureDataDir(): void {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
  }

  private filePath(collection: string): string {
    return path.join(this.dataDir, `${collection}.json`);
  }

  /** True if the backing file already exists. Used by the seeder. */
  exists(collection: string): boolean {
    return fs.existsSync(this.filePath(collection));
  }

  /** Read the full array for a collection, creating an empty file if missing. */
  getAll<T = any>(collection: string): T[] {
    const file = this.filePath(collection);
    if (!fs.existsSync(file)) {
      this.writeAll(collection, []);
      return [];
    }
    try {
      const raw = fs.readFileSync(file, 'utf-8').trim();
      if (!raw) return [];
      return JSON.parse(raw) as T[];
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(`Failed to parse ${file}:`, err);
      return [];
    }
  }

  /** Overwrite the entire collection file (synchronous, pretty-printed). */
  writeAll<T = any>(collection: string, records: T[]): void {
    this.ensureDataDir();
    fs.writeFileSync(
      this.filePath(collection),
      JSON.stringify(records, null, 2),
      'utf-8',
    );
  }

  getById<T extends { id: string } = any>(
    collection: string,
    id: string,
  ): T | undefined {
    return this.getAll<T>(collection).find((r) => r.id === id);
  }

  create<T extends { id: string } = any>(collection: string, record: T): T {
    const records = this.getAll<T>(collection);
    records.push(record);
    this.writeAll(collection, records);
    return record;
  }

  update<T extends { id: string } = any>(
    collection: string,
    id: string,
    patch: Partial<T>,
  ): T | undefined {
    const records = this.getAll<T>(collection);
    const idx = records.findIndex((r) => r.id === id);
    if (idx === -1) return undefined;
    records[idx] = { ...records[idx], ...patch, id } as T;
    this.writeAll(collection, records);
    return records[idx];
  }

  delete(collection: string, id: string): boolean {
    const records = this.getAll<{ id: string }>(collection);
    const next = records.filter((r) => r.id !== id);
    if (next.length === records.length) return false;
    this.writeAll(collection, next);
    return true;
  }
}
