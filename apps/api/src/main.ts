import 'reflect-metadata';
import * as dotenv from 'dotenv';
import { resolve } from 'path';
dotenv.config({ path: resolve(__dirname, '../../../.env') });
dotenv.config(); // also load apps/api/.env if present
import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: false });

  const config = {
    port: parseInt(process.env.API_PORT ?? '4000', 10),
    corsOrigins: (process.env.CORS_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean),
  };

  app.use(helmet());
  app.use(cookieParser());
  app.enableCors({
    origin: config.corsOrigins.length ? config.corsOrigins : true,
    credentials: true,
  });
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Swagger
  const swagger = new DocumentBuilder()
    .setTitle('Cahaya Addaroin API')
    .setDescription('API untuk aplikasi Yayasan Cahaya Addaroin')
    .setVersion('0.1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swagger);
  SwaggerModule.setup('docs', app, document);

  await app.listen(config.port, '0.0.0.0');
  Logger.log(`🚀 API running at http://localhost:${config.port}/api/v1`, 'Bootstrap');
  Logger.log(`📚 Swagger at http://localhost:${config.port}/docs`, 'Bootstrap');
}

bootstrap();
