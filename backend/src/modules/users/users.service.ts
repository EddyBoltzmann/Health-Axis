import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.user.findMany({
      where: { deletedAt: null },
      select: { id: true, email: true, role: true, status: true, createdAt: true, profile: true },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }

  suspend(id: string) {
    return this.prisma.user.update({ where: { id }, data: { status: 'SUSPENDED' }, select: { id: true, status: true } });
  }

  verifyProvider(id: string) {
    return this.prisma.user.update({ where: { id }, data: { status: 'ACTIVE', role: 'PROVIDER' }, select: { id: true, role: true, status: true } });
  }
}
