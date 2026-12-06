import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { NotificationService } from '../../common/notification/notification.service';
import { AttendanceStatus, NotifChannel } from '@prisma/client';

interface MarkRow {
  studentId: string;
  status: AttendanceStatus;
  note?: string;
}

@Injectable()
export class AttendanceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notif: NotificationService,
  ) {}

  async mark(classId: string, date: Date, rows: MarkRow[], teacherId?: string) {
    const dateOnly = new Date(date.toDateString());
    const results = await this.prisma.$transaction(
      rows.map((r) =>
        this.prisma.attendance.upsert({
          where: {
            studentId_classId_date: { studentId: r.studentId, classId, date: dateOnly },
          },
          update: { status: r.status, note: r.note, teacherId },
          create: { studentId: r.studentId, classId, date: dateOnly, status: r.status, note: r.note, teacherId },
        }),
      ),
    );

    // Notif WA ke ortu untuk yang absen/sakit/izin
    const absentees = rows.filter((r) => r.status !== AttendanceStatus.PRESENT);
    if (absentees.length) {
      const students = await this.prisma.studentProfile.findMany({
        where: { id: { in: absentees.map((a) => a.studentId) } },
        include: { parent: { include: { user: true } } },
      });
      for (const s of students) {
        const phone = s.parent?.user?.phone;
        if (!phone) continue;
        const row = absentees.find((a) => a.studentId === s.id)!;
        await this.notif.sendWhatsApp(
          phone,
          `*Cahaya Addaroin - TPA*\nAnanda *${s.fullName}* tercatat *${row.status}* hari ini.${row.note ? `\nCatatan: ${row.note}` : ''}`,
        ).catch(() => null);
      }
    }
    return results;
  }

  byClass(classId: string, date?: string) {
    return this.prisma.attendance.findMany({
      where: { classId, ...(date && { date: new Date(date) }) },
      include: { student: true },
      orderBy: { date: 'desc' },
    });
  }

  byStudent(studentId: string) {
    return this.prisma.attendance.findMany({
      where: { studentId },
      orderBy: { date: 'desc' },
      take: 50,
    });
  }
}
