import { Request, Response, NextFunction } from 'express';
import { AiController } from '../../../../api/v1/ai/controllers/AiController';
import {
  ILLMService,
  LLMTaskType,
  LLMModelId,
  LLMResponsePayload,
} from '@nrcs-monorepo/ai-service';
import { HttpStatusCode } from '@nrcs-monorepo/http-errors';
import { AuthToken } from '../../mocks/AuthToken';

jest.mock('@nrcs-monorepo/auth', () => ({
  getUserIdFromToken: jest.fn(
    (req: Request) => (req.token as any)?.sub || 'user-123'
  ),
}));

describe('AiController', () => {
  let controller: AiController;
  let mockLLMService: jest.Mocked<ILLMService>;
  let mockRequest: Request;
  let mockResponse: Response;
  let mockNext: NextFunction;

  const mockLLMResponse: LLMResponsePayload = {
    data: { summary: 'This is a test summary' },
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

  beforeEach(() => {
    mockLLMService = {
      process: jest.fn(),
    } as jest.Mocked<ILLMService>;

    controller = new AiController(mockLLMService);

    mockRequest = {
      token: AuthToken,
      locals: {
        body: {},
      },
    } as Request;

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
    } as unknown as Response;

    mockNext = jest.fn();

    jest.clearAllMocks();
  });

  describe('summarize', () => {
    it('should generate summary successfully', async () => {
      const requestData = {
        inputText: 'This is a long article that needs to be summarized.',
      };
      mockRequest.locals.body = requestData;
      mockLLMService.process.mockResolvedValue(mockLLMResponse);

      await controller.summarize(mockRequest, mockResponse, mockNext);

      expect(mockLLMService.process).toHaveBeenCalledWith({
        inputText: requestData.inputText,
        taskType: LLMTaskType.SUMMARIZE,
      });

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatusCode.OK);
      expect(mockResponse.send).toHaveBeenCalledWith({
        success: true,
        data: mockLLMResponse.data,
        metadata: mockLLMResponse.metadata,
      });
      expect(mockNext).not.toHaveBeenCalled();
    });


    it('should handle errors and call next with InternalServerError', async () => {
      const error = new Error('AWS Bedrock error');
      mockRequest.locals.body = { inputText: 'Test' };
      mockLLMService.process.mockRejectedValue(error);

      await controller.summarize(mockRequest, mockResponse, mockNext);

      expect(mockNext).toHaveBeenCalledWith(
        expect.objectContaining({
          message: expect.stringContaining('Failed to generate summary'),
        })
      );
    });
  });

  describe('generateStory', () => {
    it('should generate story successfully', async () => {
      const storyResponse: LLMResponsePayload = {
        data: {
          title: 'The Test Story',
          story: 'Once upon a time...',
        },
        metadata: {
          modelId: LLMModelId.COHERE_COMMAND_R_PLUS,
          latencyMs: 2000,
          usage: {
            inputTokens: 100,
            outputTokens: 200,
            totalTokens: 300,
          },
        },
      };

      const requestData = {
        inputText: 'Create a story about a brave knight.',
      };
      mockRequest.locals.body = requestData;
      mockLLMService.process.mockResolvedValue(storyResponse);

      await controller.generateStory(mockRequest, mockResponse, mockNext);

      expect(mockLLMService.process).toHaveBeenCalledWith({
        inputText: requestData.inputText,
        taskType: LLMTaskType.GENERATE_STORY,
      });

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatusCode.OK);
      expect(mockResponse.send).toHaveBeenCalledWith({
        success: true,
        data: storyResponse.data,
        metadata: storyResponse.metadata,
      });
    });

    it('should handle errors', async () => {
      const error = new Error('Story generation failed');
      mockRequest.locals.body = { inputText: 'Test' };
      mockLLMService.process.mockRejectedValue(error);

      await controller.generateStory(mockRequest, mockResponse, mockNext);

      expect(mockNext).toHaveBeenCalledWith(
        expect.objectContaining({
          message: expect.stringContaining('Failed to generate story'),
        })
      );
    });
  });

  describe('extractTags', () => {
    it('should extract tags successfully', async () => {
      const tagsResponse: LLMResponsePayload = {
        data: {
          tags: ['technology', 'AI', 'machine learning'],
        },
        metadata: {
          modelId: LLMModelId.COHERE_COMMAND_R_PLUS,
          latencyMs: 800,
          usage: {
            inputTokens: 75,
            outputTokens: 15,
            totalTokens: 90,
          },
        },
      };

      const requestData = {
        inputText: 'This article discusses artificial intelligence and machine learning technologies.',
      };
      mockRequest.locals.body = requestData;
      mockLLMService.process.mockResolvedValue(tagsResponse);

      await controller.extractTags(mockRequest, mockResponse, mockNext);

      expect(mockLLMService.process).toHaveBeenCalledWith({
        inputText: requestData.inputText,
        taskType: LLMTaskType.EXTRACT_TAGS,
      });

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatusCode.OK);
      expect(mockResponse.send).toHaveBeenCalledWith({
        success: true,
        data: tagsResponse.data,
        metadata: tagsResponse.metadata,
      });
    });

    it('should handle errors', async () => {
      const error = new Error('Tag extraction failed');
      mockRequest.locals.body = { inputText: 'Test' };
      mockLLMService.process.mockRejectedValue(error);

      await controller.extractTags(mockRequest, mockResponse, mockNext);

      expect(mockNext).toHaveBeenCalledWith(
        expect.objectContaining({
          message: expect.stringContaining('Failed to extract tags'),
        })
      );
    });
  });
});

