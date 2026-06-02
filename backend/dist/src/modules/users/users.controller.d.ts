import { UsersService } from './users.service';
export declare class UsersController {
    private readonly users;
    constructor(users: UsersService);
    list(): import("@prisma/client").Prisma.PrismaPromise<{
        profile: {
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
        } | null;
        role: import("@prisma/client").$Enums.Role;
        id: string;
        createdAt: Date;
        email: string;
        status: import("@prisma/client").$Enums.UserStatus;
    }[]>;
    suspend(id: string): import("@prisma/client").Prisma.Prisma__UserClient<{
        id: string;
        status: import("@prisma/client").$Enums.UserStatus;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    verifyProvider(id: string): import("@prisma/client").Prisma.Prisma__UserClient<{
        role: import("@prisma/client").$Enums.Role;
        id: string;
        status: import("@prisma/client").$Enums.UserStatus;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
