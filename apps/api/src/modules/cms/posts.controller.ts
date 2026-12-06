import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PostsService } from './posts.service';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole, PostStatus, PostType, Prisma } from '@prisma/client';

@ApiTags('cms-posts')
@Controller('cms/posts')
export class PostsController {
  constructor(private readonly posts: PostsService) {}

  @Public()
  @Get()
  list(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('type') type?: PostType,
    @Query('status') status?: PostStatus,
    @Query('search') search?: string,
  ) {
    return this.posts.list({
      page: page ? parseInt(page, 10) : undefined,
      pageSize: pageSize ? parseInt(pageSize, 10) : undefined,
      type,
      status,
      search,
    });
  }

  @Public()
  @Get(':slug')
  bySlug(@Param('slug') slug: string) {
    return this.posts.getBySlug(slug);
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.CMS_EDITOR)
  @Post()
  create(@Body() body: Prisma.PostCreateInput) {
    return this.posts.create(body);
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.CMS_EDITOR)
  @Put(':id')
  update(@Param('id') id: string, @Body() body: Prisma.PostUpdateInput) {
    return this.posts.update(id, body);
  }

  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.posts.remove(id);
  }
}
