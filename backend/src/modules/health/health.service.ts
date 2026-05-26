import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  list(userId: string) {
    return this.prisma.healthLog.findMany({ where: { userId, deletedAt: null }, orderBy: { measuredAt: 'desc' }, take: 200 });
  }

  create(userId: string, data: Record<string, unknown>) {
    return this.prisma.healthLog.create({
      data: {
        userId,
        metric: String(data.metric ?? 'WEIGHT') as never,
        value: Number(data.value ?? 0),
        unit: String(data.unit ?? ''),
        systolic: data.systolic ? Number(data.systolic) : undefined,
        diastolic: data.diastolic ? Number(data.diastolic) : undefined,
        note: data.note ? String(data.note) : undefined,
      },
    });
  }

  trends(userId: string) {
    return this.prisma.healthLog.groupBy({
      by: ['metric'],
      where: { userId, deletedAt: null },
      _avg: { value: true },
      _count: true,
    });
  }
}
