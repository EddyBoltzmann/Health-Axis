import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import type { AuthUser } from '../../common/types/role.type';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),
        (request: { cookies?: Record<string, string> }) => request.cookies?.access_token ?? null,
      ]),
      ignoreExpiration: false,
      secretOrKey: config.get<string>('JWT_ACCESS_SECRET') ?? 'dev-access-secret',
    });
  }

  async validate(payload: AuthUser): Promise<AuthUser> {
    if (!payload.sid) {
      throw new UnauthorizedException('Session is missing');
    }

    const session = await this.prisma.session.findUnique({
      where: { id: payload.sid },
      select: { userId: true, expiresAt: true, revokedAt: true, lastActivityAt: true },
    });
    if (!session || session.userId !== payload.sub || session.revokedAt || session.expiresAt <= new Date()) {
      throw new UnauthorizedException('Session is closed');
    }

    const idleTimeoutMs = Number(this.config.get<string>('SESSION_IDLE_TIMEOUT_MINUTES') ?? 15) * 60 * 1000;
    const idleExpired = Date.now() - session.lastActivityAt.getTime() > idleTimeoutMs;
    if (idleExpired) {
      await this.prisma.session.updateMany({
        where: { id: payload.sid, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      throw new UnauthorizedException('Session expired due to inactivity');
    }

    await this.prisma.session.update({
      where: { id: payload.sid },
      data: { lastActivityAt: new Date() },
    });
    return payload;
  }
}
