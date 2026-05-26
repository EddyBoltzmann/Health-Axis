import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthUser } from '../../common/types/role.type';
import { CmsService } from './cms.service';

@ApiTags('cms')
@Controller('cms')
export class CmsController {
  constructor(private readonly cms: CmsService) {}

  @Get('articles')
  articles() {
    return this.cms.articles();
  }

  @Roles('ADMIN')
  @Post('articles')
  create(@CurrentUser() user: AuthUser, @Body() body: Record<string, unknown>) {
    return this.cms.create(user.sub, body);
  }

  @Roles('ADMIN')
  @Patch('articles/:id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.cms.update(id, body);
  }
}
