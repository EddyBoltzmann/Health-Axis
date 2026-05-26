import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  list(userId: string) {
    return this.prisma.notification.findMany({ where: { OR: [{ userId }, { userId: null }] }, orderBy: { createdAt: 'desc' }, take: 100 });
  }

  create(data: Record<string, unknown>) {
    return this.prisma.notification.create({
      data: {
        userId: data.userId ? String(data.userId) : undefined,
        title: String(data.title),
        body: String(data.body),
        type: String(data.type ?? 'SYSTEM_ANNOUNCEMENT') as never,
        imageUrl: data.imageUrl ? String(data.imageUrl) : undefined,
        scheduledAt: data.scheduledAt ? new Date(String(data.scheduledAt)) : undefined,
      },
    });
  }
}
