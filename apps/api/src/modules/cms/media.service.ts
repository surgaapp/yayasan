import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { StorageService } from '../../common/storage/storage.service';
import { MediaType } from '@prisma/client';

@Injectable()
export class MediaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storage: StorageService,
  ) {}

  async upload(file: Express.Multer.File, uploadedById?: string) {
    const { key, url } = await this.storage.upload(file, this.folderFor(file.mimetype));
    return this.prisma.media.create({
      data: {
        type: this.typeFor(file.mimetype),
        fileName: key.split('/').pop() ?? file.originalname,
        originalName: file.originalname,
        mimeType: file.mimetype,
        sizeBytes: file.size,
        url,
        storageKey: key,
        uploadedById,
      },
    });
  }

  list() {
    return this.prisma.media.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
  }

  private typeFor(mime: string): MediaType {
    if (mime.startsWith('image/')) return MediaType.IMAGE;
    if (mime.startsWith('video/')) return MediaType.VIDEO;
    if (mime.startsWith('audio/')) return MediaType.AUDIO;
    return MediaType.DOCUMENT;
  }

  private folderFor(mime: string) {
    return this.typeFor(mime).toLowerCase() + 's';
  }
}
