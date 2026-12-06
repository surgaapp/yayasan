import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Roles } from '../decorators/roles.decorator';
import { CurrentUser, CurrentUserPayload } from '../decorators/current-user.decorator';
import { UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('notifications')
@Controller('notifications')
export class NotificationController {
  constructor(private readonly prisma: PrismaService) {}

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Get()
  async list(
    @CurrentUser() user: CurrentUserPayload,
    @Query('limit') limit?: string,
  ) {
    const take = Math.min(parseInt(limit ?? '50', 10), 100);
    const recipients = await this.prisma.notificationRecipient.findMany({
      where: { userId: user.sub },
      take,
      orderBy: { notification: { createdAt: 'desc' } },
      include: { notification: true },
    });
    return recipients.map((r) => ({
      id: r.id,
      title: r.notification.title,
      body: r.notification.body,
      type: r.notification.category ?? 'SYSTEM',
      isRead: !!r.readAt,
      createdAt: r.notification.createdAt,
    }));
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post(':id/read')
  async markRead(@Param('id') id: string) {
    return this.prisma.notificationRecipient.update({
      where: { id },
      data: { readAt: new Date() },
    });
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post('read-all')
  async markAllRead(@CurrentUser() user: CurrentUserPayload) {
    return this.prisma.notificationRecipient.updateMany({
      where: { userId: user.sub, readAt: null },
      data: { readAt: new Date() },
    });
  }
}
