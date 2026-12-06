import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ClassService {
  constructor(private readonly prisma: PrismaService) {}

  list(academicYearId?: string) {
    return this.prisma.class.findMany({
      where: academicYearId ? { academicYearId } : undefined,
      include: { academicYear: true, homeroomTeacher: { include: { user: true } }, _count: { select: { enrollments: true } } },
    });
  }

  byId(id: string) {
    return this.prisma.class.findUnique({
      where: { id },
      include: {
        enrollments: { include: { student: true } },
        schedules: { include: { teacher: { include: { user: true } } } },
      },
    });
  }

  create(data: Prisma.ClassCreateInput) { return this.prisma.class.create({ data }); }
  update(id: string, data: Prisma.ClassUpdateInput) { return this.prisma.class.update({ where: { id }, data }); }

  enroll(studentId: string, classId: string, academicYearId: string) {
    return this.prisma.enrollment.create({ data: { studentId, classId, academicYearId } });
  }
}
