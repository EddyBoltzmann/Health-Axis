import type { AuthUser } from '../../common/types/role.type';
import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analytics;
    constructor(analytics: AnalyticsService);
    dashboard(): Promise<{
        users: number;
        events: number;
        articles: number;
        messages: number;
        engagementRate: number;
        growthRate: number;
    }>;
    track(user: AuthUser | undefined, body: {
        event: string;
        metadata?: Record<string, unknown>;
    }): import("@prisma/client").Prisma.Prisma__AnalyticsEventClient<{
        id: string;
        event: string;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
        createdAt: Date;
        userId: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
