import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthUser } from '../../common/types/role.type';
import { HealthService } from './health.service';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly health: HealthService) {}

  @Roles('PATIENT')
  @Get('logs')
  list(@CurrentUser() user: AuthUser) {
    return this.health.list(user.sub);
  }

  @Roles('PATIENT')
  @Post('logs')
  create(@CurrentUser() user: AuthUser, @Body() body: Record<string, unknown>) {
    return this.health.create(user.sub, body);
  }

  @Get('trends')
  trends(@CurrentUser() user: AuthUser) {
    return this.health.trends(user.sub);
  }
}
