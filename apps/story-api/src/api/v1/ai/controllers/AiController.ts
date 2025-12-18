import { Request, Response, NextFunction } from 'express';
import { HttpStatusCode, InternalServerError } from '@nrcs-monorepo/http-errors';
import {
  LLMTaskType,
  ILLMService,
  LLMRequestPayload,
} from '@nrcs-monorepo/ai-service';
import {
  SummarizeRequestDto,
  StoryRequestDto,
  TagsRequestDto,
} from '../dtos/AiRequestDto';

export class AiController {
  constructor(private readonly llmService: ILLMService) {}

  summarize = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const requestData = req.locals.body as SummarizeRequestDto;
      const payload: LLMRequestPayload = {
        inputText: requestData.inputText,
        taskType: LLMTaskType.SUMMARIZE,
      };

      const response = await this.llmService.process(payload);

      res.status(HttpStatusCode.OK).send({
        success: true,
        data: response.data,
        metadata: response.metadata,
      });
    } catch (error) {
      next(
        new InternalServerError(
          `Failed to generate summary: ${error instanceof Error ? error.message : 'Unknown error'}`
        )
      );
    }
  };

  generateStory = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const requestData = req.locals.body as StoryRequestDto;
      const payload: LLMRequestPayload = {
        inputText: requestData.inputText,
        taskType: LLMTaskType.GENERATE_STORY,
      };

      const response = await this.llmService.process(payload);

      res.status(HttpStatusCode.OK).send({
        success: true,
        data: response.data,
        metadata: response.metadata,
      });
    } catch (error) {     
      next(
        new InternalServerError(
          `Failed to generate story: ${error instanceof Error ? error.message : 'Unknown error'}`
        )
      );
    }
  };

  extractTags = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const requestData = req.locals.body as TagsRequestDto;
      const payload: LLMRequestPayload = {
        inputText: requestData.inputText,
        taskType: LLMTaskType.EXTRACT_TAGS,
      };

      const response = await this.llmService.process(payload);

      res.status(HttpStatusCode.OK).send({
        success: true,
        data: response.data,
        metadata: response.metadata,
      });
    } catch (error) {
      next(
        new InternalServerError(
          `Failed to extract tags: ${error instanceof Error ? error.message : 'Unknown error'}`
        )
      );
    }
  };
}

