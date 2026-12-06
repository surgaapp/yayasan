import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AttendanceService } from './attendance.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { AttendanceStatus, UserRole } from '@prisma/client';

@ApiTags('absensi')
@Controller('education/attendance')
export class AttendanceController {
  constructor(private readonly svc: AttendanceService) {}

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TEACHER)
  @Post(':classId')
  mark(
    @Param('classId') classId: string,
    @Body() body: { date: string; rows: { studentId: string; status: AttendanceStatus; note?: string }[] },
    @CurrentUser() user: CurrentUserPayload,
  ) {
    return this.svc.mark(classId, new Date(body.date), body.rows, user.sub);
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TEACHER)
  @Get('class/:classId')
  byClass(@Param('classId') classId: string, @Query('date') date?: string) {
    return this.svc.byClass(classId, date);
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TEACHER, UserRole.PARENT)
  @Get('student/:studentId')
  byStudent(@Param('studentId') studentId: string) { return this.svc.byStudent(studentId); }
}
