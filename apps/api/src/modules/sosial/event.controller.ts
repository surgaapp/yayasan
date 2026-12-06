import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { EventService } from './event.service';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { Prisma, EventStatus, UserRole } from '@prisma/client';

@ApiTags('events')
@Controller('events')
export class EventController {
  constructor(private readonly svc: EventService) {}

  @Public() @Get()
  list(@Query('status') status?: EventStatus) { return this.svc.list({ status }); }

  @Public() @Get(':slug')
  bySlug(@Param('slug') slug: string) { return this.svc.bySlug(slug); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Post()
  create(@Body() body: Prisma.EventCreateInput) { return this.svc.create(body); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Put(':id')
  update(@Param('id') id: string, @Body() body: Prisma.EventUpdateInput) { return this.svc.update(id, body); }

  @Public() @Post(':id/register')
  register(@Param('id') id: string, @Body() body: Prisma.EventRegistrationCreateWithoutEventInput) {
    return this.svc.register(id, body);
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Get(':id/registrations')
  registrations(@Param('id') id: string) { return this.svc.registrations(id); }
}
