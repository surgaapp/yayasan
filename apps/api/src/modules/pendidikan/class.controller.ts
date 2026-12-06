import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ClassService } from './class.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { Prisma, UserRole } from '@prisma/client';

@ApiTags('kelas')
@Controller('education/classes')
export class ClassController {
  constructor(private readonly svc: ClassService) {}

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TEACHER, UserRole.PARENT)
  @Get()
  list(@Query('academicYearId') academicYearId?: string) { return this.svc.list(academicYearId); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.TEACHER, UserRole.PARENT)
  @Get(':id')
  byId(@Param('id') id: string) { return this.svc.byId(id); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post()
  create(@Body() body: Prisma.ClassCreateInput) { return this.svc.create(body); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Put(':id')
  update(@Param('id') id: string, @Body() body: Prisma.ClassUpdateInput) { return this.svc.update(id, body); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post(':id/enroll')
  enroll(@Param('id') id: string, @Body() body: { studentId: string; academicYearId: string }) {
    return this.svc.enroll(body.studentId, id, body.academicYearId);
  }
}
