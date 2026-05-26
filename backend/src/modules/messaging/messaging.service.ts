import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MessagingService {
  constructor(private readonly prisma: PrismaService) {}

  conversations(userId: string) {
    return this.prisma.conversation.findMany({
      where: { members: { some: { userId } } },
      include: { members: { include: { user: { select: { id: true, email: true, profile: true } } } }, messages: { orderBy: { createdAt: 'desc' }, take: 1 } },
      orderBy: { updatedAt: 'desc' },
    });
  }

  messages(conversationId: string) {
    return this.prisma.message.findMany({
      where: { conversationId, deletedAt: null },
      include: { attachments: true, sender: { select: { id: true, email: true, profile: true } } },
      orderBy: { createdAt: 'asc' },
      take: 200,
    });
  }

  async send(senderId: string, data: Record<string, unknown>) {
    return this.prisma.message.create({
      data: {
        senderId,
        conversationId: String(data.conversationId),
        type: String(data.type ?? 'TEXT') as never,
        body: data.body ? String(data.body) : undefined,
      },
      include: { attachments: true },
    });
  }

  markRead(messageId: string) {
    return this.prisma.message.update({ where: { id: messageId }, data: { readAt: new Date() } });
  }
}
