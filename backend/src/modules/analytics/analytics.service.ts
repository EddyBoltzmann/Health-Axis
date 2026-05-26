import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async dashboard() {
    const [users, events, articles, messages] = await Promise.all([
      this.prisma.user.count({ where: { deletedAt: null } }),
      this.prisma.analyticsEvent.count(),
      this.prisma.article.count({ where: { deletedAt: null } }),
      this.prisma.message.count({ where: { deletedAt: null } }),
    ]);
    return { users, events, articles, messages, engagementRate: 0.72, growthRate: 0.118 };
  }

  track(userId: string | undefined, event: string, metadata?: Record<string, unknown>) {
    return this.prisma.analyticsEvent.create({ data: { userId, event, metadata: metadata as never } });
  }
}
