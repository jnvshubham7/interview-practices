/**
 * Main Entry Point for NestJS Application
 * This is the bootstrap file that starts the entire application
 * 
 * KEY CONCEPTS:
 * - NestFactory: Used to create NestJS application instances
 * - AppModule: Root module that imports all other modules
 * - Global exception filters and pipes can be applied here
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  // Create the NestJS application using NestFactory
  const app = await NestFactory.create(AppModule);

  // Enable global validation pipe for DTO validation
  // This validates all incoming requests against DTOs with class-validator decorators
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Removes properties not defined in DTO
      forbidNonWhitelisted: true, // Throws error if extra properties are sent
      transform: true, // Automatically transforms payloads to DTO instances
      transformOptions: {
        enableImplicitConversion: true, // Converts string numbers to actual numbers
      },
    }),
  );

  // Enable CORS if needed for frontend communication
  app.enableCors();

  // Start listening on port 3000
  await app.listen(3000);
  console.log('🚀 NestJS Application running on http://localhost:3000');
}

// Call bootstrap function
bootstrap();
