import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');
  app.enableCors({ origin: process.env.CORS_ORIGIN ?? true });
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`API Gateway listening on port ${port}`);
}

bootstrap().catch((e) => {
  console.error(e);
  process.exit(1);
});
