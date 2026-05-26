import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import type { AuthUser, Role } from '../../common/types/role.type';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  async register(dto: RegisterDto) {
    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email.toLowerCase(),
        passwordHash,
        role: dto.role ?? 'PATIENT',
        profile: { create: { displayName: dto.displayName } },
      },
      select: { id: true, email: true, role: true, status: true },
    });
    return { user, ...this.sign({ sub: user.id, email: user.email, role: user.role as Role }) };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email.toLowerCase() } });
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return { user: { id: user.id, email: user.email, role: user.role, status: user.status }, ...this.sign({ sub: user.id, email: user.email, role: user.role as Role }) };
  }

  refresh(user: AuthUser) {
    return this.sign(user);
  }

  logout() {
    return { ok: true };
  }

  requestPasswordReset(email: string) {
    return { queued: true, email };
  }

  resetPassword() {
    return { reset: true };
  }

  verifyEmail() {
    return { verified: true };
  }

  verifyOtp() {
    return { verified: true };
  }

  private sign(user: AuthUser) {
    const accessToken = this.jwt.sign(user, {
      secret: this.config.get<string>('JWT_ACCESS_SECRET') ?? 'dev-access-secret',
      expiresIn: (this.config.get<string>('JWT_ACCESS_TTL') ?? '15m') as never,
    });
    const refreshToken = this.jwt.sign(user, {
      secret: this.config.get<string>('JWT_REFRESH_SECRET') ?? 'dev-refresh-secret',
      expiresIn: (this.config.get<string>('JWT_REFRESH_TTL') ?? '7d') as never,
    });
    return { accessToken, refreshToken };
  }
}
