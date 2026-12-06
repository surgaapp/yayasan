import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JamaahService } from './jamaah.service';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '@prisma/client';

@ApiTags('jamaah')
@Controller('jamaah')
export class JamaahController {
  constructor(private readonly svc: JamaahService) {}

  @Public() @Post('register')
  register(@Body() body: any) { return this.svc.register(body); }

  @Public() @Get('groups')
  groups() { return this.svc.groups(); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Get()
  list() { return this.svc.list(); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status: string }) {
    return this.svc.updateStatus(id, body.status);
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post('groups')
  createGroup(@Body() body: any) { return this.svc.createGroup(body); }
}
