import { PrismaService } from '../prisma/prisma.service';
export declare class HealthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(userId: string): import("@prisma/client").Prisma.PrismaPromise<{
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
    create(userId: string, data: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__HealthLogClient<{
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
    trends(userId: string): import("@prisma/client").Prisma.GetHealthLogGroupByPayload<{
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
