import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable class-validator on all incoming requests
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Allow cross-origin requests from the gateway
  app.enableCors();

  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`Auth service running on http://localhost:${port}/graphql`);
}

bootstrap();
