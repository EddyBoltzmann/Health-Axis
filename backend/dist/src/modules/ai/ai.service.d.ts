import { ConfigService } from '@nestjs/config';
import type { Role } from '../../common/types/role.type';
export declare class AiService {
    private readonly client?;
    constructor(config: ConfigService);
    chat(role: Role, message: string): Promise<{
        reply: string;
    }>;
}
