import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ namespace: 'messaging', cors: { origin: process.env.FRONTEND_ORIGIN ?? true, credentials: true } })
export class MessagingGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private readonly presence = new Map<string, string>();

  handleConnection(client: Socket) {
    const userId = String(client.handshake.auth?.userId ?? client.id);
    this.presence.set(client.id, userId);
    this.server.emit('presence:update', [...this.presence.values()]);
  }

  handleDisconnect(client: Socket) {
    this.presence.delete(client.id);
    this.server.emit('presence:update', [...this.presence.values()]);
  }

  @SubscribeMessage('conversation:join')
  join(@ConnectedSocket() client: Socket, @MessageBody() body: { conversationId: string }) {
    void client.join(body.conversationId);
    return { joined: body.conversationId };
  }

  @SubscribeMessage('message:send')
  message(@MessageBody() body: { conversationId: string; message: unknown }) {
    this.server.to(body.conversationId).emit('message:new', body.message);
    return body.message;
  }

  @SubscribeMessage('typing')
  typing(@ConnectedSocket() client: Socket, @MessageBody() body: { conversationId: string; userId: string; typing: boolean }) {
    client.to(body.conversationId).emit('typing', body);
    return body;
  }

  @SubscribeMessage('receipt:read')
  receipt(@MessageBody() body: { conversationId: string; messageId: string; userId: string }) {
    this.server.to(body.conversationId).emit('receipt:read', body);
    return body;
  }
}
