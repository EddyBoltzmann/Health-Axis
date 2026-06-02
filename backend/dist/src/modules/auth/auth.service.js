"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcryptjs"));
const prisma_service_1 = require("../prisma/prisma.service");
let AuthService = class AuthService {
    jwt;
    config;
    prisma;
    constructor(jwt, config, prisma) {
        this.jwt = jwt;
        this.config = config;
        this.prisma = prisma;
    }
    async register(dto, context) {
        const passwordHash = await bcrypt.hash(dto.password, 12);
        const user = await this.prisma.user.create({
            data: {
                email: dto.email.toLowerCase(),
                passwordHash,
                role: dto.role ?? 'PATIENT',
                profile: { create: { displayName: dto.displayName } },
            },
            select: { id: true, email: true, role: true, status: true },
        });
        return { user, ...(await this.createSession({ sub: user.id, email: user.email, role: user.role, sid: '' }, context)) };
    }
    async login(dto, context) {
        const user = await this.prisma.user.findUnique({ where: { email: dto.email.toLowerCase() } });
        if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return {
            user: { id: user.id, email: user.email, role: user.role, status: user.status },
            ...(await this.createSession({ sub: user.id, email: user.email, role: user.role, sid: '' }, context)),
        };
    }
    me(userId) {
        return this.prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, email: true, role: true, status: true, profile: true },
        });
    }
    async refresh(user) {
        await this.touchSession(user.sid);
        return this.sign(user);
    }
    async logout(user) {
        if (user?.sid) {
            await this.prisma.session.updateMany({
                where: { id: user.sid, userId: user.sub, revokedAt: null },
                data: { revokedAt: new Date() },
            });
        }
        return { ok: true };
    }
    requestPasswordReset(email) {
        return { queued: true, email };
    }
    resetPassword() {
        return { reset: true };
    }
    verifyEmail() {
        return { verified: true };
    }
    verifyOtp() {
        return { verified: true };
    }
    async touchSession(sessionId) {
        await this.prisma.session.updateMany({
            where: {
                id: sessionId,
                revokedAt: null,
                expiresAt: { gt: new Date() },
            },
            data: { lastActivityAt: new Date() },
        });
    }
    async createSession(user, context) {
        const expiresAt = new Date(Date.now() + this.absoluteTtlDays() * 24 * 60 * 60 * 1000);
        const session = await this.prisma.session.create({
            data: {
                userId: user.sub,
                refreshHash: 'pending',
                userAgent: context?.userAgent,
                ipAddress: context?.ipAddress,
                expiresAt,
            },
            select: { id: true },
        });
        const payload = { ...user, sid: session.id };
        const tokens = this.sign(payload);
        await this.prisma.session.update({
            where: { id: session.id },
            data: { refreshHash: await bcrypt.hash(tokens.refreshToken, 12) },
        });
        return { ...tokens, session: { id: session.id, expiresAt, idleTimeoutMinutes: this.idleTimeoutMinutes() } };
    }
    sign(user) {
        const tokenTtl = `${this.absoluteTtlDays()}d`;
        const accessToken = this.jwt.sign(user, {
            secret: this.config.get('JWT_ACCESS_SECRET') ?? 'dev-access-secret',
            expiresIn: tokenTtl,
        });
        const refreshToken = this.jwt.sign(user, {
            secret: this.config.get('JWT_REFRESH_SECRET') ?? 'dev-refresh-secret',
            expiresIn: tokenTtl,
        });
        return { accessToken, refreshToken };
    }
    idleTimeoutMinutes() {
        return Number(this.config.get('SESSION_IDLE_TIMEOUT_MINUTES') ?? 15);
    }
    absoluteTtlDays() {
        return Number(this.config.get('SESSION_ABSOLUTE_TTL_DAYS') ?? 7);
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService,
        prisma_service_1.PrismaService])
], AuthService);
//# sourceMappingURL=auth.service.js.map