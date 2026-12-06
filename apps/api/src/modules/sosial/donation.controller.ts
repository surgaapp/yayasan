import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { DonationService } from './donation.service';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { DonationStatus, DonationType, PaymentMethod, UserRole } from '@prisma/client';

class CreateDonationBody {
  @IsString() donorName!: string;
  @IsOptional() @IsEmail() donorEmail?: string;
  @IsOptional() @IsString() donorPhone?: string;
  @IsOptional() @IsBoolean() isAnonymous?: boolean;
  @IsOptional() @IsEnum(DonationType) type?: DonationType;
  @IsOptional() @IsString() campaignId?: string;
  @IsNumber() @Min(1000) amount!: number;
  @IsEnum(PaymentMethod) paymentMethod!: PaymentMethod;
  @IsOptional() @IsString() message?: string;
}

@ApiTags('donasi')
@Controller('donations')
export class DonationController {
  constructor(private readonly svc: DonationService) {}

  @Public() @Post()
  create(@Body() body: CreateDonationBody) { return this.svc.create(body); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Get()
  list(@Query('page') page?: string, @Query('pageSize') pageSize?: string, @Query('status') status?: DonationStatus) {
    return this.svc.list({
      page: page ? parseInt(page, 10) : undefined,
      pageSize: pageSize ? parseInt(pageSize, 10) : undefined,
      status,
    });
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post(':id/confirm')
  confirm(@Param('id') id: string, @Body() body: { proofUrl?: string }) {
    return this.svc.confirmManual(id, body.proofUrl);
  }

  @Public() @Post('webhook/midtrans')
  whMidtrans(@Body() body: any) { return this.svc.webhookMidtrans(body); }

  @Public() @Post('webhook/xendit')
  whXendit(@Body() body: any) { return this.svc.webhookXendit(body); }

  @Public() @Post('webhook/duitku')
  whDuitku(@Body() body: any) { return this.svc.webhookDuitku(body); }
}
