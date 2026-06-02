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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const openai_1 = __importDefault(require("openai"));
const rolePrompts = {
    PATIENT: 'You are a healthcare engagement assistant. Give general wellness education and encourage professional care for urgent concerns.',
    PROVIDER: 'You help providers understand engagement workflows and general wellness education. Do not diagnose.',
    ADMIN: 'You explain platform analytics, CMS, notification, and RBAC workflows. Do not provide clinical decisions.',
};
let AiService = class AiService {
    client;
    constructor(config) {
        const apiKey = config.get('OPENAI_API_KEY');
        this.client = apiKey ? new openai_1.default({ apiKey }) : undefined;
    }
    async chat(role, message) {
        if (!this.client) {
            return {
                reply: `AI fallback for ${role.toLowerCase()}: ${message}. Configure OPENAI_API_KEY to enable live OpenAI responses.`,
            };
        }
        const completion = await this.client.chat.completions.create({
            model: 'gpt-4.1-mini',
            messages: [
                { role: 'system', content: rolePrompts[role] },
                { role: 'user', content: message },
            ],
            temperature: 0.4,
        });
        return { reply: completion.choices[0]?.message.content ?? 'I could not generate a response.' };
    }
};
exports.AiService = AiService;
exports.AiService = AiService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AiService);
//# sourceMappingURL=ai.service.js.map