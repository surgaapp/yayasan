import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { NotificationService } from '../../common/notification/notification.service';
import { Prisma, RegistrationStatus, AcademicLevel, NotifChannel } from '@prisma/client';

interface CreateRegistrationDto {
  academicYearId: string;
  fullName: string;
  nickname?: string;
  birthDate: Date | string;
  gender: string;
  address: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  level?: AcademicLevel;
  documents?: Prisma.JsonValue;
}

@Injectable()
export class RegistrationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notif: NotificationService,
  ) {}

  async apply(dto: CreateRegistrationDto) {
    const registrationNo = `REG-${Date.now()}`;
    const reg = await this.prisma.studentRegistration.create({
      data: {
        registrationNo,
        academicYearId: dto.academicYearId,
        fullName: dto.fullName,
        nickname: dto.nickname,
        birthDate: new Date(dto.birthDate),
        gender: dto.gender,
        address: dto.address,
        parentName: dto.parentName,
        parentPhone: dto.parentPhone,
        parentEmail: dto.parentEmail,
        level: dto.level ?? AcademicLevel.TPA,
        documents: dto.documents as never,
      },
    });

    // Notif WA ke ortu (in-app & WA bila ada)
    await this.notif.sendWhatsApp(
      dto.parentPhone,
      `*Cahaya Addaroin*\nPendaftaran ${dto.fullName} berhasil.\nNo. Registrasi: ${registrationNo}\nTim kami akan menghubungi Anda untuk verifikasi.`,
    ).catch(() => null);

    return reg;
  }

  list(status?: RegistrationStatus) {
    return this.prisma.studentRegistration.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
      include: { academicYear: true },
    });
  }

  async approve(id: string) {
    const reg = await this.prisma.studentRegistration.findUnique({ where: { id } });
    if (!reg) throw new NotFoundException();
    return this.prisma.$transaction(async (tx) => {
      const student = await tx.studentProfile.create({
        data: {
          fullName: reg.fullName,
          nickname: reg.nickname,
          birthDate: reg.birthDate,
          gender: reg.gender,
          address: reg.address,
          joinDate: new Date(),
        },
      });
      return tx.studentRegistration.update({
        where: { id },
        data: { status: RegistrationStatus.ACCEPTED, studentId: student.id },
      });
    });
  }

  reject(id: string, notes?: string) {
    return this.prisma.studentRegistration.update({
      where: { id },
      data: { status: RegistrationStatus.REJECTED, notes },
    });
  }
}
