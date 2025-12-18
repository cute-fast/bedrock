"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiSchemas = exports.aiPaths = void 0;
exports.aiPaths = {
    '/api/v1/story-service/ai/summarize': {
        post: {
            summary: 'Summarize text',
            description: 'Generate a concise summary for the provided input text',
            operationId: 'summarizeText',
            tags: ['AI'],
            security: [
                {
                    bearerAuth: [],
                }
            ],
            requestBody: {
                required: true,
                description: 'Generate a concise summary for the provided input text. The model used is controlled by server configuration via the LLM_SUMMARIZE_MODEL environment variable. If not set, defaults to cohere.command-r-plus-v1:0. Model selection cannot be specified in the request body.',
                content: {
                    'application/json': {
                        schema: { $ref: '#/components/schemas/AiRequest' },
                        examples: {
                            BasicRequest: {
                                value: {
                                    inputText: 'Long article text here...',
                                },
                            },
                        },
                    },
                },
            },
            responses: {
                '200': {
                    description: 'Summary generated successfully',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/AiSummarizeResponse' },
                        },
                    },
                },
                '400': {
                    description: 'Validation error',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
                '401': {
                    description: 'Unauthorized',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
                '500': {
                    description: 'Internal server error',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
            },
        },
    },
    '/api/v1/story-service/ai/story': {
        post: {
            summary: 'Generate story',
            description: 'Produce a story based on the provided input text',
            operationId: 'generateStory',
            tags: ['AI'],
            security: [{ bearerAuth: [] }],
            requestBody: {
                required: true,
                description: 'Produce a story based on the provided input text. The model used is controlled by server configuration via the LLM_STORY_MODEL environment variable. If not set, defaults to mistral.mistral-large-2402-v1:0. Model selection cannot be specified in the request body.',
                content: {
                    'application/json': {
                        schema: { $ref: '#/components/schemas/AiRequest' },
                        examples: {
                            BasicRequest: {
                                value: {
                                    inputText: 'Create a story about a brave knight...',
                                },
                            },
                        },
                    },
                },
            },
            responses: {
                '200': {
                    description: 'Story generated successfully',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/AiStoryResponse' },
                        },
                    },
                },
                '400': {
                    description: 'Validation error',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
                '401': {
                    description: 'Unauthorized',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
                '500': {
                    description: 'Internal server error',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
            },
        },
    },
    '/api/v1/story-service/ai/tags': {
        post: {
            summary: 'Extract tags',
            description: 'Generate tags from the provided input text',
            operationId: 'extractTags',
            tags: ['AI'],
            security: [{ bearerAuth: [] }],
            requestBody: {
                required: true,
                description: 'Generate tags from the provided input text. The model used is controlled by server configuration via the LLM_TAGS_MODEL environment variable. If not set, defaults to cohere.command-r-v1:0. Model selection cannot be specified in the request body.',
                content: {
                    'application/json': {
                        schema: { $ref: '#/components/schemas/AiRequest' },
                        examples: {
                            BasicRequest: {
                                value: {
                                    inputText: 'This article discusses artificial intelligence and machine learning.',
                                },
                            },
                        },
                    },
                },
            },
            responses: {
                '200': {
                    description: 'Tags extracted successfully',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/AiTagsResponse' },
                        },
                    },
                },
                '400': {
                    description: 'Validation error',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
                '401': {
                    description: 'Unauthorized',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
                '500': {
                    description: 'Internal server error',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
            },
        },
    },
};
exports.aiSchemas = {
    AiRequest: {
        type: 'object',
        required: ['inputText'],
        properties: {
            inputText: {
                type: 'string',
                description: `The input text to process. Minimum length: LLM_MIN_INPUT_TEXT_LENGTH. Maximum length: LLM_MAX_INPUT_TEXT_LENGTH`,
                example: 'Summarize this long article...',
            },
        },
    },
    AiMetadata: {
        type: 'object',
        properties: {
            modelId: { type: 'string', example: 'cohere.command-r-plus-v1:0' },
            latencyMs: { type: 'number', example: 1200 },
            usage: {
                type: 'object',
                properties: {
                    inputTokens: { type: 'integer', example: 50 },
                    outputTokens: { type: 'integer', example: 25 },
                    totalTokens: { type: 'integer', example: 75 },
                },
            },
        },
    },
    AiSummarizeData: {
        type: 'object',
        properties: {
            summary: {
                type: 'string',
                example: 'This is a concise summary of the provided content.',
            },
        },
    },
    AiStoryData: {
        type: 'object',
        properties: {
            title: { type: 'string', example: 'The Brave Knight' },
            story: {
                type: 'string',
                example: 'Once upon a time, a brave knight set out on a quest...',
            },
        },
    },
    AiTagsData: {
        type: 'object',
        properties: {
            tags: {
                type: 'array',
                items: { type: 'string' },
                example: ['technology', 'AI', 'machine learning'],
            },
        },
    },
    AiSummarizeResponse: {
        type: 'object',
        properties: {
            success: { type: 'boolean', example: true },
            data: { $ref: '#/components/schemas/AiSummarizeData' },
            metadata: { $ref: '#/components/schemas/AiMetadata' },
        },
    },
    AiStoryResponse: {
        type: 'object',
        properties: {
            success: { type: 'boolean', example: true },
            data: { $ref: '#/components/schemas/AiStoryData' },
            metadata: { $ref: '#/components/schemas/AiMetadata' },
        },
    },
    AiTagsResponse: {
        type: 'object',
        properties: {
            success: { type: 'boolean', example: true },
            data: { $ref: '#/components/schemas/AiTagsData' },
            metadata: { $ref: '#/components/schemas/AiMetadata' },
        },
    },
};
