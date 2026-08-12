import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AppService } from './app.service';

async function bootstrap() {
  // Create a standalone NestJS application context (no HTTP server listener)
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false, // Mute standard NestJS framework initialization logs for clean CLI interface
  });
  
  const appService = app.get(AppService);
  
  try {
    await appService.run();
  } catch (error) {
    console.error('Fatal application error:', error);
  } finally {
    await app.close();
    process.exit(0);
  }
}

bootstrap();
