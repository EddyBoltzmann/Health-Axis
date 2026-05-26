import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser, Role } from '../../common/types/role.type';
import { AiService } from './ai.service';

@ApiTags('ai')
@Controller('ai')
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Post('chat')
  chat(@CurrentUser() user: AuthUser | undefined, @Body() body: { role?: Role; message: string }) {
    const role = body.role ?? user?.role ?? 'PATIENT';
    return this.ai.chat(role, body.message);
  }
}
