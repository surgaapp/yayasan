import { Injectable, ConflictException } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../../common/prisma/prisma.service';
import { UserRole, UserStatus } from '@prisma/client';

interface RegisterJamaahDto {
  fullName: string;
  phone: string;
  email?: string;
  address?: string;
  birthDate?: string;
  gender?: string;
  groupId?: string;
  password?: string; // optional, kalau mau bisa login portal
}

@Injectable()
export class JamaahService {
  constructor(private readonly prisma: PrismaService) {}

  async register(dto: RegisterJamaahDto) {
    const existing = await this.prisma.user.findFirst({ where: { phone: dto.phone } });
    if (existing) throw new ConflictException('Nomor sudah terdaftar');

    const memberNo = `JM-${Date.now().toString().slice(-8)}`;
    const passwordHash = dto.password ? await bcrypt.hash(dto.password, 12) : null;

    return this.prisma.user.create({
      data: {
        fullName: dto.fullName,
        phone: dto.phone,
        email: dto.email,
        passwordHash,
        status: UserStatus.ACTIVE,
        roles: { create: [{ role: UserRole.JAMAAH }] },
        jamaahProfile: {
          create: {
            memberNo,
            address: dto.address,
            birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined,
            gender: dto.gender,
            joinDate: new Date(),
            groupId: dto.groupId,
          },
        },
      },
      include: { jamaahProfile: true },
    });
  }

  list() {
    return this.prisma.jamaahProfile.findMany({
      include: { user: true, group: true },
      orderBy: { joinDate: 'desc' },
    });
  }

  groups() {
    return this.prisma.pengajianGroup.findMany({
      where: { isActive: true },
      include: { _count: { select: { members: true } } },
    });
  }

  createGroup(data: { name: string; description?: string; schedule?: string; meetingDay?: number; meetingTime?: string; location?: string }) {
    return this.prisma.pengajianGroup.create({ data });
  }

  async updateStatus(jamaahProfileId: string, status: string) {
    const profile = await this.prisma.jamaahProfile.findUniqueOrThrow({
      where: { id: jamaahProfileId },
    });
    return this.prisma.user.update({
      where: { id: profile.userId },
      data: { status: status as never },
      include: { jamaahProfile: true },
    });
  }
}
