import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ChatOpenAI } from '@langchain/openai';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';

@Injectable()
export class LLMService {
  constructor(private configService: ConfigService) {}

  getLLM(): any {
    const openaiKey = this.configService.get<string>('OPENAI_API_KEY');
    if (openaiKey) {
      return new ChatOpenAI({
        model: 'gpt-4o-mini',
        temperature: 0.2,
        apiKey: openaiKey,
      });
    } else {
      const geminiKey = this.configService.get<string>('GEMINI_API_KEY');
      if (!geminiKey) {
        throw new Error('Neither OPENAI_API_KEY nor GEMINI_API_KEY was found in the environment.');
      }
      return new ChatGoogleGenerativeAI({
        model: 'gemini-3.5-flash-lite',
        temperature: 0.1,
        apiKey: geminiKey,
      });
    }
  }
}
