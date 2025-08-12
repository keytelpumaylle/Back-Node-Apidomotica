import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter()
  );

  // Pipes globales
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    })
  );

  app.enableCors();
  

  // 📘 Swagger Config
  const config = new DocumentBuilder()
    .setTitle('API RFID')
    .setDescription('Documentación de la API para gestión de usuarios y tarjetas RFID')
    .setVersion('1.0')
    .addTag('rfid')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/docs', app, document);

  // 🚀 Inicia servidor
  await app.listen(3000, '0.0.0.0');
  console.log('API running on http://localhost:3000');
  console.log('Swagger docs available at http://localhost:3000/docs');
}

bootstrap();
