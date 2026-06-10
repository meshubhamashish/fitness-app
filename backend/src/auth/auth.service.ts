import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { JsonStorageService } from '../storage/json-storage.service';
import { PublicUser, User, toPublicUser } from '../users/users.service';
import { hashPassword, verifyPassword } from './password.util';
import { SignupDto, LoginDto } from './dto/auth.dto';

const COLLECTION = 'users';

@Injectable()
export class AuthService {
  constructor(private readonly storage: JsonStorageService) {}

  private findByEmail(email: string): User | undefined {
    const target = email.trim().toLowerCase();
    return this.storage
      .getAll<User>(COLLECTION)
      .find((u) => (u.email || '').toLowerCase() === target);
  }

  signup(dto: SignupDto): PublicUser {
    if (this.findByEmail(dto.email)) {
      throw new ConflictException('An account with this email already exists');
    }
    const { salt, passwordHash } = hashPassword(dto.password);
    const user: User = {
      id: uuid(),
      email: dto.email.trim().toLowerCase(),
      passwordHash,
      salt,
      name: dto.name,
      age: dto.age ?? 25,
      weight: dto.weight ?? 70,
      height: dto.height ?? 170,
      goalCalories: dto.goalCalories ?? 2000,
    };
    this.storage.create<User>(COLLECTION, user);
    return toPublicUser(user);
  }

  login(dto: LoginDto): PublicUser {
    const user = this.findByEmail(dto.email);
    if (!user || !verifyPassword(dto.password, user.salt, user.passwordHash)) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return toPublicUser(user);
  }
}
