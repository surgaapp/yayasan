import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PengajianService } from './pengajian.service';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { Prisma, UserRole } from '@prisma/client';

@ApiTags('pengajian')
@Controller('pengajian')
export class PengajianController {
  constructor(private readonly svc: PengajianService) {}

  @Public() @Get('sessions')
  list(@Query('groupId') groupId?: string) { return this.svc.list(groupId); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post('sessions')
  create(@Body() body: Prisma.PengajianSessionCreateInput) { return this.svc.create(body); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post('sessions/:id/attendance')
  attendance(@Param('id') id: string, @Body() body: { jamaahIds: string[] }) {
    return this.svc.recordAttendance(id, body.jamaahIds);
  }
}
