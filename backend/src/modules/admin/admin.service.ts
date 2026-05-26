import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async systemOverview() {
    const [patients, providers, admins, notifications] = await Promise.all([
      this.prisma.user.count({ where: { role: 'PATIENT', deletedAt: null } }),
      this.prisma.user.count({ where: { role: 'PROVIDER', deletedAt: null } }),
      this.prisma.user.count({ where: { role: 'ADMIN', deletedAt: null } }),
      this.prisma.notification.count(),
    ]);
    return { patients, providers, admins, notifications, uptime: process.uptime() };
  }
}
