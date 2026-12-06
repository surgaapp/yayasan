import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { Prisma, PostStatus, PostType } from '@prisma/client';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(opts: { page?: number; pageSize?: number; type?: PostType; status?: PostStatus; search?: string }) {
    const page = opts.page ?? 1;
    const pageSize = Math.min(opts.pageSize ?? 10, 100);
    const where: Prisma.PostWhereInput = {
      ...(opts.type && { type: opts.type }),
      ...(opts.status && { status: opts.status }),
      ...(opts.search && {
        OR: [
          { title: { contains: opts.search, mode: 'insensitive' } },
          { content: { contains: opts.search, mode: 'insensitive' } },
        ],
      }),
    };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.post.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { publishedAt: 'desc' },
        include: { author: { select: { id: true, fullName: true } }, categories: { include: { category: true } } },
      }),
      this.prisma.post.count({ where }),
    ]);
    return { items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
  }

  async getBySlug(slug: string) {
    const post = await this.prisma.post.findUnique({
      where: { slug },
      include: {
        author: { select: { id: true, fullName: true, avatarUrl: true } },
        categories: { include: { category: true } },
        tags: { include: { tag: true } },
        meta: true,
      },
    });
    if (!post) throw new NotFoundException('Post tidak ditemukan');
    return post;
  }

  create(data: Prisma.PostCreateInput) {
    return this.prisma.post.create({ data });
  }

  update(id: string, data: Prisma.PostUpdateInput) {
    return this.prisma.post.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.post.delete({ where: { id } });
  }
}
