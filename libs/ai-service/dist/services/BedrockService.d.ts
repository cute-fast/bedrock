import { Logger } from '@nrcs-monorepo/logger';
import { ILLMService } from '../interfaces/LLMInterface';
import { LLMRequestPayload, LLMResponsePayload } from '../types/LLMTypes';
export interface BedrockServiceConfig {
    region: string;
    credentials?: {
        accessKeyId: string;
        secretAccessKey: string;
    };
}
export declare class BedrockService implements ILLMService {
    private client;
    private logger;
    private config;
    constructor(config: BedrockServiceConfig, logger?: Logger);
    process(request: LLMRequestPayload): Promise<LLMResponsePayload>;
}
//# sourceMappingURL=BedrockService.d.ts.map