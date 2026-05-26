import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthUser } from '../../common/types/role.type';
import { AnalyticsService } from './analytics.service';

@ApiTags('analytics')
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  @Roles('ADMIN', 'PROVIDER')
  @Get('dashboard')
  dashboard() {
    return this.analytics.dashboard();
  }

  @Post('events')
  track(@CurrentUser() user: AuthUser | undefined, @Body() body: { event: string; metadata?: Record<string, unknown> }) {
    return this.analytics.track(user?.sub, body.event, body.metadata);
  }
}
