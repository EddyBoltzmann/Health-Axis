import 'dotenv/config';
import { defineConfig } from 'prisma/config';

function databaseUrl() {
  const url = process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/healthaxis';
  if (url.includes('supabase.com') && !url.includes('sslmode=')) {
    return `${url}${url.includes('?') ? '&' : '?'}uselibpqcompat=true&sslmode=require`;
  }
  return url;
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: databaseUrl(),
  },
});
