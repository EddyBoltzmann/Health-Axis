import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CmsService {
  constructor(private readonly prisma: PrismaService) {}

  articles() {
    return this.prisma.article.findMany({ where: { deletedAt: null }, orderBy: { createdAt: 'desc' }, take: 100 });
  }

  create(authorId: string, data: Record<string, unknown>) {
    return this.prisma.article.create({
      data: {
        authorId,
        title: String(data.title),
        slug: String(data.slug),
        excerpt: String(data.excerpt ?? ''),
        body: String(data.body ?? ''),
        bannerUrl: data.bannerUrl ? String(data.bannerUrl) : undefined,
        videoUrl: data.videoUrl ? String(data.videoUrl) : undefined,
        status: String(data.status ?? 'DRAFT') as never,
        publishedAt: data.status === 'PUBLISHED' ? new Date() : undefined,
      },
    });
  }

  update(id: string, data: Record<string, unknown>) {
    return this.prisma.article.update({ where: { id }, data: data as never });
  }
}
