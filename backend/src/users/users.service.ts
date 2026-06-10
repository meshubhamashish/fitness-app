import { Injectable, NotFoundException } from '@nestjs/common';
import { JsonStorageService } from '../storage/json-storage.service';
import { UpdateUserDto } from './dto/user.dto';

const COLLECTION = 'users';

/** Full stored user record (includes secrets — never returned to clients). */
export interface User {
  id: string;
  email: string;
  passwordHash?: string;
  salt?: string;
  name: string;
  age: number;
  weight: number;
  height: number;
  goalCalories: number;
}

/** User shape safe to send to the client. */
export type PublicUser = Omit<User, 'passwordHash' | 'salt'>;

export function toPublicUser(user: User): PublicUser {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { passwordHash, salt, ...pub } = user;
  return pub;
}

@Injectable()
export class UsersService {
  constructor(private readonly storage: JsonStorageService) {}

  findAll(): PublicUser[] {
    return this.storage.getAll<User>(COLLECTION).map(toPublicUser);
  }

  findOne(id: string): PublicUser {
    const user = this.storage.getById<User>(COLLECTION, id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return toPublicUser(user);
  }

  /** Profile update — only profile fields, never email/password here. */
  update(id: string, dto: UpdateUserDto): PublicUser {
    const updated = this.storage.update<User>(COLLECTION, id, dto);
    if (!updated) throw new NotFoundException(`User ${id} not found`);
    return toPublicUser(updated);
  }
}
