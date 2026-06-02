import { UploadsService } from './uploads.service';
export declare class UploadsController {
    private readonly uploads;
    constructor(uploads: UploadsService);
    policy(body: {
        folder?: string;
    }): {
        folder: string;
        allowedMimeTypes: string[];
        maxBytes: number;
    };
    signature(body: {
        folder?: string;
    }): {
        timestamp: number;
        folder: string;
        signature: string;
        cloudName: string | undefined;
        apiKey: string | undefined;
    };
}
