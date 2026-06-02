import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor(config: ConfigService) {
    const configuredUrl = config.get<string>('DATABASE_URL') ?? 'postgresql://postgres:postgres@localhost:5432/healthaxis';
    const connectionString =
      configuredUrl.includes('supabase.com') && !configuredUrl.includes('sslmode=')
        ? `${configuredUrl}${configuredUrl.includes('?') ? '&' : '?'}uselibpqcompat=true&sslmode=require`
        : configuredUrl;
    super({ adapter: new PrismaPg({ connectionString }) });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
