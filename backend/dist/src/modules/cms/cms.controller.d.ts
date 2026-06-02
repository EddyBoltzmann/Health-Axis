import type { AuthUser } from '../../common/types/role.type';
import { CmsService } from './cms.service';
export declare class CmsController {
    private readonly cms;
    constructor(cms: CmsService);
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
    create(user: AuthUser, body: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__ArticleClient<{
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
    update(id: string, body: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__ArticleClient<{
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
