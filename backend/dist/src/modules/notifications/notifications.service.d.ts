import { PrismaService } from '../prisma/prisma.service';
export declare class NotificationsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(userId: string): import("@prisma/client").Prisma.PrismaPromise<{
        body: string;
        id: string;
        createdAt: Date;
        userId: string | null;
        title: string;
        type: import("@prisma/client").$Enums.NotificationType;
        readAt: Date | null;
        imageUrl: string | null;
        scheduledAt: Date | null;
    }[]>;
    create(data: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__NotificationClient<{
        body: string;
        id: string;
        createdAt: Date;
        userId: string | null;
        title: string;
        type: import("@prisma/client").$Enums.NotificationType;
        readAt: Date | null;
        imageUrl: string | null;
        scheduledAt: Date | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
