import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Client } from 'minio';
import { randomUUID } from 'crypto';
import { extname } from 'path';

@Injectable()
export class StorageService implements OnModuleInit {
  private readonly logger = new Logger(StorageService.name);
  private client!: Client;
  private bucket!: string;
  private publicUrl!: string;

  onModuleInit() {
    const endpoint = process.env.MINIO_ENDPOINT ?? 'http://localhost:9100';
    const url = new URL(endpoint);
    this.client = new Client({
      endPoint: url.hostname,
      port: parseInt(url.port || (url.protocol === 'https:' ? '443' : '80'), 10),
      useSSL: url.protocol === 'https:',
      accessKey: process.env.MINIO_ROOT_USER ?? '',
      secretKey: process.env.MINIO_ROOT_PASSWORD ?? '',
      region: process.env.MINIO_REGION ?? 'us-east-1',
    });
    this.bucket = process.env.MINIO_BUCKET ?? 'cahaya-media';
    this.publicUrl = process.env.MINIO_PUBLIC_URL ?? endpoint;
    this.ensureBucket().catch((e) => this.logger.error('MinIO ensureBucket', e));
  }

  private async ensureBucket() {
    const exists = await this.client.bucketExists(this.bucket).catch(() => false);
    if (!exists) {
      await this.client.makeBucket(this.bucket);
      this.logger.log(`Created bucket: ${this.bucket}`);
    }
  }

  async upload(
    file: Express.Multer.File,
    folder = 'media',
  ): Promise<{ key: string; url: string }> {
    const key = `${folder}/${Date.now()}-${randomUUID()}${extname(file.originalname)}`;
    await this.client.putObject(this.bucket, key, file.buffer, file.size, {
      'Content-Type': file.mimetype,
    });
    return { key, url: `${this.publicUrl}/${this.bucket}/${key}` };
  }

  async getPresignedUrl(key: string, expiresInSec = 3600): Promise<string> {
    return this.client.presignedGetObject(this.bucket, key, expiresInSec);
  }

  async delete(key: string): Promise<void> {
    await this.client.removeObject(this.bucket, key);
  }
}
