import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GalleryService } from './gallery.service';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '@prisma/client';

@ApiTags('cms-gallery')
@Controller('cms/galleries')
export class GalleryController {
  constructor(private readonly svc: GalleryService) {}

  @Public() @Get()
  list() { return this.svc.list(); }

  @Public() @Get(':slug')
  bySlug(@Param('slug') slug: string) { return this.svc.getBySlug(slug); }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.CMS_EDITOR)
  @Post(':id/items')
  addItem(@Param('id') id: string, @Body() body: { mediaId: string; caption?: string; position?: number }) {
    return this.svc.addItem(id, body.mediaId, body.caption, body.position);
  }
}
