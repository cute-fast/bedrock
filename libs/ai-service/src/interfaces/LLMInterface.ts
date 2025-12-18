import { LLMRequestPayload, LLMResponsePayload } from '../types/LLMTypes';

export interface ILLMService {
  process(request: LLMRequestPayload): Promise<LLMResponsePayload>;
}

