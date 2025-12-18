import { BedrockService, BedrockServiceConfig } from './services/BedrockService';
import { ILLMService } from './interfaces/LLMInterface';
import { defaultLLMConfig } from './config/LLMConfig';
import { createDefaultLogger } from '@nrcs-monorepo/logger';

function createBedrockService(): ILLMService {
  const config: BedrockServiceConfig = {
    region: defaultLLMConfig.region,
  };

  return new BedrockService(config, createDefaultLogger());
}

export const defaultBedrockService = createBedrockService();