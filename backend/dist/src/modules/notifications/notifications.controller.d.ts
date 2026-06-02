import type { AuthUser } from '../../common/types/role.type';
import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private readonly notifications;
    constructor(notifications: NotificationsService);
    list(user: AuthUser): import("@prisma/client").Prisma.PrismaPromise<{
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
    broadcast(body: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__NotificationClient<{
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
