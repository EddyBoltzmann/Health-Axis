"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessagingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MessagingService = class MessagingService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    conversations(userId) {
        return this.prisma.conversation.findMany({
            where: { members: { some: { userId } } },
            include: { members: { include: { user: { select: { id: true, email: true, profile: true } } } }, messages: { orderBy: { createdAt: 'desc' }, take: 1 } },
            orderBy: { updatedAt: 'desc' },
        });
    }
    messages(conversationId) {
        return this.prisma.message.findMany({
            where: { conversationId, deletedAt: null },
            include: { attachments: true, sender: { select: { id: true, email: true, profile: true } } },
            orderBy: { createdAt: 'asc' },
            take: 200,
        });
    }
    async send(senderId, data) {
        return this.prisma.message.create({
            data: {
                senderId,
                conversationId: String(data.conversationId),
                type: String(data.type ?? 'TEXT'),
                body: data.body ? String(data.body) : undefined,
            },
            include: { attachments: true },
        });
    }
    markRead(messageId) {
        return this.prisma.message.update({ where: { id: messageId }, data: { readAt: new Date() } });
    }
};
exports.MessagingService = MessagingService;
exports.MessagingService = MessagingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MessagingService);
//# sourceMappingURL=messaging.service.js.map