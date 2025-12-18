import express, { Router } from 'express';
import { AiController } from '../controllers/AiController';
import {
  SummarizeRequestSchema,
  StoryRequestSchema,
  TagsRequestSchema,
} from '../dtos/AiRequestDto';
// import { authMiddleware } from '@nrcs-story-api/middlewares';
import { validateRequest } from '~/common';
import { defaultBedrockService } from '@nrcs-monorepo/ai-service';

const routerAi: Router = express.Router();

const aiService = defaultBedrockService;
const aiController = new AiController(aiService);

// Authentication & authorization middleware
// routerAi.use(authMiddleware); // Verify JWT token

// POST /ai/summarize - Generate summary using AI
routerAi.post(
  '/summarize',
  validateRequest({ body: SummarizeRequestSchema }),
  aiController.summarize
);

// POST /ai/story - Generate story using AI
routerAi.post(
  '/story',
  validateRequest({ body: StoryRequestSchema }),
  aiController.generateStory
);

// POST /ai/tags - Extract tags using AI
routerAi.post(
  '/tags',
  validateRequest({ body: TagsRequestSchema }),
  aiController.extractTags
);

export default routerAi;

