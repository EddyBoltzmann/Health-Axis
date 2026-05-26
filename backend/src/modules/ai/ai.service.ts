import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import type { Role } from '../../common/types/role.type';

const rolePrompts: Record<Role, string> = {
  PATIENT: 'You are a healthcare engagement assistant. Give general wellness education and encourage professional care for urgent concerns.',
  PROVIDER: 'You help providers understand engagement workflows and general wellness education. Do not diagnose.',
  ADMIN: 'You explain platform analytics, CMS, notification, and RBAC workflows. Do not provide clinical decisions.',
};

@Injectable()
export class AiService {
  private readonly client?: OpenAI;

  constructor(config: ConfigService) {
    const apiKey = config.get<string>('OPENAI_API_KEY');
    this.client = apiKey ? new OpenAI({ apiKey }) : undefined;
  }

  async chat(role: Role, message: string) {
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
}
