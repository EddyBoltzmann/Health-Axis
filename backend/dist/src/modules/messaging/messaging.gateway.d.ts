import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class MessagingGateway implements OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    private readonly presence;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    join(client: Socket, body: {
        conversationId: string;
    }): {
        joined: string;
    };
    message(body: {
        conversationId: string;
        message: unknown;
    }): unknown;
    typing(client: Socket, body: {
        conversationId: string;
        userId: string;
        typing: boolean;
    }): {
        conversationId: string;
        userId: string;
        typing: boolean;
    };
    receipt(body: {
        conversationId: string;
        messageId: string;
        userId: string;
    }): {
        conversationId: string;
        messageId: string;
        userId: string;
    };
}
