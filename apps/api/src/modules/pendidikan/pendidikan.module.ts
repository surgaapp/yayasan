import { Module } from '@nestjs/common';
import { RegistrationController } from './registration.controller';
import { RegistrationService } from './registration.service';
import { ClassController } from './class.controller';
import { ClassService } from './class.service';
import { AttendanceController } from './attendance.controller';
import { AttendanceService } from './attendance.service';

@Module({
  controllers: [RegistrationController, ClassController, AttendanceController],
  providers: [RegistrationService, ClassService, AttendanceService],
})
export class PendidikanModule {}
