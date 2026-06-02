import { PrismaService } from '../prisma/prisma.service';
export declare class ProfilesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    me(userId: string): import("@prisma/client").Prisma.Prisma__ProfileClient<{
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
    update(userId: string, data: Record<string, unknown>): import("@prisma/client").Prisma.Prisma__ProfileClient<{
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
