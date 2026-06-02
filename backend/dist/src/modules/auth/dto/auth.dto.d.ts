import type { Role } from '../../../common/types/role.type';
export declare class RegisterDto {
    email: string;
    password: string;
    displayName: string;
    role?: Role;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class TokenDto {
    token: string;
}
export declare class ForgotPasswordDto {
    email: string;
}
export declare class ResetPasswordDto {
    token: string;
    password: string;
}
export declare class OtpDto {
    email: string;
    code: string;
}
