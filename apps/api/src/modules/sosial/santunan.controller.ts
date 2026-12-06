import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SantunanService } from './santunan.service';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { Prisma, SantunanStatus, UserRole } from '@prisma/client';

@ApiTags('santunan')
@Controller('santunan')
export class SantunanController {
  constructor(private readonly svc: SantunanService) {}

  @Public() @Post('applications')
  apply(@Body() body: Prisma.SantunanApplicationCreateInput) { return this.svc.apply(body); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Get('applications')
  list(@Query('status') status?: SantunanStatus) { return this.svc.listApplications(status); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post('applications/:id/approve')
  approve(@Param('id') id: string, @Body() body: { reviewNotes?: string }) {
    return this.svc.approve(id, body.reviewNotes);
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post('applications/:id/reject')
  reject(@Param('id') id: string, @Body() body: { reviewNotes?: string }) {
    return this.svc.reject(id, body.reviewNotes);
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Get('recipients')
  recipients(@Query('status') status?: SantunanStatus) { return this.svc.listRecipients(status); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post('disbursements')
  disburse(@Body() body: Prisma.SantunanDisbursementCreateInput) { return this.svc.disburse(body); }
}
