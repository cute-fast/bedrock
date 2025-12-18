export declare const aiPaths: {
    '/api/v1/story-service/ai/summarize': {
        post: {
            summary: string;
            description: string;
            operationId: string;
            tags: string[];
            security: {
                bearerAuth: never[];
            }[];
            requestBody: {
                required: boolean;
                description: string;
                content: {
                    'application/json': {
                        schema: {
                            $ref: string;
                        };
                        examples: {
                            BasicRequest: {
                                value: {
                                    inputText: string;
                                };
                            };
                        };
                    };
                };
            };
            responses: {
                '200': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                '400': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                '401': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                '500': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
            };
        };
    };
    '/api/v1/story-service/ai/story': {
        post: {
            summary: string;
            description: string;
            operationId: string;
            tags: string[];
            security: {
                bearerAuth: never[];
            }[];
            requestBody: {
                required: boolean;
                description: string;
                content: {
                    'application/json': {
                        schema: {
                            $ref: string;
                        };
                        examples: {
                            BasicRequest: {
                                value: {
                                    inputText: string;
                                };
                            };
                        };
                    };
                };
            };
            responses: {
                '200': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                '400': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                '401': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                '500': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
            };
        };
    };
    '/api/v1/story-service/ai/tags': {
        post: {
            summary: string;
            description: string;
            operationId: string;
            tags: string[];
            security: {
                bearerAuth: never[];
            }[];
            requestBody: {
                required: boolean;
                description: string;
                content: {
                    'application/json': {
                        schema: {
                            $ref: string;
                        };
                        examples: {
                            BasicRequest: {
                                value: {
                                    inputText: string;
                                };
                            };
                        };
                    };
                };
            };
            responses: {
                '200': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                '400': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                '401': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                '500': {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
            };
        };
    };
};
export declare const aiSchemas: {
    AiRequest: {
        type: string;
        required: string[];
        properties: {
            inputText: {
                type: string;
                description: string;
                example: string;
            };
        };
    };
    AiMetadata: {
        type: string;
        properties: {
            modelId: {
                type: string;
                example: string;
            };
            latencyMs: {
                type: string;
                example: number;
            };
            usage: {
                type: string;
                properties: {
                    inputTokens: {
                        type: string;
                        example: number;
                    };
                    outputTokens: {
                        type: string;
                        example: number;
                    };
                    totalTokens: {
                        type: string;
                        example: number;
                    };
                };
            };
        };
    };
    AiSummarizeData: {
        type: string;
        properties: {
            summary: {
                type: string;
                example: string;
            };
        };
    };
    AiStoryData: {
        type: string;
        properties: {
            title: {
                type: string;
                example: string;
            };
            story: {
                type: string;
                example: string;
            };
        };
    };
    AiTagsData: {
        type: string;
        properties: {
            tags: {
                type: string;
                items: {
                    type: string;
                };
                example: string[];
            };
        };
    };
    AiSummarizeResponse: {
        type: string;
        properties: {
            success: {
                type: string;
                example: boolean;
            };
            data: {
                $ref: string;
            };
            metadata: {
                $ref: string;
            };
        };
    };
    AiStoryResponse: {
        type: string;
        properties: {
            success: {
                type: string;
                example: boolean;
            };
            data: {
                $ref: string;
            };
            metadata: {
                $ref: string;
            };
        };
    };
    AiTagsResponse: {
        type: string;
        properties: {
            success: {
                type: string;
                example: boolean;
            };
            data: {
                $ref: string;
            };
            metadata: {
                $ref: string;
            };
        };
    };
};
//# sourceMappingURL=aiSwagger.d.ts.map