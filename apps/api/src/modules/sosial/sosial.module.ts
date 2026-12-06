import { Module } from '@nestjs/common';
import { DonationController } from './donation.controller';
import { DonationService } from './donation.service';
import { EventController } from './event.controller';
import { EventService } from './event.service';
import { SantunanController } from './santunan.controller';
import { SantunanService } from './santunan.service';
import { PaymentGatewayService } from './payment-gateway.service';

@Module({
  controllers: [DonationController, EventController, SantunanController],
  providers: [DonationService, EventService, SantunanService, PaymentGatewayService],
})
export class SosialModule {}
