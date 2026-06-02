import type { AuthUser } from '../../common/types/role.type';
import { HealthService } from './health.service';
export declare class HealthController {
    private readonly health;
    constructor(health: HealthService);
    list(user: AuthUser): import("@prisma/client").Prisma.PrismaPromise<{
        deletedAt: Date | null;
        id: string;
        createdAt: Date;
        userId: string;
        updatedAt: Date;
        metric: import("@prisma/client").$Enums.HealthMetricType;
        value: number;
        unit: string;
        systolic: number | null;
        diastolic: number | null;
        note: string | null;
        measuredAt: Date;
    }[]>;
    create(user: AuthUser, body: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__HealthLogClient<{
        deletedAt: Date | null;
        id: string;
        createdAt: Date;
        userId: string;
        updatedAt: Date;
        metric: import("@prisma/client").$Enums.HealthMetricType;
        value: number;
        unit: string;
        systolic: number | null;
        diastolic: number | null;
        note: string | null;
        measuredAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    trends(user: AuthUser): import("@prisma/client").Prisma.GetHealthLogGroupByPayload<{
        by: "metric"[];
        where: {
            userId: string;
            deletedAt: null;
        };
        _avg: {
            value: true;
        };
        _count: true;
    }>;
}
