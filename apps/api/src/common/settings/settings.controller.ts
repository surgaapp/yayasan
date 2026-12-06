import { Body, Controller, Get, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Roles } from '../decorators/roles.decorator';
import { UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('settings')
@Controller('settings')
export class SettingsController {
  constructor(private readonly prisma: PrismaService) {}

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Get()
  list() {
    return this.prisma.siteSetting.findMany();
  }

  @Roles(UserRole.SUPER_ADMIN)
  @Put()
  async update(@Body() body: { settings: { key: string; value: unknown }[] }) {
    const ops = body.settings.map((s) =>
      this.prisma.siteSetting.upsert({
        where: { key: s.key },
        update: { value: s.value as never },
        create: { key: s.key, value: s.value as never },
      }),
    );
    await this.prisma.$transaction(ops);
    return { ok: true };
  }
}
