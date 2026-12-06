import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { Prisma, SantunanStatus } from '@prisma/client';

@Injectable()
export class SantunanService {
  constructor(private readonly prisma: PrismaService) {}

  // Public: pendaftaran calon penerima santunan
  apply(data: Prisma.SantunanApplicationCreateInput) {
    return this.prisma.santunanApplication.create({ data });
  }

  listApplications(status?: SantunanStatus) {
    return this.prisma.santunanApplication.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async approve(applicationId: string, reviewNotes?: string) {
    const app = await this.prisma.santunanApplication.findUniqueOrThrow({ where: { id: applicationId } });
    return this.prisma.$transaction(async (tx) => {
      const recipient = await tx.santunanRecipient.create({
        data: {
          fullName: app.fullName,
          address: app.address,
          phone: app.phone,
          category: app.category,
          status: SantunanStatus.APPROVED,
        },
      });
      return tx.santunanApplication.update({
        where: { id: app.id },
        data: {
          status: SantunanStatus.APPROVED,
          recipientId: recipient.id,
          reviewNotes,
          reviewedAt: new Date(),
        },
      });
    });
  }

  reject(applicationId: string, reviewNotes?: string) {
    return this.prisma.santunanApplication.update({
      where: { id: applicationId },
      data: { status: SantunanStatus.REJECTED, reviewNotes, reviewedAt: new Date() },
    });
  }

  listRecipients(status?: SantunanStatus) {
    return this.prisma.santunanRecipient.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  disburse(data: Prisma.SantunanDisbursementCreateInput) {
    return this.prisma.santunanDisbursement.create({ data });
  }
}
