import type { AuthUser } from '../../common/types/role.type';
import { MessagingService } from './messaging.service';
export declare class MessagingController {
    private readonly messaging;
    constructor(messaging: MessagingService);
    conversations(user: AuthUser): import("@prisma/client").Prisma.PrismaPromise<({
        messages: {
            deletedAt: Date | null;
            body: string | null;
            id: string;
            createdAt: Date;
            conversationId: string;
            senderId: string;
            type: import("@prisma/client").$Enums.MessageType;
            readAt: Date | null;
        }[];
        members: ({
            user: {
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
                id: string;
                email: string;
            };
        } & {
            id: string;
            createdAt: Date;
            userId: string;
            conversationId: string;
            lastReadAt: Date | null;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string | null;
    })[]>;
    messages(id: string): import("@prisma/client").Prisma.PrismaPromise<({
        sender: {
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
            id: string;
            email: string;
        };
        attachments: {
            url: string;
            id: string;
            createdAt: Date;
            messageId: string;
            publicId: string | null;
            mimeType: string;
            sizeBytes: number;
        }[];
    } & {
        deletedAt: Date | null;
        body: string | null;
        id: string;
        createdAt: Date;
        conversationId: string;
        senderId: string;
        type: import("@prisma/client").$Enums.MessageType;
        readAt: Date | null;
    })[]>;
    send(user: AuthUser, body: Record<string, unknown>): Promise<{
        attachments: {
            url: string;
            id: string;
            createdAt: Date;
            messageId: string;
            publicId: string | null;
            mimeType: string;
            sizeBytes: number;
        }[];
    } & {
        deletedAt: Date | null;
        body: string | null;
        id: string;
        createdAt: Date;
        conversationId: string;
        senderId: string;
        type: import("@prisma/client").$Enums.MessageType;
        readAt: Date | null;
    }>;
    read(id: string): import("@prisma/client").Prisma.Prisma__MessageClient<{
        deletedAt: Date | null;
        body: string | null;
        id: string;
        createdAt: Date;
        conversationId: string;
        senderId: string;
        type: import("@prisma/client").$Enums.MessageType;
        readAt: Date | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
