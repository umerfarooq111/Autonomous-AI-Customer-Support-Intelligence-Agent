import { Injectable, Logger } from '@nestjs/common';
import { TrainingService } from './training/training.service';
import { AgentService } from './agent/agent.service';
import { ANALYZE_SYSTEM_PROMPT, SYSTEM_PROMPT } from './agent/analyzecomment';
import * as path from 'path';
import * as fs from 'fs';
import * as readline from 'readline';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(
    private trainingService: TrainingService,
    private agentService: AgentService,
  ) {}

  async run(): Promise<void> {
    console.log('='.repeat(60));
    console.log('AI Customer Intelligence Agent');
    console.log('='.repeat(60));

    // 1. Startup Training Phase
    console.log('\n[Step 1/2] Training Phase: Learning customer behavior & complaint patterns...');
    
    // TrainingData.json should be in the root directory (one level up from src or process.cwd)
    let trainingDataPath = path.join(process.cwd(), 'TrainingData.json');
    if (!fs.existsSync(trainingDataPath)) {
      const baseDir = path.resolve(__dirname, '..');
      trainingDataPath = path.join(baseDir, 'TrainingData.json');
    }

    let dynamicSystemPrompt: string = SYSTEM_PROMPT;

    if (fs.existsSync(trainingDataPath)) {
      try {
        console.log(` -> Loading training dataset from ${trainingDataPath}...`);
        console.log(' -> Querying LLM to extract domain knowledge from TrainingData.json...');
        const domainKnowledge = await this.trainingService.train(trainingDataPath);
        
        console.log(' -> Training completed successfully! Injecting domain knowledge...');
        dynamicSystemPrompt = ANALYZE_SYSTEM_PROMPT.replace('{domain_knowledge}', domainKnowledge);
        console.log(' -> Agent is now trained and fully loaded.');
      } catch (error) {
        console.log(` WARNING: Dynamic training failed (${error.message || error}). Falling back to pre-compiled domain knowledge...`);
      }
    } else {
      console.log(' WARNING: TrainingData.json not found! Falling back to pre-compiled domain knowledge...');
    }

    // 2. Analysis Phase
    console.log('\n[Step 2/2] Analysis Phase: Ready for social media URL.');
    console.log("Type 'q' to quit.");
    console.log('='.repeat(60));

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    const askUrl = () => {
      rl.question('\nEnter social media post URL: ', async (inputVal) => {
        const url = inputVal.trim();

        if (['q', 'quit', 'exit'].includes(url.toLowerCase())) {
          console.log('\nExiting AI Customer Intelligence Agent...');
          rl.close();
          return;
        }

        if (!url) {
          console.log('Error: URL cannot be empty.');
          askUrl();
          return;
        }

        console.log('\nProcessing... please wait (this might take a few moments)...');
        try {
          const result = await this.agentService.runAgent(url, dynamicSystemPrompt);

          if (result.structured_response) {
            console.log('\n=== Final Customer Intelligence Report ===');
            console.log(JSON.stringify(result.structured_response, null, 2));
          } else {
            console.log('\n=== Conversation History ===');
            for (const msg of result.messages || []) {
              console.log(`${msg.constructor.name || 'Message'}: ${msg.content}`);
            }
          }
        } catch (error) {
          console.log(`\nError: ${error.message || error}`);
          console.log('Please try another URL.');
        }

        askUrl();
      });
    };

    askUrl();

    return new Promise<void>((resolve) => {
      rl.on('close', () => {
        resolve();
      });
    });
  }
}
