import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class GalleryService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.gallery.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
      include: { items: { include: { media: true }, orderBy: { position: 'asc' }, take: 1 } },
    });
  }

  async getBySlug(slug: string) {
    const g = await this.prisma.gallery.findUnique({
      where: { slug },
      include: { items: { include: { media: true }, orderBy: { position: 'asc' } } },
    });
    if (!g) throw new NotFoundException('Galeri tidak ditemukan');
    return g;
  }

  addItem(galleryId: string, mediaId: string, caption?: string, position = 0) {
    return this.prisma.galleryItem.create({ data: { galleryId, mediaId, caption, position } });
  }
}
