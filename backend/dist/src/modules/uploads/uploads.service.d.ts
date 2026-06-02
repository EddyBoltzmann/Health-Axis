import { ConfigService } from '@nestjs/config';
export declare class UploadsService {
    constructor(config: ConfigService);
    uploadPolicy(folder: string): {
        folder: string;
        allowedMimeTypes: string[];
        maxBytes: number;
    };
    signature(folder: string): {
        timestamp: number;
        folder: string;
        signature: string;
        cloudName: string | undefined;
        apiKey: string | undefined;
    };
}
