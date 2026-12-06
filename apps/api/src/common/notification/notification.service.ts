import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { PrismaService } from '../prisma/prisma.service';
import { NotifChannel } from '@prisma/client';

interface SendArgs {
  userIds: string[];
  title: string;
  body: string;
  channel?: NotifChannel;
  category?: string;
  data?: Record<string, unknown>;
}

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Kirim notifikasi multi-channel.
   * Default: in-app + WA (jika user punya phone).
   */
  async send(args: SendArgs) {
    const { userIds, title, body, channel = NotifChannel.IN_APP, category, data } = args;

    const notification = await this.prisma.notification.create({
      data: {
        title,
        body,
        channel,
        category,
        data: data as never,
        recipients: { create: userIds.map((userId) => ({ userId })) },
      },
      include: { recipients: { include: { user: true } } },
    });

    if (channel === NotifChannel.WHATSAPP) {
      for (const r of notification.recipients) {
        if (!r.user.phone) continue;
        try {
          await this.sendWhatsApp(r.user.phone, `*${title}*\n\n${body}`);
          await this.prisma.notificationRecipient.update({
            where: { id: r.id },
            data: { status: 'SENT', sentAt: new Date() },
          });
        } catch (e) {
          await this.prisma.notificationRecipient.update({
            where: { id: r.id },
            data: { status: 'FAILED', errorMessage: (e as Error).message },
          });
        }
      }
    }

    return notification;
  }

  /**
   * Kirim WA via gateway wa.surganet.id.
   * Sesuaikan payload sesuai API gateway yang dipakai (baileys/wweb-js/dll).
   */
  async sendWhatsApp(phone: string, message: string) {
    const url = process.env.WA_GATEWAY_URL;
    const token = process.env.WA_GATEWAY_TOKEN;
    const sender = process.env.WA_GATEWAY_SENDER;
    if (!url) {
      this.logger.warn('WA_GATEWAY_URL not configured, skipping WA send');
      return;
    }

    const payload = {
      sender,
      number: phone.replace(/^0/, '62').replace(/\D/g, ''),
      message,
    };

    return axios.post(url, payload, {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      timeout: 15_000,
    });
  }
}
