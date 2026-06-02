"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const config_1 = require("prisma/config");
function databaseUrl() {
    const url = process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/healthaxis';
    if (url.includes('supabase.com') && !url.includes('sslmode=')) {
        return `${url}${url.includes('?') ? '&' : '?'}uselibpqcompat=true&sslmode=require`;
    }
    return url;
}
exports.default = (0, config_1.defineConfig)({
    schema: 'prisma/schema.prisma',
    migrations: {
        path: 'prisma/migrations',
    },
    datasource: {
        url: databaseUrl(),
    },
});
//# sourceMappingURL=prisma.config.js.map