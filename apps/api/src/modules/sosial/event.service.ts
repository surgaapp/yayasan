import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { Prisma, EventStatus } from '@prisma/client';

@Injectable()
export class EventService {
  constructor(private readonly prisma: PrismaService) {}

  list(opts: { status?: EventStatus } = {}) {
    return this.prisma.event.findMany({
      where: opts.status ? { status: opts.status } : undefined,
      orderBy: { startAt: 'desc' },
    });
  }

  async bySlug(slug: string) {
    const ev = await this.prisma.event.findUnique({ where: { slug } });
    if (!ev) throw new NotFoundException();
    return ev;
  }

  create(data: Prisma.EventCreateInput) { return this.prisma.event.create({ data }); }
  update(id: string, data: Prisma.EventUpdateInput) { return this.prisma.event.update({ where: { id }, data }); }

  register(eventId: string, data: Prisma.EventRegistrationCreateWithoutEventInput) {
    return this.prisma.eventRegistration.create({ data: { ...data, event: { connect: { id: eventId } } } });
  }

  registrations(eventId: string) {
    return this.prisma.eventRegistration.findMany({ where: { eventId }, orderBy: { registeredAt: 'desc' } });
  }
}
