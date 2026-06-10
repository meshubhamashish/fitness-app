import { Injectable, OnModuleInit } from '@nestjs/common';
import { JsonStorageService } from '../storage/json-storage.service';
import { FOODS_SEED } from './foods.seed';
import { EXERCISES_SEED } from './exercises.seed';
import { hashPassword } from '../auth/password.util';
import { User } from '../users/users.service';

/** Default demo account — log in to see the pre-existing sample data. */
export const DEMO_CREDENTIALS = {
  id: 'user-1',
  email: 'demo@fitness.app',
  password: 'demo1234',
  name: 'Demo User',
  age: 28,
  weight: 70,
  height: 175,
  goalCalories: 2200,
};

/**
 * Seeds / migrates the JSON data files on startup.
 * - Catalog files (foods/exercises) are MERGED: any seed item whose id is
 *   missing gets appended, so new catalog additions show up without wiping
 *   user-added or edited entries.
 * - Ensures a demo user with login credentials exists.
 */
@Injectable()
export class SeedService implements OnModuleInit {
  constructor(private readonly storage: JsonStorageService) {}

  onModuleInit(): void {
    this.mergeCatalog('foods', FOODS_SEED);
    this.mergeCatalog('exercises', EXERCISES_SEED);
    this.ensureDemoUser();

    if (!this.storage.exists('food-log')) this.storage.writeAll('food-log', []);
    if (!this.storage.exists('exercise-log'))
      this.storage.writeAll('exercise-log', []);
  }

  /** Append any seed items whose id is not already present. */
  private mergeCatalog<T extends { id: string }>(
    collection: string,
    seed: T[],
  ): void {
    const existing = this.storage.getAll<T>(collection);
    const ids = new Set(existing.map((r) => r.id));
    const missing = seed.filter((r) => !ids.has(r.id));
    if (missing.length === 0 && existing.length > 0) return;
    const merged = [...existing, ...missing];
    this.storage.writeAll(collection, merged);
    // eslint-disable-next-line no-console
    console.log(
      `🌱 ${collection}: ${existing.length} existing + ${missing.length} new = ${merged.length}`,
    );
  }

  private ensureDemoUser(): void {
    const users = this.storage.getAll<User>('users');
    const existing = users.find((u) => u.id === DEMO_CREDENTIALS.id);
    const { salt, passwordHash } = hashPassword(DEMO_CREDENTIALS.password);

    if (!existing) {
      this.storage.create<User>('users', {
        id: DEMO_CREDENTIALS.id,
        email: DEMO_CREDENTIALS.email,
        passwordHash,
        salt,
        name: DEMO_CREDENTIALS.name,
        age: DEMO_CREDENTIALS.age,
        weight: DEMO_CREDENTIALS.weight,
        height: DEMO_CREDENTIALS.height,
        goalCalories: DEMO_CREDENTIALS.goalCalories,
      });
      // eslint-disable-next-line no-console
      console.log(
        `🌱 Seeded demo user (${DEMO_CREDENTIALS.email} / ${DEMO_CREDENTIALS.password})`,
      );
      return;
    }

    // Migrate an older default user that has no credentials yet.
    if (!existing.passwordHash || !existing.email) {
      this.storage.update<User>('users', existing.id, {
        email: existing.email || DEMO_CREDENTIALS.email,
        passwordHash,
        salt,
      });
      // eslint-disable-next-line no-console
      console.log(
        `🔑 Added login credentials to existing user-1 (${existing.email || DEMO_CREDENTIALS.email} / ${DEMO_CREDENTIALS.password})`,
      );
    }
  }
}
