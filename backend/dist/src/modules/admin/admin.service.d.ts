import { PrismaService } from '../prisma/prisma.service';
export declare class AdminService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    systemOverview(): Promise<{
        patients: number;
        providers: number;
        admins: number;
        notifications: number;
        uptime: number;
    }>;
}
