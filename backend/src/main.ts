import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors({
    origin: 'http://localhost:3000',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  
  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle('CRUD API - Multi-Account')
    .setDescription('API REST completa para gerenciamento de contas e usuários - Next.js + NestJS')
    .setVersion('1.0')
    .addTag('auth', 'Endpoints de autenticação')
    .addTag('accounts', 'Endpoints para gerenciamento de contas')
    .addTag('users', 'Endpoints para gerenciamento de usuários')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Digite o token JWT gerado no login (sem a palavra "Bearer")',
      },
      'JWT-auth',
    )
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  
  await app.listen(4000);
  console.log('🚀 Backend rodando em http://localhost:4000');
  console.log('📚 Swagger disponível em http://localhost:4000/api');
}
bootstrap();