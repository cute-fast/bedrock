import { Request, Response, NextFunction } from 'express';
import request from 'supertest';
import app from '@nrcs-story-api/app';
import { HttpStatusCode } from '@nrcs-monorepo/http-errors';
import { AuthToken } from '../../mocks/AuthToken';
import { MockAuthUser, MockAuthAbility } from '../../mocks/MockAuthUser';
import { LLMModelId, LLMResponsePayload } from '@nrcs-monorepo/ai-service';

// Mock authentication middleware
jest.mock('../../../../middlewares/auth/AuthMiddleware', () => ({
  authMiddleware: (req: Request, res: Response, next: NextFunction) => {
    // Only set token if Authorization header is present (simulating real auth behavior)
    if (req.headers.authorization) {
      req.token = AuthToken;
      next();
    } else {
      res.status(401).json({ success: false, message: 'Unauthorized' });
    }
  },
}));

// Mock connectToMongo middleware
jest.mock('../../../../middlewares', () => ({
  ...jest.requireActual('../../../../middlewares'),
  connectToMongo: (req: Request, res: Response, next: NextFunction) => {
    next();
  },
}));

// Mock RBAC middleware from @nrcs-monorepo/auth
jest.mock('@nrcs-monorepo/auth', () => ({
  ...jest.requireActual('@nrcs-monorepo/auth'),
  attachDatabaseUser:
    () => (req: Request, res: Response, next: NextFunction) => {
      req.user = MockAuthUser;
      req.ability = MockAuthAbility;
      next();
    },
}));

// Mock the AI service
jest.mock('@nrcs-monorepo/ai-service', () => {
  const actual = jest.requireActual('@nrcs-monorepo/ai-service');
  return {
    ...actual,
    defaultBedrockService: {
      process: jest.fn(),
    },
  };
});

import { defaultBedrockService } from '@nrcs-monorepo/ai-service';
const mockedBedrockService = defaultBedrockService as jest.Mocked<typeof defaultBedrockService>;

describe('AI Endpoints Integration Tests', () => {
  const basePath = '/api/v1/story-service/ai';

  beforeEach(() => {
    jest.clearAllMocks();
    (mockedBedrockService.process as jest.Mock).mockClear();
  });

  describe('POST /ai/summarize', () => {
    it('should return 401 when not authenticated', async () => {
      const response = await request(app)
        .post(`${basePath}/summarize`)
        .send({
          inputText: 'Test input text',
        });

      expect(response.status).toBe(HttpStatusCode.UNAUTHORIZED);
    });

    it('should return 400 when inputText is missing', async () => {
      const response = await request(app)
        .post(`${basePath}/summarize`)
        .set('Authorization', 'Bearer valid-token')
        .send({});

      expect(response.status).toBe(HttpStatusCode.BAD_REQUEST);
    });

    it('should return 400 when inputText is empty', async () => {
      const response = await request(app)
        .post(`${basePath}/summarize`)
        .set('Authorization', 'Bearer valid-token')
        .send({
          inputText: '',
        });

      expect(response.status).toBe(HttpStatusCode.BAD_REQUEST);
    });


    it('should return 200 and generate summary successfully', async () => {
      const mockLLMResponse: LLMResponsePayload = {
        data: { summary: 'This is a test summary of the input text.' },
        metadata: {
          modelId: LLMModelId.COHERE_COMMAND_R_PLUS,
          latencyMs: 1000,
          usage: {
            inputTokens: 50,
            outputTokens: 25,
            totalTokens: 75,
          },
        },
      };

      (mockedBedrockService.process as jest.Mock).mockResolvedValue(mockLLMResponse);

      const response = await request(app)
        .post(`${basePath}/summarize`)
        .set('Authorization', 'Bearer valid-token')
        .send({
          inputText: 'This is a long article that needs to be summarized.',
        });

      expect(response.status).toBe(HttpStatusCode.OK);
      expect(response.body).toEqual({
        success: true,
        data: mockLLMResponse.data,
        metadata: mockLLMResponse.metadata,
      });
    });

  });

  describe('POST /ai/story', () => {
    it('should return 401 when not authenticated', async () => {
      const response = await request(app)
        .post(`${basePath}/story`)
        .send({
          inputText: 'Test input text',
        });

      expect(response.status).toBe(HttpStatusCode.UNAUTHORIZED);
    });

    it('should return 400 when inputText is missing', async () => {
      const response = await request(app)
        .post(`${basePath}/story`)
        .set('Authorization', 'Bearer valid-token')
        .send({});

      expect(response.status).toBe(HttpStatusCode.BAD_REQUEST);
    });

    it('should return 200 and generate story successfully', async () => {
      const mockLLMResponse: LLMResponsePayload = {
        data: {
          title: 'The Test Story',
          story: 'Once upon a time, there was a brave knight who saved the kingdom.',
        },
        metadata: {
          modelId: LLMModelId.MISTRAL_LARGE,
          latencyMs: 2000,
          usage: {
            inputTokens: 100,
            outputTokens: 200,
            totalTokens: 300,
          },
        },
      };

      (mockedBedrockService.process as jest.Mock).mockResolvedValue(mockLLMResponse);

      const response = await request(app)
        .post(`${basePath}/story`)
        .set('Authorization', 'Bearer valid-token')
        .send({
          inputText: 'Create a story about a brave knight.',
        });

      expect(response.status).toBe(HttpStatusCode.OK);
      expect(response.body).toEqual({
        success: true,
        data: mockLLMResponse.data,
        metadata: mockLLMResponse.metadata,
      });
    });
  });

  describe('POST /ai/tags', () => {
    it('should return 401 when not authenticated', async () => {
      const response = await request(app)
        .post(`${basePath}/tags`)
        .send({
          inputText: 'Test input text',
        });

      expect(response.status).toBe(HttpStatusCode.UNAUTHORIZED);
    });

    it('should return 400 when inputText is missing', async () => {
      const response = await request(app)
        .post(`${basePath}/tags`)
        .set('Authorization', 'Bearer valid-token')
        .send({});

      expect(response.status).toBe(HttpStatusCode.BAD_REQUEST);
    });

    it('should return 200 and extract tags successfully', async () => {
      const mockLLMResponse: LLMResponsePayload = {
        data: {
          tags: ['technology', 'AI', 'machine learning', 'artificial intelligence'],
        },
        metadata: {
          modelId: LLMModelId.COHERE_COMMAND_R,
          latencyMs: 800,
          usage: {
            inputTokens: 75,
            outputTokens: 15,
            totalTokens: 90,
          },
        },
      };

      (mockedBedrockService.process as jest.Mock).mockResolvedValue(mockLLMResponse);

      const response = await request(app)
        .post(`${basePath}/tags`)
        .set('Authorization', 'Bearer valid-token')
        .send({
          inputText: 'This article discusses artificial intelligence and machine learning technologies.',
        });

      expect(response.status).toBe(HttpStatusCode.OK);
      expect(response.body).toEqual({
        success: true,
        data: mockLLMResponse.data,
        metadata: mockLLMResponse.metadata,
      });
    });
  });
});

