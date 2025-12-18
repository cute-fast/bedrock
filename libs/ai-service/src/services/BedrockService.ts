import {
  BedrockRuntimeClient,
  ConverseCommand,
  Message,
  SystemContentBlock,
} from '@aws-sdk/client-bedrock-runtime';
import { createDefaultLogger, Logger } from '@nrcs-monorepo/logger';
import { defaultLLMConfig } from '../config/LLMConfig';
import { ILLMService } from '../interfaces/LLMInterface';
import { LLMRequestPayload, LLMResponsePayload } from '../types/LLMTypes';

export interface BedrockServiceConfig {
  region: string;
  credentials?: {
    accessKeyId: string;
    secretAccessKey: string;
  };
}

function sanitizeMarkdown(text: string): string {
  if (!text || typeof text !== 'string') {
    return text;
  }

  // Remove markdown code block markers (```json, ```, etc.)
  // Pattern matches:
  // - Opening markers: ```json or ``` at start of line
  // - Closing markers: ``` at end of line
  // Uses multiline mode to match start/end of lines
  const sanitized = text
    .replace(/^```(?:json|javascript|js)?\n?/gm, '') // Remove opening markers (```json, ```js, ```)
    .replace(/\n?```$/gm, '') // Remove closing markers (```)
    .trim();

  return sanitized;
}

export class BedrockService implements ILLMService {
  private client: BedrockRuntimeClient;
  private logger: Logger;
  private config: BedrockServiceConfig;

  constructor(config: BedrockServiceConfig, logger?: Logger) {
    this.config = config;
    this.logger = logger || createDefaultLogger();

    const clientConfig: BedrockServiceConfig = { region: this.config.region || defaultLLMConfig.region };
    
    // If config has credentials, use them. Otherwise check defaults credential chain by SDK
    if (this.config.credentials?.accessKeyId && this.config.credentials?.secretAccessKey) {
      clientConfig.credentials = this.config.credentials;
    }

    this.client = new BedrockRuntimeClient(clientConfig);
  }

  public async process(request: LLMRequestPayload): Promise<LLMResponsePayload> {

    const startTime = Date.now();
    const { inputText, taskType } = request;

    const taskConfig = defaultLLMConfig.tasks[taskType];
    if (!taskConfig) {
      throw new Error(`Invalid task type: ${taskType}`);
    }

    const selectedModelId = taskConfig.modelId;

    try {

      const temperature = defaultLLMConfig.defaultInferenceConfig.temperature;
      const maxTokens = defaultLLMConfig.defaultInferenceConfig.maxTokens;

      const systemPrompt: SystemContentBlock[] = [
        {
          text: `${taskConfig.systemPrompt}\n\n${defaultLLMConfig.guardrails.contentSafety}`,
        },
      ];

      const messages: Message[] = [
        {
          role: 'user',
          content: [{ text: `${inputText}` }],
        },
      ];

      // support the unique inference config for different models
      const command = new ConverseCommand({
        modelId: selectedModelId,
        messages,
        system: systemPrompt,
        inferenceConfig: {
          maxTokens,
          temperature,
        },
      });

    
      const response = await this.client.send(command);

      const outputText = response.output?.message?.content?.[0]?.text;

      if (!outputText) {
        throw new Error('Empty response from LLM provider');
      }
      
      const cleanOutput = sanitizeMarkdown(outputText);

      let parsedData;
      try {
        parsedData = JSON.parse(cleanOutput);
      } catch {
        this.logger.error('Failed to parse LLM JSON response', { cleanOutput });
        throw new Error('Invalid JSON response from LLM');
      }

      const latencyMs = Date.now() - startTime;

      this.logger.info('LLM Request completed successfully', {
        taskType,
        modelId: selectedModelId,
        latencyMs,
      });

      return {
        data: parsedData,
        metadata: {
          modelId: selectedModelId,
          latencyMs,
          usage: {
            inputTokens: response.usage?.inputTokens || 0,
            outputTokens: response.usage?.outputTokens || 0,
            totalTokens: response.usage?.totalTokens || 0,
          },
        },
      } as LLMResponsePayload;
    } catch (error) {
      this.logger.error('LLM Service Error', { error, taskType, modelId: selectedModelId });
      
      if (error instanceof Error) {
        throw new Error(`AI Service Failed: ${error.message}`);
      }
      throw new Error('AI Service Failed: Unknown error');
    }
  }
}

