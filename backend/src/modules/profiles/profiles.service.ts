import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProfilesService {
  constructor(private readonly prisma: PrismaService) {}

  me(userId: string) {
    return this.prisma.profile.findUnique({ where: { userId } });
  }

  update(userId: string, data: Record<string, unknown>) {
    return this.prisma.profile.upsert({
      where: { userId },
      update: data,
      create: { userId, displayName: String(data.displayName ?? 'New user') },
    });
  }
}
