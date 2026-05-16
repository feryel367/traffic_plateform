import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterInput } from './dto/register.input';
import { LoginInput } from './dto/login.input';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  // ── Register ──────────────────────────────────────────────────────────────
  async register(input: RegisterInput) {
    // Check email is not already taken
    const existing = await this.prisma.user.findUnique({ where: { email: input.email } });
    if (existing) throw new BadRequestException('Email already in use');

    // Hash password with argon2 (much stronger than bcrypt)
    const hashed = await argon2.hash(input.password);

    const user = await this.prisma.user.create({
      data: { email: input.email, password: hashed },
    });

    const accessToken = this.signToken(user);
    return { accessToken, user };
  }

  // ── Login ─────────────────────────────────────────────────────────────────
  async login(input: LoginInput) {
    const user = await this.prisma.user.findUnique({ where: { email: input.email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    // Verify the password against the stored argon2 hash
    const valid = await argon2.verify(user.password, input.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    const accessToken = this.signToken(user);
    return { accessToken, user };
  }

  // ── List all users (ADMIN only) ───────────────────────────────────────────
  async findAll() {
    return this.prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
  }

  // ── Update a user role (ADMIN only) ───────────────────────────────────────
  async updateRole(userId: string, role: 'ADMIN' | 'OPERATOR') {
    return this.prisma.user.update({
      where: { id: userId },
      data: { role },
    });
  }

  // ── Resolve federated entity by id ────────────────────────────────────────
  async findById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  // ── Internal: sign a JWT with id, email, role ─────────────────────────────
  private signToken(user: { id: string; email: string; role: string }) {
    return this.jwt.sign({ sub: user.id, email: user.email, role: user.role });
  }
}
