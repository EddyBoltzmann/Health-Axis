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
exports.CmsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CmsService = class CmsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    articles() {
        return this.prisma.article.findMany({ where: { deletedAt: null }, orderBy: { createdAt: 'desc' }, take: 100 });
    }
    create(authorId, data) {
        return this.prisma.article.create({
            data: {
                authorId,
                title: String(data.title),
                slug: String(data.slug),
                excerpt: String(data.excerpt ?? ''),
                body: String(data.body ?? ''),
                bannerUrl: data.bannerUrl ? String(data.bannerUrl) : undefined,
                videoUrl: data.videoUrl ? String(data.videoUrl) : undefined,
                status: String(data.status ?? 'DRAFT'),
                publishedAt: data.status === 'PUBLISHED' ? new Date() : undefined,
            },
        });
    }
    update(id, data) {
        return this.prisma.article.update({ where: { id }, data: data });
    }
};
exports.CmsService = CmsService;
exports.CmsService = CmsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CmsService);
//# sourceMappingURL=cms.service.js.map