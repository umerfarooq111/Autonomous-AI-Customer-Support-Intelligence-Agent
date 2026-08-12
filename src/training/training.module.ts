import { Module } from '@nestjs/common';
import { LLMModule } from '../llm/llm.module';
import { TrainingService } from './training.service';

@Module({
  imports: [LLMModule],
  providers: [TrainingService],
  exports: [TrainingService],
})
export class TrainingModule {}
