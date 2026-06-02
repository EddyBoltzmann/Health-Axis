import type { AuthUser, Role } from '../../common/types/role.type';
import { AiService } from './ai.service';
export declare class AiController {
    private readonly ai;
    constructor(ai: AiService);
    chat(user: AuthUser | undefined, body: {
        role?: Role;
        message: string;
    }): Promise<{
        reply: string;
    }>;
}
