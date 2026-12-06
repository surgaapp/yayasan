import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { RegistrationService } from './registration.service';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RegistrationStatus, UserRole } from '@prisma/client';

@ApiTags('pendaftaran-murid')
@Controller('education/registrations')
export class RegistrationController {
  constructor(private readonly svc: RegistrationService) {}

  @Public() @Post()
  apply(@Body() body: any) { return this.svc.apply(body); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TEACHER)
  @Get()
  list(@Query('status') status?: RegistrationStatus) { return this.svc.list(status); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post(':id/approve')
  approve(@Param('id') id: string) { return this.svc.approve(id); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post(':id/reject')
  reject(@Param('id') id: string, @Body() body: { notes?: string }) {
    return this.svc.reject(id, body.notes);
  }
}
