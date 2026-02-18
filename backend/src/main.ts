import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import * as cookieParser from 'cookie-parser';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';

function buildDatabaseUrl() {
  const {
    POSTGRES_HOST,
    POSTGRES_PORT,
    POSTGRES_DB,
    POSTGRES_USER,
    POSTGRES_PASSWORD,
  } = process.env;

  if (
    !POSTGRES_HOST ||
    !POSTGRES_PORT ||
    !POSTGRES_DB ||
    !POSTGRES_USER ||
    !POSTGRES_PASSWORD
  ) {
    throw new Error('Missing DB env vars');
  }

  const password = encodeURIComponent(POSTGRES_PASSWORD);

  process.env.DATABASE_URL =
    `postgresql://${POSTGRES_USER}:${password}` +
    `@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}?schema=public`;
}

async function bootstrap() {
  buildDatabaseUrl();

  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());

  const config = new DocumentBuilder()
    .setTitle('Practice')
    .setDescription('This is the primary logic center for the chat app.')
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.MQTT,
    options: {
      url: process.env.MQTT_URL || 'mqtt://mqtt:1883',
      username: process.env.MQTT_USER,
      password: process.env.MQTT_PASS,
    },
  });

  await app.startAllMicroservices(); 
  console.log('MQTT Microservice is starting...');

  process.on('SIGTERM', async () => {
    console.log('SIGTERM received, shutting down...');
    await app.close();
    process.exit(0);
  });

  process.on('SIGINT', async () => {
    console.log('SIGINT received, shutting down...');
    await app.close();
    process.exit(0);
  });

  app.enableCors({
    // Explicitly allow your Next.js dev server
    origin: 'http://localhost:3000',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true, // Required if you are sending cookies or Auth headers
  });

  await app.listen(8080, '0.0.0.0');
}
bootstrap();
