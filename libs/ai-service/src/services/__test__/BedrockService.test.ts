import { BedrockService } from '../BedrockService';
import { BedrockRuntimeClient } from '@aws-sdk/client-bedrock-runtime';
import { LLMTaskType } from '../../types/LLMTypes';
import { defaultLLMConfig } from '../../config/LLMConfig';
import type { Logger } from '@nrcs-monorepo/logger';

// Mock the LLMConfig module
jest.mock('../../config/LLMConfig', () => {
  const { LLMModelId } = jest.requireActual('../../types/LLMTypes');
  return {
    createLLMConfig: jest.fn(),
    defaultLLMConfig: {
      region: 'us-east-1',
      defaultInferenceConfig: {
        temperature: 0.1,
        maxTokens: 512,
      },
      tasks: {
        SUMMARIZE: {
          modelId: LLMModelId.COHERE_COMMAND_R_PLUS,
          systemPrompt: 'You are a precise summarization assistant.',
        },
        GENERATE_STORY: {
          modelId: LLMModelId.MISTRAL_LARGE,
          systemPrompt: 'You are a creative storyteller.',
        },
        EXTRACT_TAGS: {
          modelId: LLMModelId.COHERE_COMMAND_R,
          systemPrompt: 'You are a metadata extraction engine.',
        },
      },
      guardrails: {
        contentSafety: 'Ensure content is safe.',
      },
    },
  };
});

// Mock the AWS SDK
jest.mock('@aws-sdk/client-bedrock-runtime', () => ({
  BedrockRuntimeClient: jest.fn(),
  ConverseCommand: jest.fn(),
}));

type LoggerMethods = Pick<Logger, 'error' | 'info' | 'warn' | 'debug'>;
type MockedLogger = { [K in keyof LoggerMethods]: jest.Mock };

const mockLogger: MockedLogger = {
  error: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  debug: jest.fn(),
};
const loggerAdapter = mockLogger as unknown as Logger;

// Mock Logger
jest.mock('@nrcs-monorepo/logger', () => ({
  createDefaultLogger: jest.fn(() => mockLogger),
}));

