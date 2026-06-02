import type { AuthUser } from '../../common/types/role.type';
import { ProfilesService } from './profiles.service';
export declare class ProfilesController {
    private readonly profiles;
    constructor(profiles: ProfilesService);
    me(user: AuthUser): import("@prisma/client").Prisma.Prisma__ProfileClient<{
        id: string;
        createdAt: Date;
        userId: string;
        displayName: string;
        updatedAt: Date;
        avatarUrl: string | null;
        phone: string | null;
        dateOfBirth: Date | null;
        emergencyContacts: import("@prisma/client/runtime/client").JsonValue | null;
        insuranceInfo: import("@prisma/client/runtime/client").JsonValue | null;
        address: import("@prisma/client/runtime/client").JsonValue | null;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(user: AuthUser, body: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__ProfileClient<{
        id: string;
        createdAt: Date;
        userId: string;
        displayName: string;
        updatedAt: Date;
        avatarUrl: string | null;
        phone: string | null;
        dateOfBirth: Date | null;
        emergencyContacts: import("@prisma/client/runtime/client").JsonValue | null;
        insuranceInfo: import("@prisma/client/runtime/client").JsonValue | null;
        address: import("@prisma/client/runtime/client").JsonValue | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
