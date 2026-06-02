import type { Request, Response } from 'express';
import type { AuthUser } from '../../common/types/role.type';
import { AuthService } from './auth.service';
import { ForgotPasswordDto, LoginDto, OtpDto, RegisterDto, ResetPasswordDto, TokenDto } from './dto/auth.dto';
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    register(dto: RegisterDto, request: Request, response: Response): Promise<{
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
    login(dto: LoginDto, request: Request, response: Response): Promise<{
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
    refresh(user: AuthUser, response: Response): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    me(user: AuthUser): import("@prisma/client").Prisma.Prisma__UserClient<{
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
    logout(user: AuthUser, response: Response): Promise<{
        ok: boolean;
    }>;
    forgotPassword(dto: ForgotPasswordDto): {
        queued: boolean;
        email: string;
    };
    resetPassword(_dto: ResetPasswordDto): {
        reset: boolean;
    };
    verifyEmail(_dto: TokenDto): {
        verified: boolean;
    };
    verifyOtp(_dto: OtpDto): {
        verified: boolean;
    };
    private setCookies;
    private sessionContext;
}
