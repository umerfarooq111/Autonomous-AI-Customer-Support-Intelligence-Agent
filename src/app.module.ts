import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppService } from './app.service';
import { LLMModule } from './llm/llm.module';
import { ScraperModule } from './scraper/scraper.module';
import { TrainingModule } from './training/training.module';
import { AgentModule } from './agent/agent.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    LLMModule,
    ScraperModule,
    TrainingModule,
    AgentModule,
  ],
  providers: [AppService],
})
export class AppModule {}
