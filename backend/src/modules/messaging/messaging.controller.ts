import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/types/role.type';
import { MessagingService } from './messaging.service';

@ApiTags('messaging')
@Controller('messaging')
export class MessagingController {
  constructor(private readonly messaging: MessagingService) {}

  @Get('conversations')
  conversations(@CurrentUser() user: AuthUser) {
    return this.messaging.conversations(user.sub);
  }

  @Get('conversations/:id/messages')
  messages(@Param('id') id: string) {
    return this.messaging.messages(id);
  }

  @Post('messages')
  send(@CurrentUser() user: AuthUser, @Body() body: Record<string, unknown>) {
    return this.messaging.send(user.sub, body);
  }

  @Patch('messages/:id/read')
  read(@Param('id') id: string) {
    return this.messaging.markRead(id);
  }
}
