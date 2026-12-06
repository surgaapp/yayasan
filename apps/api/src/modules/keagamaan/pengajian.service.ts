import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { NotificationService } from '../../common/notification/notification.service';
import { NotifChannel, Prisma } from '@prisma/client';

@Injectable()
export class PengajianService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notif: NotificationService,
  ) {}

  list(groupId?: string) {
    return this.prisma.pengajianSession.findMany({
      where: groupId ? { groupId } : undefined,
      orderBy: { scheduledAt: 'desc' },
      include: { group: true, _count: { select: { attendances: true } } },
    });
  }

  async create(data: Prisma.PengajianSessionCreateInput) {
    const session = await this.prisma.pengajianSession.create({ data, include: { group: { include: { members: { include: { user: true } } } } } });

    // Broadcast notif WA ke seluruh anggota grup
    const message =
      `*Pengajian: ${session.title}*\n` +
      `📅 ${session.scheduledAt.toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })}\n` +
      `📍 ${session.location ?? session.group.location ?? '-'}\n` +
      (session.speaker ? `🎤 Pengisi: ${session.speaker}\n` : '') +
      (session.description ? `\n${session.description}` : '');

    const userIds = session.group.members.map((m) => m.userId);
    if (userIds.length) {
      await this.notif.send({
        userIds,
        title: `Pengajian: ${session.title}`,
        body: message,
        channel: NotifChannel.WHATSAPP,
        category: 'jamaah',
      });
    }
    return session;
  }

  recordAttendance(sessionId: string, jamaahIds: string[]) {
    return this.prisma.$transaction(
      jamaahIds.map((jamaahId) =>
        this.prisma.jamaahAttendance.upsert({
          where: { sessionId_jamaahId: { sessionId, jamaahId } },
          update: {},
          create: { sessionId, jamaahId },
        }),
      ),
    );
  }
}
