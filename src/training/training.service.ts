import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import { LLMService } from '../llm/llm.service';
import { SystemMessage, HumanMessage } from '@langchain/core/messages';
import { TRAIN_SYSTEM_PROMPT } from './trainprompt';

@Injectable()
export class TrainingService {
  constructor(private llmService: LLMService) {}

  async train(trainingDataPath: string): Promise<string> {
    if (!fs.existsSync(trainingDataPath)) {
      throw new Error(`Training dataset not found at ${trainingDataPath}`);
    }

    const trainingDataContent = fs.readFileSync(trainingDataPath, 'utf-8');
    const trainingData = JSON.parse(trainingDataContent);

    const llm = this.llmService.getLLM();
    
    const messages = [
      new SystemMessage(TRAIN_SYSTEM_PROMPT),
      new HumanMessage(`Here is the TrainingData.json dataset:\n\n${JSON.stringify(trainingData, null, 2)}`),
    ];

    const response = await llm.invoke(messages);
    return response.content as string;
  }
}
