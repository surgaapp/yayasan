import { Controller, Get, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import { MediaService } from './media.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { UserRole } from '@prisma/client';

@ApiTags('cms-media')
@Controller('cms/media')
export class MediaController {
  constructor(private readonly svc: MediaService) {}

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.CMS_EDITOR)
  @Post('upload')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 50 * 1024 * 1024 } }))
  upload(@UploadedFile() file: Express.Multer.File, @CurrentUser() user: CurrentUserPayload) {
    return this.svc.upload(file, user.sub);
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.CMS_EDITOR)
  @Get()
  list() { return this.svc.list(); }
}
