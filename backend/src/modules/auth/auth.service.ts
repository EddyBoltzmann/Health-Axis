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

  async register(dto: RegisterDto, context?: SessionContext) {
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
    return { user, ...(await this.createSession({ sub: user.id, email: user.email, role: user.role as Role, sid: '' }, context)) };
  }

  async login(dto: LoginDto, context?: SessionContext) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email.toLowerCase() } });
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return {
      user: { id: user.id, email: user.email, role: user.role, status: user.status },
      ...(await this.createSession({ sub: user.id, email: user.email, role: user.role as Role, sid: '' }, context)),
    };
  }

  me(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, role: true, status: true, profile: true },
    });
  }

  async refresh(user: AuthUser) {
    await this.touchSession(user.sid);
    return this.sign(user);
  }

  async logout(user?: AuthUser) {
    if (user?.sid) {
      await this.prisma.session.updateMany({
        where: { id: user.sid, userId: user.sub, revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }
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

  async touchSession(sessionId: string) {
    await this.prisma.session.updateMany({
      where: {
        id: sessionId,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      data: { lastActivityAt: new Date() },
    });
  }

  private async createSession(user: AuthUser, context?: SessionContext) {
    const expiresAt = new Date(Date.now() + this.absoluteTtlDays() * 24 * 60 * 60 * 1000);
    const session = await this.prisma.session.create({
      data: {
        userId: user.sub,
        refreshHash: 'pending',
        userAgent: context?.userAgent,
        ipAddress: context?.ipAddress,
        expiresAt,
      },
      select: { id: true },
    });
    const payload = { ...user, sid: session.id };
    const tokens = this.sign(payload);
    await this.prisma.session.update({
      where: { id: session.id },
      data: { refreshHash: await bcrypt.hash(tokens.refreshToken, 12) },
    });
    return { ...tokens, session: { id: session.id, expiresAt, idleTimeoutMinutes: this.idleTimeoutMinutes() } };
  }

  private sign(user: AuthUser) {
    const tokenTtl = `${this.absoluteTtlDays()}d`;
    const accessToken = this.jwt.sign(user, {
      secret: this.config.get<string>('JWT_ACCESS_SECRET') ?? 'dev-access-secret',
      expiresIn: tokenTtl as never,
    });
    const refreshToken = this.jwt.sign(user, {
      secret: this.config.get<string>('JWT_REFRESH_SECRET') ?? 'dev-refresh-secret',
      expiresIn: tokenTtl as never,
    });
    return { accessToken, refreshToken };
  }

  private idleTimeoutMinutes() {
    return Number(this.config.get<string>('SESSION_IDLE_TIMEOUT_MINUTES') ?? 15);
  }

  private absoluteTtlDays() {
    return Number(this.config.get<string>('SESSION_ABSOLUTE_TTL_DAYS') ?? 7);
  }
}

export type SessionContext = {
  userAgent?: string;
  ipAddress?: string;
};
