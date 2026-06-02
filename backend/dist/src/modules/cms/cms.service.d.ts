import { PrismaService } from '../prisma/prisma.service';
export declare class CmsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    articles(): import("@prisma/client").Prisma.PrismaPromise<{
        deletedAt: Date | null;
        body: string;
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.ArticleStatus;
        updatedAt: Date;
        authorId: string;
        title: string;
        slug: string;
        excerpt: string;
        bannerUrl: string | null;
        videoUrl: string | null;
        publishedAt: Date | null;
    }[]>;
    create(authorId: string, data: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__ArticleClient<{
        deletedAt: Date | null;
        body: string;
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.ArticleStatus;
        updatedAt: Date;
        authorId: string;
        title: string;
        slug: string;
        excerpt: string;
        bannerUrl: string | null;
        videoUrl: string | null;
        publishedAt: Date | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, data: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__ArticleClient<{
        deletedAt: Date | null;
        body: string;
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.ArticleStatus;
        updatedAt: Date;
        authorId: string;
        title: string;
        slug: string;
        excerpt: string;
        bannerUrl: string | null;
        videoUrl: string | null;
        publishedAt: Date | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
