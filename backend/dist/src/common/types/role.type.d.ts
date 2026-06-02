export type Role = 'PATIENT' | 'PROVIDER' | 'ADMIN';
export type AuthUser = {
    sub: string;
    email: string;
    role: Role;
    sid: string;
};
