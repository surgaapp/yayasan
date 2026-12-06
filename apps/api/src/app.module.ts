import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule } from '@nestjs/throttler';

import { PrismaModule } from './common/prisma/prisma.module';
import { StorageModule } from './common/storage/storage.module';
import { NotificationModule } from './common/notification/notification.module';
import { SettingsModule } from './common/settings/settings.module';
import { HealthController } from './common/health.controller';

import { AuthModule } from './modules/auth/auth.module';
import { CmsModule } from './modules/cms/cms.module';
import { SosialModule } from './modules/sosial/sosial.module';
import { PendidikanModule } from './modules/pendidikan/pendidikan.module';
import { KeagamaanModule } from './modules/keagamaan/keagamaan.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),

    PrismaModule,
    StorageModule,
    NotificationModule,
    SettingsModule,

    AuthModule,
    CmsModule,
    SosialModule,
    PendidikanModule,
    KeagamaanModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