describe('BedrockService', () => {
  let bedrockService: BedrockService;
  let mockBedrockClient: jest.Mocked<{ send: jest.Mock }>;

  beforeEach(() => {
    mockBedrockClient = {
      send: jest.fn(),
    };

    (BedrockRuntimeClient as jest.Mock).mockReturnValue(mockBedrockClient);

    bedrockService = new BedrockService(
      {
        region: defaultLLMConfig.region,
      },
      loggerAdapter
    );
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('should initialize BedrockRuntimeClient with provided configuration', () => {
      new BedrockService(
        { region: 'us-east-1' }, 
        loggerAdapter
      );

      // Credentials are not passed if not provided, allowing AWS SDK default credential chain
      expect(BedrockRuntimeClient).toHaveBeenCalledWith({
        region: 'us-east-1',
      });
    });

    it('should initialize with credentials if provided', () => {
      new BedrockService(
        { 
          region: 'us-east-1',
          credentials: {
            accessKeyId: 'test-key',
            secretAccessKey: 'test-secret',
          },
        },
        loggerAdapter
      );

      expect(BedrockRuntimeClient).toHaveBeenCalledWith({
        region: 'us-east-1',
        credentials: {
          accessKeyId: 'test-key',
          secretAccessKey: 'test-secret',
        },
      });
    });

    it('should not pass credentials when not provided in config', () => {
      new BedrockService(
        { region: 'us-east-1' },
        loggerAdapter
      );

      const callArgs = (BedrockRuntimeClient as jest.Mock).mock.calls[
        (BedrockRuntimeClient as jest.Mock).mock.calls.length - 1
      ][0];

      // Credentials should not be passed, allowing AWS SDK default credential chain
      expect(callArgs).not.toHaveProperty('credentials');
      expect(callArgs).toEqual({
        region: 'us-east-1',
      });
    });
  });

  describe('process', () => {
    const validRequest = {
      inputText: 'Test input text',
      taskType: LLMTaskType.SUMMARIZE,
    };

    it('should process a request successfully and return parsed data', async () => {
      const mockParsedData = { summary: 'This is a summary' };
      const mockResponse = {
        output: {
          message: {
            content: [{ text: JSON.stringify(mockParsedData) }],
          },
        },
        usage: {
          inputTokens: 10,
          outputTokens: 20,
          totalTokens: 30,
        },
      };

      mockBedrockClient.send.mockResolvedValue(mockResponse);

      const result = await bedrockService.process(validRequest);

      expect(result.data).toEqual(mockParsedData);
      expect(result.metadata.usage).toEqual(mockResponse.usage);
      expect(result.metadata.modelId).toBe(defaultLLMConfig.tasks[LLMTaskType.SUMMARIZE].modelId);
    });

    it('should process a story generation request successfully', async () => {
      const storyRequest = {
        inputText: 'Generate a story about cats',
        taskType: LLMTaskType.GENERATE_STORY,
      };

      const mockStoryData = {
        title: 'The Cat Story',
        story: 'Once upon a time, there was a brave cat who went on many adventures.',
      };

      const mockResponse = {
        output: {
          message: {
            content: [{ text: JSON.stringify(mockStoryData) }],
          },
        },
        usage: { inputTokens: 50, outputTokens: 100, totalTokens: 150 },
      };

      mockBedrockClient.send.mockResolvedValue(mockResponse);

      const result = await bedrockService.process(storyRequest);

      expect(result.data).toEqual(mockStoryData);
      expect(result.metadata.usage).toEqual(mockResponse.usage);
      expect(result.metadata.modelId).toBe(defaultLLMConfig.tasks[LLMTaskType.GENERATE_STORY].modelId);
    });

    it('should process a TAGS generation request successfully', async () => {
      const tagsRequest = {
        inputText: 'Content regarding space exploration',
        taskType: LLMTaskType.EXTRACT_TAGS,
      };

      const mockTagsData = {
        tags: ['space', 'NASA', 'Mars'],
      };

      const mockResponse = {
        output: {
          message: {
            content: [{ text: JSON.stringify(mockTagsData) }],
          },
        },
        usage: { inputTokens: 20, outputTokens: 10, totalTokens: 30 },
      };

      mockBedrockClient.send.mockResolvedValue(mockResponse);

      const result = await bedrockService.process(tagsRequest);

      expect(result.data).toEqual(mockTagsData);
      expect(result.metadata.usage).toEqual(mockResponse.usage);
      expect(result.metadata.modelId).toBe(defaultLLMConfig.tasks[LLMTaskType.EXTRACT_TAGS].modelId);
    });

    it('should throw Error when Bedrock response is empty', async () => {
      mockBedrockClient.send.mockResolvedValue({
        output: undefined, // Empty output
      });

      await expect(bedrockService.process(validRequest)).rejects.toThrow(Error);
      expect(mockLogger.error).toHaveBeenCalled();
    });

    it('should remove markdown code blocks from response before parsing', async () => {
      const mockParsedData = { summary: 'This is a summary' };
      const mockResponse = {
        output: {
          message: {
            content: [{ text: '```json\n' + JSON.stringify(mockParsedData) + '\n```' }],
          },
        },
        usage: {
          inputTokens: 10,
          outputTokens: 20,
          totalTokens: 30,
        },
      };

      mockBedrockClient.send.mockResolvedValue(mockResponse);

      const result = await bedrockService.process(validRequest);

      expect(result.data).toEqual(mockParsedData);
      expect(result.metadata.usage).toEqual(mockResponse.usage);
    });

    it('should throw Error when JSON parsing fails', async () => {
      mockBedrockClient.send.mockResolvedValue({
        output: {
          message: {
            content: [{ text: 'Invalid JSON String' }],
          },
        },
      });

      await expect(bedrockService.process(validRequest)).rejects.toThrow(Error);
      expect(mockLogger.error).toHaveBeenCalledWith(
        'LLM Service Error',
        expect.anything()
      );
    });

    it('should handle AWS SDK errors and wrap in Error', async () => {
      const awsError = new Error('AWS ThrottlingException');
      mockBedrockClient.send.mockRejectedValue(awsError);

      await expect(bedrockService.process(validRequest)).rejects.toThrow(Error);
      await expect(bedrockService.process(validRequest)).rejects.toThrow(
        'AI Service Failed: AWS ThrottlingException'
      );

      expect(mockLogger.error).toHaveBeenCalledWith('LLM Service Error', {
        error: awsError,
        taskType: validRequest.taskType,
        modelId: defaultLLMConfig.tasks[validRequest.taskType].modelId,
      });
    });
  });
});
