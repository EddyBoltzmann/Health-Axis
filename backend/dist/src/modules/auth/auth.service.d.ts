import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { AuthUser } from '../../common/types/role.type';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
export declare class AuthService {
    private readonly jwt;
    private readonly config;
    private readonly prisma;
    constructor(jwt: JwtService, config: ConfigService, prisma: PrismaService);
    register(dto: RegisterDto, context?: SessionContext): Promise<{
        session: {
            id: string;
            expiresAt: Date;
            idleTimeoutMinutes: number;
        };
        accessToken: string;
        refreshToken: string;
        user: {
            role: import("@prisma/client").$Enums.Role;
            id: string;
            email: string;
            status: import("@prisma/client").$Enums.UserStatus;
        };
    }>;
    login(dto: LoginDto, context?: SessionContext): Promise<{
        session: {
            id: string;
            expiresAt: Date;
            idleTimeoutMinutes: number;
        };
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            email: string;
            role: import("@prisma/client").$Enums.Role;
            status: import("@prisma/client").$Enums.UserStatus;
        };
    }>;
    me(userId: string): import("@prisma/client").Prisma.Prisma__UserClient<{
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
        email: string;
        status: import("@prisma/client").$Enums.UserStatus;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    refresh(user: AuthUser): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(user?: AuthUser): Promise<{
        ok: boolean;
    }>;
    requestPasswordReset(email: string): {
        queued: boolean;
        email: string;
    };
    resetPassword(): {
        reset: boolean;
    };
    verifyEmail(): {
        verified: boolean;
    };
    verifyOtp(): {
        verified: boolean;
    };
    touchSession(sessionId: string): Promise<void>;
    private createSession;
    private sign;
    private idleTimeoutMinutes;
    private absoluteTtlDays;
}
export type SessionContext = {
    userAgent?: string;
    ipAddress?: string;
};
