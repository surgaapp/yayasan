import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { GalleryController } from './gallery.controller';
import { GalleryService } from './gallery.service';
import { MediaController } from './media.controller';
import { MediaService } from './media.service';

@Module({
  controllers: [PostsController, GalleryController, MediaController],
  providers: [PostsService, GalleryService, MediaService],
})
export class CmsModule {}
