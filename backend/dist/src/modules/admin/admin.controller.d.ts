import { AdminService } from './admin.service';
export declare class AdminController {
    private readonly admin;
    constructor(admin: AdminService);
    overview(): Promise<{
        patients: number;
        providers: number;
        admins: number;
        notifications: number;
        uptime: number;
    }>;
}
