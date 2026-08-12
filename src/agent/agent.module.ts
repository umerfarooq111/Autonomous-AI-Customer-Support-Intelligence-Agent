import { Module } from '@nestjs/common';
import { LLMModule } from '../llm/llm.module';
import { ScraperModule } from '../scraper/scraper.module';
import { AgentService } from './agent.service';

@Module({
  imports: [LLMModule, ScraperModule],
  providers: [AgentService],
  exports: [AgentService],
})
export class AgentModule {}
