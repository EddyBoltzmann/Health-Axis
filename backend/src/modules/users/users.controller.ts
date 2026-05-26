import { Controller, Get, Param, Patch } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { UsersService } from './users.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Roles('ADMIN', 'PROVIDER')
  @Get()
  list() {
    return this.users.list();
  }

  @Roles('ADMIN')
  @Patch(':id/suspend')
  suspend(@Param('id') id: string) {
    return this.users.suspend(id);
  }

  @Roles('ADMIN')
  @Patch(':id/verify-provider')
  verifyProvider(@Param('id') id: string) {
    return this.users.verifyProvider(id);
  }
}
