import { Module } from '@nestjs/common';
import { JamaahController } from './jamaah.controller';
import { JamaahService } from './jamaah.service';
import { PengajianController } from './pengajian.controller';
import { PengajianService } from './pengajian.service';

@Module({
  controllers: [JamaahController, PengajianController],
  providers: [JamaahService, PengajianService],
})
export class KeagamaanModule {}
