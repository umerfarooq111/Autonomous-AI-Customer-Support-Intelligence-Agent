import { Injectable, Logger } from '@nestjs/common';
import { LLMService } from '../llm/llm.service';
import { ScraperService } from '../scraper/scraper.service';
import { SYSTEM_PROMPT } from './analyzecomment';
import { CustomerInsightReportSchema } from '../schemas/output';
import { tool } from '@langchain/core/tools';
import { AIMessage, BaseMessage, HumanMessage, SystemMessage, ToolMessage } from '@langchain/core/messages';
import { z } from 'zod';

@Injectable()
export class AgentService {
  private readonly logger = new Logger(AgentService.name);

  constructor(
    private llmService: LLMService,
    private scraperService: ScraperService,
  ) {}

  async runAgent(url: string, customSystemPrompt?: string): Promise<any> {
    const systemPrompt = customSystemPrompt || SYSTEM_PROMPT;
    const llm = this.llmService.getLLM();

    // Define the tools using @langchain/core/tools
    const detectPlatformTool = tool(
      async ({ url }) => {
        return this.scraperService.detectPlatform(url);
      },
      {
        name: 'detect_platform',
        description: 'Detect social media platform from URL.',
        schema: z.object({
          url: z.string().describe('The social media post URL'),
        }),
      }
    );

    const extractCommentsTool = tool(
      async ({ url }) => {
        const res = await this.scraperService.extractComments(url);
        return typeof res === 'string' ? res : JSON.stringify(res);
      },
      {
        name: 'extract_comments',
        description: 'Extract comments from social media URL using Apify.',
        schema: z.object({
          url: z.string().describe('The social media post URL'),
        }),
      }
    );

    const tools = [detectPlatformTool, extractCommentsTool];
    const llmWithTools = llm.bindTools(tools);

    const messages: BaseMessage[] = [
      new SystemMessage(systemPrompt),
      new HumanMessage(`Analyze this social media post: ${url}\n\nFind customer issues and recommend actions.`),
    ];

    let steps = 0;
    while (steps < 15) {
      this.logger.log(`Agent Step ${steps + 1}: Invoking LLM...`);
      const response = await llmWithTools.invoke(messages);
      messages.push(response);

      if (response.tool_calls && response.tool_calls.length > 0) {
        for (const toolCall of response.tool_calls) {
          this.logger.log(`Agent executing tool call: ${toolCall.name} with args: ${JSON.stringify(toolCall.args)}`);
          let toolResult: string;
          if (toolCall.name === 'detect_platform') {
            toolResult = this.scraperService.detectPlatform(toolCall.args.url);
          } else if (toolCall.name === 'extract_comments') {
            const res = await this.scraperService.extractComments(toolCall.args.url);
            toolResult = typeof res === 'string' ? res : JSON.stringify(res);
          } else {
            toolResult = 'Unknown tool';
          }

          messages.push(new ToolMessage({
            name: toolCall.name,
            content: toolResult,
            tool_call_id: toolCall.id!,
          }));
        }
      } else {
        break;
      }
      steps++;
    }

    this.logger.log('Structuring final report output...');
    const llmWithStructuredOutput = llm.withStructuredOutput(CustomerInsightReportSchema);
    
    const structuredResponse = await llmWithStructuredOutput.invoke([
      ...messages,
      new HumanMessage('Format the analysis into the required structured JSON report schema.'),
    ]);
    
    return {
      structured_response: structuredResponse,
      messages: messages,
    };
  }
}
