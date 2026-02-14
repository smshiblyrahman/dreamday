import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })
  );
  app.setGlobalPrefix('users');
  const port = process.env.PORT ?? 3002;
  await app.listen(port);
  console.log(`User service listening on port ${port}`);
}

bootstrap().catch((e) => {
  console.error(e);
  process.exit(1);
});
