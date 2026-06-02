import { PrismaService } from '../prisma/prisma.service';
export declare class AnalyticsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    dashboard(): Promise<{
        users: number;
        events: number;
        articles: number;
        messages: number;
        engagementRate: number;
        growthRate: number;
    }>;
    track(userId: string | undefined, event: string, metadata?: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__AnalyticsEventClient<{
        id: string;
        event: string;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
        createdAt: Date;
        userId: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
