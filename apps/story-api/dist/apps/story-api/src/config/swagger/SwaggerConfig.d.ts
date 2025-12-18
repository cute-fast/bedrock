declare const v1Spec: {
    openapi: string;
    info: {
        title: string;
        description: string;
        version: string;
    };
    servers: {
        url: string;
        description: string;
    }[];
    tags: {
        name: string;
    }[];
    paths: {
        '/api/v1/story-service/files/upload': {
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
                    content: {
                        'multipart/form-data': {
                            schema: {
                                type: string;
                                properties: {
                                    file: {
                                        type: string;
                                        format: string;
                                        description: string;
                                    };
                                };
                                required: string[];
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
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            type: string;
                                            properties: {
                                                fileId: {
                                                    type: string;
                                                    example: string;
                                                    description: string;
                                                };
                                                name: {
                                                    type: string;
                                                    example: string;
                                                    description: string;
                                                };
                                                contentType: {
                                                    type: string;
                                                    example: string;
                                                    description: string;
                                                };
                                                size: {
                                                    type: string;
                                                    example: number;
                                                    description: string;
                                                };
                                            };
                                            required: string[];
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
        '/api/v1/story-service/files/{fileId}/download': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                    description: string;
                    example: string;
                }[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/octet-stream': {
                                schema: {
                                    type: string;
                                    format: string;
                                };
                            };
                        };
                    };
                };
            };
        };
        '/api/v1/story-service/files/{fileId}': {
            delete: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                    description: string;
                    example: string;
                }[];
                responses: {
                    '204': {
                        description: string;
                    };
                    '404': {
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
        '/api/v1/story-service/link-preview': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        oneOf: ({
                            type: string;
                            format: string;
                            items?: undefined;
                            minItems?: undefined;
                        } | {
                            type: string;
                            items: {
                                type: string;
                                format: string;
                            };
                            minItems: number;
                            format?: undefined;
                        })[];
                    };
                    description: string;
                    examples: {
                        single: {
                            value: string;
                            summary: string;
                        };
                        multiple: {
                            value: string[];
                            summary: string;
                        };
                    };
                }[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            type: string;
                                            items: {
                                                $ref: string;
                                            };
                                        };
                                    };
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
                };
            };
        };
        '/api/v1/story-service/teams': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: ({
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        default: number;
                        minimum: number;
                        maximum?: undefined;
                    };
                    description: string;
                } | {
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        default: number;
                        minimum: number;
                        maximum: number;
                    };
                    description: string;
                })[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            type: string;
                                            properties: {
                                                items: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                                pagination: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                };
            };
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
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                responses: {
                    '201': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '400': {
                        description: string;
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                };
            };
        };
        '/api/v1/story-service/teams/{id}': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    description: string;
                    example: string;
                }[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                    '404': {
                        description: string;
                    };
                };
            };
            put: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    description: string;
                    example: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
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
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '400': {
                        description: string;
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                    '404': {
                        description: string;
                    };
                };
            };
            delete: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    description: string;
                    example: string;
                }[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                    '404': {
                        description: string;
                    };
                };
            };
        };
        '/api/v1/story-service/teams/{id}/members': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    description: string;
                    example: string;
                }[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            type: string;
                                            items: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                    '404': {
                        description: string;
                    };
                };
            };
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    description: string;
                    example: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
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
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '400': {
                        description: string;
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                    '404': {
                        description: string;
                    };
                };
            };
            delete: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    description: string;
                    example: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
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
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '400': {
                        description: string;
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                    '404': {
                        description: string;
                    };
                };
            };
        };
        '/api/v1/story-service/users': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: ({
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        default: number;
                        minimum: number;
                        maximum?: undefined;
                        pattern?: undefined;
                    };
                    description: string;
                } | {
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        default: number;
                        minimum: number;
                        maximum: number;
                        pattern?: undefined;
                    };
                    description: string;
                } | {
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        pattern: string;
                        default?: undefined;
                        minimum?: undefined;
                        maximum?: undefined;
                    };
                    description: string;
                })[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            type: string;
                                            properties: {
                                                items: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                                pagination: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                };
            };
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
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                responses: {
                    '201': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '400': {
                        description: string;
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                    '409': {
                        description: string;
                    };
                };
            };
        };
        '/api/v1/story-service/users/{amppId}': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                    description: string;
                    example: string;
                }[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                    '404': {
                        description: string;
                    };
                };
            };
            put: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                    description: string;
                    example: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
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
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '400': {
                        description: string;
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                    '404': {
                        description: string;
                    };
                };
            };
            delete: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                    description: string;
                    example: string;
                }[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '401': {
                        description: string;
                    };
                    '403': {
                        description: string;
                    };
                    '404': {
                        description: string;
                    };
                };
            };
        };
        '/api/v1/story-service/auth/me/permissions': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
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
        '/api/v1/story-service/pitches': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: ({
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        enum?: undefined;
                    };
                    example: string;
                } | {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        enum: string[];
                    };
                    example: string;
                })[];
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
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                    required: boolean;
                };
                responses: {
                    '201': {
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
        '/api/v1/story-service/pitches/{id}': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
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
                    '404': {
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
            put: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                    required: boolean;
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
                    '404': {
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
            patch: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    operations: {
                                        type: string;
                                        items: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    required: boolean;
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/stories': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: ({
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        enum?: undefined;
                    };
                    example: string;
                } | {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        enum: string[];
                    };
                    example: string;
                })[];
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
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                    required: boolean;
                };
                responses: {
                    '201': {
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/stories/{id}': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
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
                    '404': {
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
            patch: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    operations: {
                                        type: string;
                                        items: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    required: boolean;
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/folders': {
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                    required: boolean;
                };
                responses: {
                    '201': {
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: ({
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        enum?: undefined;
                        default?: undefined;
                    };
                } | {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        enum: string[];
                        default?: undefined;
                    };
                } | {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        default: boolean;
                        enum?: undefined;
                    };
                })[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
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
        '/api/v1/story-service/folders/{id}': {
            patch: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    operations: {
                                        type: string;
                                        items: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    required: boolean;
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/folders/{id}/archive': {
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
                responses: {
                    '204': {
                        description: string;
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
                    '403': {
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
        '/api/v1/story-service/folders/{id}/restore': {
            post: {
                summary: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
                requestBody: {
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    newParentId: {
                                        type: string;
                                    };
                                };
                            };
                        };
                    };
                };
                responses: {
                    '204': {
                        description: string;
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/pages': {
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                    required: boolean;
                };
                responses: {
                    '201': {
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/pages/shared-with-me': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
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
        '/api/v1/story-service/pages/{id}': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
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
            patch: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    operations: {
                                        type: string;
                                        items: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                    required: boolean;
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/pages/{id}/archive': {
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
                responses: {
                    '204': {
                        description: string;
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
                    '403': {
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
        '/api/v1/story-service/pages/{id}/restore': {
            post: {
                summary: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
                requestBody: {
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    newFolderId: {
                                        type: string;
                                    };
                                };
                            };
                        };
                    };
                };
                responses: {
                    '204': {
                        description: string;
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/pages/{id}/clone': {
            post: {
                summary: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                }[];
                requestBody: {
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    newFolderId: {
                                        type: string;
                                    };
                                };
                            };
                        };
                    };
                };
                responses: {
                    '201': {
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/set-upload-folder': {
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                    required: boolean;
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
                };
            };
        };
        '/api/v1/story-service/distribution-bundles': {
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                    required: boolean;
                };
                responses: {
                    '201': {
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    example: string;
                }[];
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
                    '404': {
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
        '/api/v1/story-service/distribution-bundles/{id}': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    example: string;
                }[];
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
                    '404': {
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
            patch: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    example: string;
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                    required: boolean;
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
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/distribution-bundles/{id}/validate': {
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    example: string;
                }[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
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
                    '404': {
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
        '/api/v1/story-service/distribution-bundles/{id}/publish': {
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    example: string;
                }[];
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
                    '404': {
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
        '/api/v1/story-service/distribution-bundles/{id}/video-status': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    example: string;
                }[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    oneOf: {
                                        $ref: string;
                                    }[];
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
                    '404': {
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
        '/api/v1/story-service/broadcast-bundles': {
            post: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                    required: boolean;
                };
                responses: {
                    '201': {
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
                    '403': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    example: string;
                }[];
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
                    '404': {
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
        '/api/v1/story-service/broadcast-bundles/{id}': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    example: string;
                }[];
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
                    '404': {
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
            patch: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    description: string;
                    required: boolean;
                    schema: {
                        type: string;
                        pattern: string;
                    };
                    example: string;
                }[];
                requestBody: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                    required: boolean;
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
                    '404': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    '422': {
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
        '/api/v1/story-service/comments': {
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
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                responses: {
                    '201': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
        '/api/v1/story-service/comments/search': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: ({
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        enum?: undefined;
                        default?: undefined;
                    };
                    example: string;
                    description?: undefined;
                } | {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        enum: string[];
                        default?: undefined;
                    };
                    example?: undefined;
                    description?: undefined;
                } | {
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        default: number;
                        enum?: undefined;
                    };
                    required?: undefined;
                    example?: undefined;
                    description?: undefined;
                } | {
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        enum: string[];
                        default: string;
                    };
                    description: string;
                    required?: undefined;
                    example?: undefined;
                })[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            type: string;
                                            properties: {
                                                items: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                                pagination: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
        '/api/v1/story-service/comments/entity/{entityType}/{entityId}': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: ({
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        enum: string[];
                        default?: undefined;
                    };
                    example?: undefined;
                    description?: undefined;
                } | {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        enum?: undefined;
                        default?: undefined;
                    };
                    example: string;
                    description?: undefined;
                } | {
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        default: number;
                        enum?: undefined;
                    };
                    required?: undefined;
                    example?: undefined;
                    description?: undefined;
                } | {
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        enum: string[];
                        default: string;
                    };
                    description: string;
                    required?: undefined;
                    example?: undefined;
                })[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            type: string;
                                            properties: {
                                                items: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                                pagination: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
        '/api/v1/story-service/comments/{commentId}': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                    example: string;
                }[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
            patch: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                    };
                    example: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        'application/json': {
                            schema: {
                                $ref: string;
                            };
                            examples: {
                                'Update content': {
                                    value: {
                                        operations: {
                                            op: string;
                                            path: string;
                                            value: string;
                                        }[];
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
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
            delete: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: ({
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        default?: undefined;
                    };
                    example: string;
                    description?: undefined;
                } | {
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        default: boolean;
                    };
                    description: string;
                    example: boolean;
                })[];
                responses: {
                    '204': {
                        description: string;
                    };
                };
            };
        };
        '/api/v1/story-service/comments/{commentId}/replies': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
                security: {
                    bearerAuth: never[];
                }[];
                parameters: ({
                    name: string;
                    in: string;
                    required: boolean;
                    schema: {
                        type: string;
                        default?: undefined;
                        enum?: undefined;
                    };
                    example: string;
                    description?: undefined;
                } | {
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        default: number;
                        enum?: undefined;
                    };
                    required?: undefined;
                    example?: undefined;
                    description?: undefined;
                } | {
                    name: string;
                    in: string;
                    schema: {
                        type: string;
                        enum: string[];
                        default: string;
                    };
                    description: string;
                    required?: undefined;
                    example?: undefined;
                })[];
                responses: {
                    '200': {
                        description: string;
                        content: {
                            'application/json': {
                                schema: {
                                    type: string;
                                    properties: {
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                        data: {
                                            type: string;
                                            properties: {
                                                items: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                                pagination: {
                                                    $ref: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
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
        '/api/v1/story-service/healthcheck': {
            get: {
                summary: string;
                description: string;
                operationId: string;
                tags: string[];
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
                };
            };
        };
    };
    components: {
        schemas: {
            YouTubeVideoStatusResponse: {
                type: string;
                required: string[];
                properties: {
                    uploadStatus: {
                        type: string;
                        enum: string[];
                        example: string;
                        description: string;
                    };
                    processingStatus: {
                        type: string;
                        enum: string[];
                        example: string;
                        description: string;
                    };
                    processingFailureReason: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    processingProgress: {
                        type: string;
                        properties: {
                            partsTotal: {
                                type: string;
                                example: string;
                                description: string;
                            };
                            partsProcessed: {
                                type: string;
                                example: string;
                                description: string;
                            };
                            timeLeftMs: {
                                type: string;
                                example: string;
                                description: string;
                            };
                        };
                        description: string;
                    };
                };
            };
            FacebookVideoStatusResponse: {
                type: string;
                required: string[];
                properties: {
                    status: {
                        type: string;
                        enum: string[];
                        example: string;
                        description: string;
                    };
                    videoId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    error: {
                        type: string;
                        properties: {
                            message: {
                                type: string;
                                example: string;
                                description: string;
                            };
                            code: {
                                type: string;
                                example: number;
                                description: string;
                            };
                        };
                        description: string;
                    };
                };
            };
            LinkPreview: {
                type: string;
                description: string;
                properties: {
                    title: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    description: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    image: {
                        type: string;
                        format: string;
                        example: string;
                        description: string;
                    };
                    creator: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    publishedDate: {
                        type: string;
                        format: string;
                        example: string;
                        description: string;
                    };
                };
            };
            LinkPreviewWithUrl: {
                type: string;
                required: string[];
                description: string;
                properties: {
                    url: {
                        type: string;
                        format: string;
                        example: string;
                        description: string;
                    };
                    preview: {
                        $ref: string;
                        description: string;
                    };
                };
            };
            AuditTrail: {
                type: string;
                properties: {
                    _id: {
                        type: string;
                        description: string;
                    };
                    documentId: {
                        type: string;
                        description: string;
                    };
                    collectionName: {
                        type: string;
                        description: string;
                    };
                    operation: {
                        type: string;
                        enum: string[];
                        description: string;
                    };
                    changes: {
                        type: string;
                        description: string;
                    };
                    snapshot: {
                        type: string;
                        description: string;
                    };
                    userId: {
                        type: string;
                        description: string;
                    };
                    timestamp: {
                        type: string;
                        format: string;
                        description: string;
                    };
                    version: {
                        type: string;
                        description: string;
                    };
                };
            };
            CreatePitchDto: {
                type: string;
                required: string[];
                properties: {
                    slug: {
                        type: string;
                        example: string;
                    };
                    description: {
                        type: string;
                        example: string;
                    };
                    approver: {
                        type: string;
                        example: string;
                    };
                    status: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    program: {
                        type: string;
                        example: string;
                    };
                    channels: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    tags: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    deadline: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    links: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    attachments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    comments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    related: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            PutPitchDto: {
                type: string;
                required: string[];
                properties: {
                    slug: {
                        type: string;
                        example: string;
                    };
                    description: {
                        type: string;
                        example: string;
                    };
                    approver: {
                        type: string;
                        example: string;
                    };
                    status: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    program: {
                        type: string;
                        example: string;
                    };
                    channels: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    tags: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    deadline: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    links: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    attachments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    comments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    related: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            PatchPitchOperation: {
                type: string;
                required: string[];
                properties: {
                    op: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    path: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    value: {
                        description: string;
                    };
                };
            };
            CreateFolderDto: {
                type: string;
                required: string[];
                properties: {
                    name: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    parentId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        example: string;
                        description: string;
                    };
                };
            };
            PatchFolderOperation: {
                type: string;
                required: string[];
                properties: {
                    op: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    path: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    value: {
                        type: string;
                    };
                };
            };
            PatchStoryOperation: {
                type: string;
                required: string[];
                properties: {
                    op: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    path: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    value: {
                        description: string;
                    };
                };
            };
            CreatePageDto: {
                type: string;
                required: string[];
                properties: {
                    name: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    content: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    folderId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    tags: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    links: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    attachments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    initializeNotebook: {
                        type: string;
                        description: string;
                        example: boolean;
                    };
                };
            };
            PatchPageOperation: {
                type: string;
                required: string[];
                properties: {
                    op: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    path: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    value: {
                        oneOf: ({
                            type: string;
                            items?: undefined;
                        } | {
                            type: string;
                            items: {
                                oneOf: ({
                                    $ref: string;
                                    type?: undefined;
                                } | {
                                    type: string;
                                    $ref?: undefined;
                                })[];
                            };
                        })[];
                    };
                };
            };
            LinkObject: {
                type: string;
                required: string[];
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    url: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    deeplinkId: {
                        type: string;
                        example: string;
                    };
                };
            };
            AttachmentObject: {
                type: string;
                required: string[];
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    assetId: {
                        type: string;
                        example: string;
                    };
                    clipId: {
                        type: string;
                        example: string;
                    };
                };
            };
            CreateBroadcastBundleDto: {
                type: string;
                required: string[];
                properties: {
                    title: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    storyId: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    programId: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    owner: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    approver: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    deadline: {
                        type: string;
                        format: string;
                        example: string;
                        description: string;
                    };
                    scheduledAt: {
                        type: string;
                        format: string;
                        example: string;
                        description: string;
                    };
                    status: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                        description: string;
                    };
                    assignees: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                    mediaAssets: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                    scripts: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                };
            };
            BroadcastBundle: {
                type: string;
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    title: {
                        type: string;
                        example: string;
                    };
                    storyId: {
                        type: string;
                        example: string;
                    };
                    programId: {
                        type: string;
                        example: string;
                    };
                    story: {
                        type: string;
                        properties: {
                            _id: {
                                type: string;
                                example: string;
                            };
                            slug: {
                                type: string;
                                example: string;
                            };
                            description: {
                                type: string;
                                example: string;
                            };
                            status: {
                                type: string;
                                example: string;
                            };
                        };
                    };
                    owner: {
                        type: string;
                        example: string;
                    };
                    approver: {
                        type: string;
                        example: string;
                    };
                    status: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                    };
                    deadline: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    scheduledAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    assignees: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                    mediaAssets: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                    scripts: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                    comments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    createdBy: {
                        type: string;
                        example: string;
                    };
                    modifiedAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    modifiedBy: {
                        type: string;
                        example: string;
                    };
                };
            };
            BroadcastBundleResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        $ref: string;
                    };
                };
            };
            BroadcastBundleWithElementsResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        $ref: string;
                    };
                };
            };
            BroadcastBundleWithElements: {
                type: string;
                allOf: ({
                    $ref: string;
                    type?: undefined;
                    properties?: undefined;
                } | {
                    type: string;
                    properties: {
                        elements: {
                            type: string;
                            items: {
                                $ref: string;
                            };
                            description: string;
                        };
                    };
                    $ref?: undefined;
                })[];
            };
            RundownItem: {
                type: string;
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    order: {
                        type: string;
                        example: number;
                    };
                    title: {
                        type: string;
                        example: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    bundleId: {
                        type: string;
                        example: string;
                    };
                    status: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    duration: {
                        type: string;
                        example: number;
                    };
                    airTime: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    anchor: {
                        type: string;
                        example: string;
                    };
                    source: {
                        type: string;
                        example: string;
                    };
                    notes: {
                        type: string;
                        example: string;
                    };
                    script: {
                        type: string;
                        example: string;
                    };
                    elements: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                    isFloated: {
                        type: string;
                        example: boolean;
                    };
                    mosStatus: {
                        type: string;
                        example: string;
                    };
                    storyMOSId: {
                        type: string;
                        example: string;
                    };
                    itemMOSId: {
                        type: string;
                        example: string;
                    };
                    mosGatewayId: {
                        type: string;
                        example: string;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    createdBy: {
                        type: string;
                        example: string;
                    };
                    modifiedAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    modifiedBy: {
                        type: string;
                        example: string;
                    };
                };
            };
            RundownItemElement: {
                type: string;
                properties: {
                    userId: {
                        type: string;
                        example: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    content: {
                        type: string;
                        example: string;
                    };
                    attachment: {
                        $ref: string;
                    };
                };
            };
            Attachment: {
                type: string;
                properties: {
                    type: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    assetId: {
                        type: string;
                        example: string;
                    };
                    clipId: {
                        type: string;
                        example: string;
                    };
                };
            };
            BroadcastBundlesResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            BroadcastAssigneeObject: {
                type: string;
                required: string[];
                properties: {
                    userId: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    assigneeType: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                        description: string;
                    };
                };
            };
            BroadcastMediaAssetObject: {
                type: string;
                required: string[];
                properties: {
                    _id: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    assetId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    clipId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                        description: string;
                    };
                };
            };
            BroadcastScriptObject: {
                type: string;
                required: string[];
                properties: {
                    _id: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    content: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                        description: string;
                    };
                    createdBy: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                        example: string;
                        description: string;
                    };
                };
            };
            BroadcastCommentObject: {
                type: string;
                required: string[];
                properties: {
                    _id: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    content: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    createdBy: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                        example: string;
                        description: string;
                    };
                };
            };
            PatchBroadcastBundleOperation: {
                type: string;
                required: string[];
                properties: {
                    op: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                        description: string;
                    };
                    path: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                        description: string;
                    };
                    value: {
                        description: string;
                        oneOf: ({
                            type: string;
                            $ref?: undefined;
                        } | {
                            $ref: string;
                            type?: undefined;
                        })[];
                    };
                };
            };
            PatchBroadcastBundleDto: {
                type: string;
                required: string[];
                properties: {
                    operations: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        minItems: number;
                        description: string;
                    };
                };
            };
            CommentAttachment: {
                type: string;
                required: string[];
                description: string;
                properties: {
                    _id: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    name: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    fileId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    assetId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    clipId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    contentType: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    size: {
                        type: string;
                        example: number;
                        description: string;
                    };
                };
            };
            Comment: {
                type: string;
                required: string[];
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    entityType: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    entityId: {
                        type: string;
                        example: string;
                    };
                    parentCommentId: {
                        type: string;
                        example: string;
                        nullable: boolean;
                    };
                    content: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    mentions: {
                        type: string;
                        items: {
                            type: string;
                        };
                        description: string;
                        example: string[];
                    };
                    attachments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                        example: never[];
                    };
                    createdBy: {
                        type: string;
                        example: string;
                    };
                    modifiedBy: {
                        type: string;
                        example: string;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                    };
                    modifiedAt: {
                        type: string;
                        format: string;
                    };
                    replies: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                    replyCount: {
                        type: string;
                        example: number;
                        description: string;
                    };
                    hasMoreReplies: {
                        type: string;
                        example: boolean;
                        description: string;
                    };
                };
            };
            CreateCommentDto: {
                type: string;
                required: string[];
                properties: {
                    entityType: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    entityId: {
                        type: string;
                        pattern: string;
                        example: string;
                    };
                    parentCommentId: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    content: {
                        type: string;
                        minLength: number;
                        example: string;
                        description: string;
                    };
                    attachments: {
                        type: string;
                        description: string;
                        items: {
                            type: string;
                            required: string[];
                            properties: {
                                name: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                fileId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                assetId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                clipId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                contentType: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                size: {
                                    type: string;
                                    example: number;
                                    description: string;
                                };
                            };
                        };
                        example: ({
                            name: string;
                            fileId: string;
                            contentType: string;
                            size: number;
                            assetId?: undefined;
                            clipId?: undefined;
                        } | {
                            name: string;
                            fileId: string;
                            assetId: string;
                            clipId: string;
                            contentType: string;
                            size?: undefined;
                        })[];
                    };
                };
            };
            PatchCommentOperation: {
                oneOf: ({
                    type: string;
                    required: string[];
                    description: string;
                    properties: {
                        op: {
                            $ref: string;
                        };
                        path: {
                            $ref: string;
                        };
                        value: {
                            type: string;
                            minLength: number;
                            description: string;
                            example: string;
                            required?: undefined;
                            properties?: undefined;
                        };
                    };
                } | {
                    type: string;
                    required: string[];
                    description: string;
                    properties: {
                        op: {
                            $ref: string;
                        };
                        path: {
                            $ref: string;
                        };
                        value: {
                            type: string;
                            required: string[];
                            description: string;
                            properties: {
                                name: {
                                    type: string;
                                    example: string;
                                };
                                fileId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                assetId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                clipId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                contentType: {
                                    type: string;
                                    example: string;
                                };
                                size: {
                                    type: string;
                                    example: number;
                                };
                            };
                            minLength?: undefined;
                            example?: undefined;
                        };
                    };
                } | {
                    type: string;
                    required: string[];
                    description: string;
                    properties: {
                        op: {
                            $ref: string;
                        };
                        path: {
                            $ref: string;
                        };
                        value?: undefined;
                    };
                })[];
            };
            PatchCommentOperationOp: {
                type: string;
                enum: string[];
                'x-enum-varnames': string[];
            };
            PatchCommentOperationPathContent: {
                type: string;
                enum: string[];
                'x-enum-varnames': string[];
            };
            PatchCommentOperationPathAttachments: {
                type: string;
                enum: string[];
                'x-enum-varnames': string[];
                description: string;
            };
            PatchCommentOperationPathAttachmentIndex: {
                type: string;
                pattern: string;
                example: string;
                description: string;
            };
            PatchCommentDto: {
                type: string;
                required: string[];
                properties: {
                    operations: {
                        type: string;
                        minItems: number;
                        description: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            SharedWithObject: {
                type: string;
                required: string[];
                properties: {
                    userId: {
                        type: string;
                        example: string;
                    };
                    sharedAt: {
                        type: string;
                        format: string;
                    };
                };
            };
            RelatedObject: {
                type: string;
                required: string[];
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    relatedId: {
                        type: string;
                        example: string;
                    };
                };
            };
            DecisionObject: {
                type: string;
                required: string[];
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    explanation: {
                        type: string;
                        example: string;
                    };
                    decisionBy: {
                        type: string;
                        example: string;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                    };
                };
            };
            CommentObject: {
                type: string;
                required: string[];
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    content: {
                        type: string;
                        example: string;
                    };
                    createdBy: {
                        type: string;
                        example: string;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                    };
                };
            };
            Pitch: {
                type: string;
                allOf: ({
                    $ref: string;
                    type?: undefined;
                    properties?: undefined;
                } | {
                    type: string;
                    properties: {
                        _id: {
                            type: string;
                            example: string;
                        };
                        createdBy: {
                            type: string;
                            example: string;
                        };
                        modifiedBy: {
                            type: string;
                            example: string;
                        };
                        createdAt: {
                            type: string;
                            format: string;
                        };
                        modifiedAt: {
                            type: string;
                            format: string;
                        };
                        submittedBy: {
                            type: string;
                            example: string;
                        };
                        submitted: {
                            type: string;
                            format: string;
                        };
                        approvedBy: {
                            type: string;
                            example: string;
                        };
                        approved: {
                            type: string;
                            format: string;
                        };
                        decisions: {
                            type: string;
                            items: {
                                $ref: string;
                            };
                        };
                        comments: {
                            type: string;
                            items: {
                                $ref: string;
                            };
                        };
                        storyId: {
                            type: string;
                            nullable: boolean;
                            example: string;
                        };
                    };
                    $ref?: undefined;
                })[];
            };
            Folder: {
                type: string;
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    owner: {
                        type: string;
                        example: string;
                    };
                    name: {
                        type: string;
                        example: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    parentId: {
                        type: string;
                        example: string;
                        nullable: boolean;
                    };
                    archived: {
                        type: string;
                        example: boolean;
                    };
                    archivedAt: {
                        type: string;
                        format: string;
                        nullable: boolean;
                    };
                    originalParentId: {
                        type: string;
                        example: string;
                        nullable: boolean;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                    };
                    modifiedAt: {
                        type: string;
                        format: string;
                    };
                };
            };
            Page: {
                type: string;
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    owner: {
                        type: string;
                        example: string;
                    };
                    name: {
                        type: string;
                        example: string;
                    };
                    content: {
                        type: string;
                        example: string;
                    };
                    folderId: {
                        type: string;
                        example: string;
                        nullable: boolean;
                    };
                    tags: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    links: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    attachments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    sharedWith: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    archived: {
                        type: string;
                        example: boolean;
                    };
                    archivedAt: {
                        type: string;
                        format: string;
                        nullable: boolean;
                    };
                    originalFolderId: {
                        type: string;
                        example: string;
                        nullable: boolean;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                    };
                    modifiedAt: {
                        type: string;
                        format: string;
                    };
                };
            };
            PitchesResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        properties: {
                            items: {
                                type: string;
                                items: {
                                    $ref: string;
                                };
                            };
                            pagination: {
                                $ref: string;
                            };
                        };
                    };
                };
            };
            PitchResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        $ref: string;
                    };
                };
            };
            CreateStoryDto: {
                type: string;
                required: string[];
                properties: {
                    slug: {
                        type: string;
                        example: string;
                    };
                    description: {
                        type: string;
                        example: string;
                    };
                    tags: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    approver: {
                        type: string;
                        example: string;
                    };
                    links: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    attachments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    related: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            StoryResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        $ref: string;
                    };
                };
            };
            StoriesResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        properties: {
                            items: {
                                type: string;
                                items: {
                                    $ref: string;
                                };
                            };
                            pagination: {
                                $ref: string;
                            };
                        };
                    };
                };
            };
            StoryObject: {
                type: string;
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    slug: {
                        type: string;
                        example: string;
                    };
                    description: {
                        type: string;
                        example: string;
                    };
                    tags: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    status: {
                        type: string;
                        enum: string[];
                        example: string;
                    };
                    approver: {
                        type: string;
                        example: string;
                    };
                    links: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    attachments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    comments: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    pitchId: {
                        type: string;
                        example: string;
                    };
                    related: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                    createdAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    createdBy: {
                        type: string;
                        example: string;
                    };
                    modifiedAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    modifiedBy: {
                        type: string;
                        example: string;
                    };
                    completionDate: {
                        type: string;
                        format: string;
                        example: string;
                    };
                };
            };
            FolderResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        $ref: string;
                    };
                };
            };
            FoldersResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        type: string;
                        items: {
                            oneOf: {
                                $ref: string;
                            }[];
                        };
                    };
                };
            };
            PageObject: {
                type: string;
                properties: {
                    id: {
                        type: string;
                        description: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        description: string;
                    };
                    name: {
                        type: string;
                        description: string;
                    };
                    folderId: {
                        type: string;
                        description: string;
                        nullable: boolean;
                    };
                };
                required: string[];
            };
            FolderObject: {
                type: string;
                properties: {
                    id: {
                        type: string;
                        description: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        description: string;
                    };
                    name: {
                        type: string;
                        description: string;
                    };
                    parentId: {
                        type: string;
                        description: string;
                        nullable: boolean;
                    };
                };
                required: string[];
            };
            ParentFolderObject: {
                allOf: ({
                    $ref: string;
                    type?: undefined;
                    properties?: undefined;
                    required?: undefined;
                } | {
                    type: string;
                    properties: {
                        children: {
                            type: string;
                            description: string;
                            items: {
                                oneOf: {
                                    $ref: string;
                                }[];
                            };
                        };
                    };
                    required: string[];
                    $ref?: undefined;
                })[];
            };
            PageResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        $ref: string;
                    };
                };
            };
            PagesResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            SetUploadFolderDto: {
                type: string;
                required: string[];
                properties: {
                    fileType: {
                        type: string;
                        description: string;
                        example: string;
                    };
                    fileContextResourceType: {
                        type: string;
                        description: string;
                        example: string;
                        nullable: boolean;
                    };
                    fileContextResourceId: {
                        type: string;
                        description: string;
                        pattern: string;
                        example: string;
                        nullable: boolean;
                    };
                };
            };
            SetUploadFolderResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        type: string;
                        properties: {
                            folderId: {
                                type: string;
                                description: string;
                                example: string;
                            };
                        };
                    };
                };
            };
            ErrorResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    message: {
                        type: string;
                        example: string;
                    };
                    data: {
                        type: string;
                    };
                };
            };
            Pagination: {
                type: string;
                properties: {
                    page: {
                        type: string;
                        example: number;
                        description: string;
                    };
                    limit: {
                        type: string;
                        example: number;
                        description: string;
                    };
                    totalItems: {
                        type: string;
                        example: number;
                        description: string;
                    };
                    totalPages: {
                        type: string;
                        example: number;
                        description: string;
                    };
                };
            };
            CreateDistributionBundleDto: {
                type: string;
                required: string[];
                properties: {
                    title: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    storyId: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    destinationId: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    owner: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    approver: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    assignees: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                    platformMetadata: {
                        oneOf: {
                            $ref: string;
                        }[];
                        description: string;
                    };
                    deadline: {
                        type: string;
                        format: string;
                        example: string;
                        description: string;
                    };
                    scheduledAt: {
                        type: string;
                        format: string;
                        example: string;
                        description: string;
                    };
                };
            };
            AssigneeObject: {
                type: string;
                required: string[];
                properties: {
                    userId: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                    assigneeType: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                        description: string;
                    };
                };
            };
            MediaAssetObject: {
                type: string;
                required: string[];
                properties: {
                    assetId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    clipId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    type: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                        description: string;
                    };
                };
            };
            FacebookPlatformMetadata: {
                type: string;
                required: string[];
                properties: {
                    platform: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                    };
                    video: {
                        $ref: string;
                    };
                    thumbnail: {
                        $ref: string;
                    };
                    description: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    category: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    hashtags: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                        description: string;
                    };
                };
            };
            YouTubePlatformMetadata: {
                type: string;
                required: string[];
                properties: {
                    platform: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                    };
                    video: {
                        $ref: string;
                    };
                    thumbnail: {
                        $ref: string;
                    };
                    description: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    categoryId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    hashtags: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                        description: string;
                    };
                };
            };
            DistributionBundle: {
                type: string;
                properties: {
                    _id: {
                        type: string;
                        example: string;
                    };
                    title: {
                        type: string;
                        example: string;
                    };
                    storyId: {
                        type: string;
                        example: string;
                    };
                    destinationId: {
                        type: string;
                        example: string;
                    };
                    destination: {
                        type: string;
                        properties: {
                            _id: {
                                type: string;
                                example: string;
                            };
                            title: {
                                type: string;
                                example: string;
                            };
                            type: {
                                type: string;
                                example: string;
                            };
                            entityType: {
                                type: string;
                                example: string;
                            };
                            status: {
                                type: string;
                                example: string;
                            };
                        };
                    };
                    owner: {
                        type: string;
                        example: string;
                    };
                    approver: {
                        type: string;
                        example: string;
                    };
                    assignees: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                    platformMetadata: {
                        oneOf: {
                            $ref: string;
                        }[];
                    };
                    status: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                    };
                    deadline: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    scheduledAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    publishedAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    createdBy: {
                        type: string;
                        example: string;
                    };
                    modifiedAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    modifiedBy: {
                        type: string;
                        example: string;
                    };
                };
            };
            DistributionBundleResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        $ref: string;
                    };
                };
            };
            DistributionBundlesResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            ValidationRequirementResult: {
                type: string;
                required: string[];
                properties: {
                    fails: {
                        type: string;
                        example: boolean;
                        description: string;
                    };
                    key: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    validationDetails: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        description: string;
                    };
                };
            };
            ValidationResult: {
                type: string;
                required: string[];
                properties: {
                    fails: {
                        type: string;
                        example: boolean;
                        description: string;
                    };
                    message: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    item: {
                        type: string;
                        nullable: boolean;
                        example: null;
                        description: string;
                    };
                    value: {
                        oneOf: ({
                            type: string;
                            properties: {
                                min: {
                                    type: string;
                                };
                                max: {
                                    type: string;
                                };
                            };
                            required: string[];
                            items?: undefined;
                        } | {
                            type: string;
                            items: {
                                type: string;
                            };
                            properties?: undefined;
                            required?: undefined;
                        })[];
                        description: string;
                    };
                    validationType: {
                        type: string;
                        enum: string[];
                        example: string;
                        description: string;
                    };
                    label: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    actualValue: {
                        type: string;
                        example: string;
                        description: string;
                    };
                };
            };
            PatchDistributionBundleOperation: {
                type: string;
                required: string[];
                properties: {
                    op: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                        description: string;
                    };
                    path: {
                        type: string;
                        enum: string[];
                        'x-enum-varnames': string[];
                        example: string;
                        description: string;
                    };
                    value: {
                        description: string;
                    };
                };
            };
            PatchDistributionBundleDto: {
                type: string;
                required: string[];
                properties: {
                    operations: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                        minItems: number;
                        description: string;
                    };
                };
            };
            Team: {
                type: string;
                properties: {
                    _id: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    name: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    modifiedAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                };
            };
            CreateTeamDto: {
                type: string;
                required: string[];
                properties: {
                    name: {
                        type: string;
                        minLength: number;
                        maxLength: number;
                        example: string;
                        description: string;
                    };
                };
            };
            UpdateTeamDto: {
                type: string;
                properties: {
                    name: {
                        type: string;
                        minLength: number;
                        maxLength: number;
                        example: string;
                        description: string;
                    };
                };
            };
            TeamMemberDto: {
                type: string;
                required: string[];
                properties: {
                    userId: {
                        type: string;
                        pattern: string;
                        example: string;
                        description: string;
                    };
                };
            };
            User: {
                type: string;
                properties: {
                    _id: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    amppId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    roleIds: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                        description: string;
                    };
                    teamIds: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                        description: string;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    modifiedAt: {
                        type: string;
                        format: string;
                        example: string;
                    };
                };
            };
            CreateUserDto: {
                type: string;
                required: string[];
                properties: {
                    amppId: {
                        type: string;
                        example: string;
                        description: string;
                    };
                    roleIds: {
                        type: string;
                        items: {
                            type: string;
                            pattern: string;
                        };
                        minItems: number;
                        example: string[];
                        description: string;
                    };
                    teamIds: {
                        type: string;
                        items: {
                            type: string;
                            pattern: string;
                        };
                        example: string[];
                        description: string;
                    };
                };
            };
            UpdateUserDto: {
                type: string;
                properties: {
                    roleIds: {
                        type: string;
                        items: {
                            type: string;
                            pattern: string;
                        };
                        example: string[];
                        description: string;
                    };
                    teamIds: {
                        type: string;
                        items: {
                            type: string;
                            pattern: string;
                        };
                        example: string[];
                        description: string;
                    };
                };
            };
            UserPermissionsResponse: {
                type: string;
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    data: {
                        $ref: string;
                    };
                };
            };
            UserPermissionsDto: {
                type: string;
                properties: {
                    globalRoles: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    permissions: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    teams: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            TeamPermissionsDto: {
                type: string;
                properties: {
                    teamId: {
                        type: string;
                        example: string;
                    };
                    teamName: {
                        type: string;
                        example: string;
                    };
                    roles: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                    permissions: {
                        type: string;
                        items: {
                            type: string;
                        };
                        example: string[];
                    };
                };
            };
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
            HealthyResponse: {
                type: string;
                properties: {
                    message: {
                        type: string;
                        example: string;
                    };
                };
            };
        };
        securitySchemes: {
            bearerAuth: {
                type: string;
                scheme: string;
                bearerFormat: string;
            };
        };
    };
}, v2Spec: {
    openapi: string;
    info: {
        title: string;
        description: string;
        version: string;
    };
    servers: {
        url: string;
        description: string;
    }[];
    paths: {
        '/api/v2/healthcheck': {
            get: {
                summary: string;
                description: string;
                operationId: string;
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
                };
            };
        };
    };
    components: {
        schemas: {
            HealthyResponse: {
                type: string;
                properties: {
                    message: {
                        type: string;
                        example: string;
                    };
                };
            };
        };
    };
};
export { v1Spec, v2Spec };
export declare const swaggerOptions: {
    explorer: boolean;
    swaggerOptions: {
        urls: ({
            url: string;
            name: string;
            spec: {
                openapi: string;
                info: {
                    title: string;
                    description: string;
                    version: string;
                };
                servers: {
                    url: string;
                    description: string;
                }[];
                tags: {
                    name: string;
                }[];
                paths: {
                    '/api/v1/story-service/files/upload': {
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
                                content: {
                                    'multipart/form-data': {
                                        schema: {
                                            type: string;
                                            properties: {
                                                file: {
                                                    type: string;
                                                    format: string;
                                                    description: string;
                                                };
                                            };
                                            required: string[];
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
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        type: string;
                                                        properties: {
                                                            fileId: {
                                                                type: string;
                                                                example: string;
                                                                description: string;
                                                            };
                                                            name: {
                                                                type: string;
                                                                example: string;
                                                                description: string;
                                                            };
                                                            contentType: {
                                                                type: string;
                                                                example: string;
                                                                description: string;
                                                            };
                                                            size: {
                                                                type: string;
                                                                example: number;
                                                                description: string;
                                                            };
                                                        };
                                                        required: string[];
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/files/{fileId}/download': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/octet-stream': {
                                            schema: {
                                                type: string;
                                                format: string;
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/files/{fileId}': {
                        delete: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            responses: {
                                '204': {
                                    description: string;
                                };
                                '404': {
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
                    '/api/v1/story-service/link-preview': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    oneOf: ({
                                        type: string;
                                        format: string;
                                        items?: undefined;
                                        minItems?: undefined;
                                    } | {
                                        type: string;
                                        items: {
                                            type: string;
                                            format: string;
                                        };
                                        minItems: number;
                                        format?: undefined;
                                    })[];
                                };
                                description: string;
                                examples: {
                                    single: {
                                        value: string;
                                        summary: string;
                                    };
                                    multiple: {
                                        value: string[];
                                        summary: string;
                                    };
                                };
                            }[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        type: string;
                                                        items: {
                                                            $ref: string;
                                                        };
                                                    };
                                                };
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
                            };
                        };
                    };
                    '/api/v1/story-service/teams': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: ({
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    default: number;
                                    minimum: number;
                                    maximum?: undefined;
                                };
                                description: string;
                            } | {
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    default: number;
                                    minimum: number;
                                    maximum: number;
                                };
                                description: string;
                            })[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        type: string;
                                                        properties: {
                                                            items: {
                                                                type: string;
                                                                items: {
                                                                    $ref: string;
                                                                };
                                                            };
                                                            pagination: {
                                                                $ref: string;
                                                            };
                                                        };
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                            };
                        };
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
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                            responses: {
                                '201': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '400': {
                                    description: string;
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/teams/{id}': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                                '404': {
                                    description: string;
                                };
                            };
                        };
                        put: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            requestBody: {
                                required: boolean;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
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
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '400': {
                                    description: string;
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                                '404': {
                                    description: string;
                                };
                            };
                        };
                        delete: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                                '404': {
                                    description: string;
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/teams/{id}/members': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        type: string;
                                                        items: {
                                                            $ref: string;
                                                        };
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                                '404': {
                                    description: string;
                                };
                            };
                        };
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            requestBody: {
                                required: boolean;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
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
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '400': {
                                    description: string;
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                                '404': {
                                    description: string;
                                };
                            };
                        };
                        delete: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            requestBody: {
                                required: boolean;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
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
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '400': {
                                    description: string;
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                                '404': {
                                    description: string;
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/users': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: ({
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    default: number;
                                    minimum: number;
                                    maximum?: undefined;
                                    pattern?: undefined;
                                };
                                description: string;
                            } | {
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    default: number;
                                    minimum: number;
                                    maximum: number;
                                    pattern?: undefined;
                                };
                                description: string;
                            } | {
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    pattern: string;
                                    default?: undefined;
                                    minimum?: undefined;
                                    maximum?: undefined;
                                };
                                description: string;
                            })[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        type: string;
                                                        properties: {
                                                            items: {
                                                                type: string;
                                                                items: {
                                                                    $ref: string;
                                                                };
                                                            };
                                                            pagination: {
                                                                $ref: string;
                                                            };
                                                        };
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                            };
                        };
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
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                            responses: {
                                '201': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '400': {
                                    description: string;
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                                '409': {
                                    description: string;
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/users/{amppId}': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                                '404': {
                                    description: string;
                                };
                            };
                        };
                        put: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            requestBody: {
                                required: boolean;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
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
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '400': {
                                    description: string;
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                                '404': {
                                    description: string;
                                };
                            };
                        };
                        delete: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                                description: string;
                                example: string;
                            }[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                '401': {
                                    description: string;
                                };
                                '403': {
                                    description: string;
                                };
                                '404': {
                                    description: string;
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/auth/me/permissions': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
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
                    '/api/v1/story-service/pitches': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: ({
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    enum?: undefined;
                                };
                                example: string;
                            } | {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    enum: string[];
                                };
                                example: string;
                            })[];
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
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                                required: boolean;
                            };
                            responses: {
                                '201': {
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
                    '/api/v1/story-service/pitches/{id}': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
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
                                '404': {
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
                        put: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                                required: boolean;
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
                                '404': {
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
                        patch: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            type: string;
                                            properties: {
                                                operations: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                required: boolean;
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/stories': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: ({
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    enum?: undefined;
                                };
                                example: string;
                            } | {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    enum: string[];
                                };
                                example: string;
                            })[];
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
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                                required: boolean;
                            };
                            responses: {
                                '201': {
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/stories/{id}': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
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
                                '404': {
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
                        patch: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            type: string;
                                            properties: {
                                                operations: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                required: boolean;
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/folders': {
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                                required: boolean;
                            };
                            responses: {
                                '201': {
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: ({
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    enum?: undefined;
                                    default?: undefined;
                                };
                            } | {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    enum: string[];
                                    default?: undefined;
                                };
                            } | {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    default: boolean;
                                    enum?: undefined;
                                };
                            })[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                items: {
                                                    $ref: string;
                                                };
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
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
                    '/api/v1/story-service/folders/{id}': {
                        patch: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            type: string;
                                            properties: {
                                                operations: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                required: boolean;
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/folders/{id}/archive': {
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
                            responses: {
                                '204': {
                                    description: string;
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
                                '403': {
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
                    '/api/v1/story-service/folders/{id}/restore': {
                        post: {
                            summary: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
                            requestBody: {
                                content: {
                                    'application/json': {
                                        schema: {
                                            type: string;
                                            properties: {
                                                newParentId: {
                                                    type: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                            responses: {
                                '204': {
                                    description: string;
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/pages': {
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                                required: boolean;
                            };
                            responses: {
                                '201': {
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/pages/shared-with-me': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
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
                    '/api/v1/story-service/pages/{id}': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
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
                        patch: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            type: string;
                                            properties: {
                                                operations: {
                                                    type: string;
                                                    items: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                                required: boolean;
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/pages/{id}/archive': {
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
                            responses: {
                                '204': {
                                    description: string;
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
                                '403': {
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
                    '/api/v1/story-service/pages/{id}/restore': {
                        post: {
                            summary: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
                            requestBody: {
                                content: {
                                    'application/json': {
                                        schema: {
                                            type: string;
                                            properties: {
                                                newFolderId: {
                                                    type: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                            responses: {
                                '204': {
                                    description: string;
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/pages/{id}/clone': {
                        post: {
                            summary: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                            }[];
                            requestBody: {
                                content: {
                                    'application/json': {
                                        schema: {
                                            type: string;
                                            properties: {
                                                newFolderId: {
                                                    type: string;
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                            responses: {
                                '201': {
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/set-upload-folder': {
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                                required: boolean;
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
                            };
                        };
                    };
                    '/api/v1/story-service/distribution-bundles': {
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                                required: boolean;
                            };
                            responses: {
                                '201': {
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                example: string;
                            }[];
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
                                '404': {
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
                    '/api/v1/story-service/distribution-bundles/{id}': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                example: string;
                            }[];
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
                                '404': {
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
                        patch: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                example: string;
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                                required: boolean;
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
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/distribution-bundles/{id}/validate': {
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                example: string;
                            }[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                items: {
                                                    $ref: string;
                                                };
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
                                '404': {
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
                    '/api/v1/story-service/distribution-bundles/{id}/publish': {
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                example: string;
                            }[];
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
                                '404': {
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
                    '/api/v1/story-service/distribution-bundles/{id}/video-status': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                example: string;
                            }[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                oneOf: {
                                                    $ref: string;
                                                }[];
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
                                '404': {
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
                    '/api/v1/story-service/broadcast-bundles': {
                        post: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                                required: boolean;
                            };
                            responses: {
                                '201': {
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
                                '403': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                example: string;
                            }[];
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
                                '404': {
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
                    '/api/v1/story-service/broadcast-bundles/{id}': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                example: string;
                            }[];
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
                                '404': {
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
                        patch: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                description: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    pattern: string;
                                };
                                example: string;
                            }[];
                            requestBody: {
                                description: string;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                                required: boolean;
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
                                '404': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                $ref: string;
                                            };
                                        };
                                    };
                                };
                                '422': {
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
                    '/api/v1/story-service/comments': {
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
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                            responses: {
                                '201': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/comments/search': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: ({
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    enum?: undefined;
                                    default?: undefined;
                                };
                                example: string;
                                description?: undefined;
                            } | {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    enum: string[];
                                    default?: undefined;
                                };
                                example?: undefined;
                                description?: undefined;
                            } | {
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    default: number;
                                    enum?: undefined;
                                };
                                required?: undefined;
                                example?: undefined;
                                description?: undefined;
                            } | {
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    enum: string[];
                                    default: string;
                                };
                                description: string;
                                required?: undefined;
                                example?: undefined;
                            })[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        type: string;
                                                        properties: {
                                                            items: {
                                                                type: string;
                                                                items: {
                                                                    $ref: string;
                                                                };
                                                            };
                                                            pagination: {
                                                                $ref: string;
                                                            };
                                                        };
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/comments/entity/{entityType}/{entityId}': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: ({
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    enum: string[];
                                    default?: undefined;
                                };
                                example?: undefined;
                                description?: undefined;
                            } | {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    enum?: undefined;
                                    default?: undefined;
                                };
                                example: string;
                                description?: undefined;
                            } | {
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    default: number;
                                    enum?: undefined;
                                };
                                required?: undefined;
                                example?: undefined;
                                description?: undefined;
                            } | {
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    enum: string[];
                                    default: string;
                                };
                                description: string;
                                required?: undefined;
                                example?: undefined;
                            })[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        type: string;
                                                        properties: {
                                                            items: {
                                                                type: string;
                                                                items: {
                                                                    $ref: string;
                                                                };
                                                            };
                                                            pagination: {
                                                                $ref: string;
                                                            };
                                                        };
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/comments/{commentId}': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                                example: string;
                            }[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                        patch: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                };
                                example: string;
                            }[];
                            requestBody: {
                                required: boolean;
                                content: {
                                    'application/json': {
                                        schema: {
                                            $ref: string;
                                        };
                                        examples: {
                                            'Update content': {
                                                value: {
                                                    operations: {
                                                        op: string;
                                                        path: string;
                                                        value: string;
                                                    }[];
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
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        $ref: string;
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                        delete: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: ({
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    default?: undefined;
                                };
                                example: string;
                                description?: undefined;
                            } | {
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    default: boolean;
                                };
                                description: string;
                                example: boolean;
                            })[];
                            responses: {
                                '204': {
                                    description: string;
                                };
                            };
                        };
                    };
                    '/api/v1/story-service/comments/{commentId}/replies': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
                            security: {
                                bearerAuth: never[];
                            }[];
                            parameters: ({
                                name: string;
                                in: string;
                                required: boolean;
                                schema: {
                                    type: string;
                                    default?: undefined;
                                    enum?: undefined;
                                };
                                example: string;
                                description?: undefined;
                            } | {
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    default: number;
                                    enum?: undefined;
                                };
                                required?: undefined;
                                example?: undefined;
                                description?: undefined;
                            } | {
                                name: string;
                                in: string;
                                schema: {
                                    type: string;
                                    enum: string[];
                                    default: string;
                                };
                                description: string;
                                required?: undefined;
                                example?: undefined;
                            })[];
                            responses: {
                                '200': {
                                    description: string;
                                    content: {
                                        'application/json': {
                                            schema: {
                                                type: string;
                                                properties: {
                                                    success: {
                                                        type: string;
                                                        example: boolean;
                                                    };
                                                    data: {
                                                        type: string;
                                                        properties: {
                                                            items: {
                                                                type: string;
                                                                items: {
                                                                    $ref: string;
                                                                };
                                                            };
                                                            pagination: {
                                                                $ref: string;
                                                            };
                                                        };
                                                    };
                                                };
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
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
                    '/api/v1/story-service/healthcheck': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
                            tags: string[];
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
                            };
                        };
                    };
                };
                components: {
                    schemas: {
                        YouTubeVideoStatusResponse: {
                            type: string;
                            required: string[];
                            properties: {
                                uploadStatus: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                    description: string;
                                };
                                processingStatus: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                    description: string;
                                };
                                processingFailureReason: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                processingProgress: {
                                    type: string;
                                    properties: {
                                        partsTotal: {
                                            type: string;
                                            example: string;
                                            description: string;
                                        };
                                        partsProcessed: {
                                            type: string;
                                            example: string;
                                            description: string;
                                        };
                                        timeLeftMs: {
                                            type: string;
                                            example: string;
                                            description: string;
                                        };
                                    };
                                    description: string;
                                };
                            };
                        };
                        FacebookVideoStatusResponse: {
                            type: string;
                            required: string[];
                            properties: {
                                status: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                    description: string;
                                };
                                videoId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                error: {
                                    type: string;
                                    properties: {
                                        message: {
                                            type: string;
                                            example: string;
                                            description: string;
                                        };
                                        code: {
                                            type: string;
                                            example: number;
                                            description: string;
                                        };
                                    };
                                    description: string;
                                };
                            };
                        };
                        LinkPreview: {
                            type: string;
                            description: string;
                            properties: {
                                title: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                description: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                image: {
                                    type: string;
                                    format: string;
                                    example: string;
                                    description: string;
                                };
                                creator: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                publishedDate: {
                                    type: string;
                                    format: string;
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        LinkPreviewWithUrl: {
                            type: string;
                            required: string[];
                            description: string;
                            properties: {
                                url: {
                                    type: string;
                                    format: string;
                                    example: string;
                                    description: string;
                                };
                                preview: {
                                    $ref: string;
                                    description: string;
                                };
                            };
                        };
                        AuditTrail: {
                            type: string;
                            properties: {
                                _id: {
                                    type: string;
                                    description: string;
                                };
                                documentId: {
                                    type: string;
                                    description: string;
                                };
                                collectionName: {
                                    type: string;
                                    description: string;
                                };
                                operation: {
                                    type: string;
                                    enum: string[];
                                    description: string;
                                };
                                changes: {
                                    type: string;
                                    description: string;
                                };
                                snapshot: {
                                    type: string;
                                    description: string;
                                };
                                userId: {
                                    type: string;
                                    description: string;
                                };
                                timestamp: {
                                    type: string;
                                    format: string;
                                    description: string;
                                };
                                version: {
                                    type: string;
                                    description: string;
                                };
                            };
                        };
                        CreatePitchDto: {
                            type: string;
                            required: string[];
                            properties: {
                                slug: {
                                    type: string;
                                    example: string;
                                };
                                description: {
                                    type: string;
                                    example: string;
                                };
                                approver: {
                                    type: string;
                                    example: string;
                                };
                                status: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                program: {
                                    type: string;
                                    example: string;
                                };
                                channels: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                tags: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                deadline: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                links: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                attachments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                comments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                related: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                            };
                        };
                        PutPitchDto: {
                            type: string;
                            required: string[];
                            properties: {
                                slug: {
                                    type: string;
                                    example: string;
                                };
                                description: {
                                    type: string;
                                    example: string;
                                };
                                approver: {
                                    type: string;
                                    example: string;
                                };
                                status: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                program: {
                                    type: string;
                                    example: string;
                                };
                                channels: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                tags: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                deadline: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                links: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                attachments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                comments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                related: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                            };
                        };
                        PatchPitchOperation: {
                            type: string;
                            required: string[];
                            properties: {
                                op: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                path: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                value: {
                                    description: string;
                                };
                            };
                        };
                        CreateFolderDto: {
                            type: string;
                            required: string[];
                            properties: {
                                name: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                parentId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        PatchFolderOperation: {
                            type: string;
                            required: string[];
                            properties: {
                                op: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                path: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                value: {
                                    type: string;
                                };
                            };
                        };
                        PatchStoryOperation: {
                            type: string;
                            required: string[];
                            properties: {
                                op: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                path: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                value: {
                                    description: string;
                                };
                            };
                        };
                        CreatePageDto: {
                            type: string;
                            required: string[];
                            properties: {
                                name: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                content: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                folderId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                tags: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                links: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                attachments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                initializeNotebook: {
                                    type: string;
                                    description: string;
                                    example: boolean;
                                };
                            };
                        };
                        PatchPageOperation: {
                            type: string;
                            required: string[];
                            properties: {
                                op: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                path: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                value: {
                                    oneOf: ({
                                        type: string;
                                        items?: undefined;
                                    } | {
                                        type: string;
                                        items: {
                                            oneOf: ({
                                                $ref: string;
                                                type?: undefined;
                                            } | {
                                                type: string;
                                                $ref?: undefined;
                                            })[];
                                        };
                                    })[];
                                };
                            };
                        };
                        LinkObject: {
                            type: string;
                            required: string[];
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                url: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                deeplinkId: {
                                    type: string;
                                    example: string;
                                };
                            };
                        };
                        AttachmentObject: {
                            type: string;
                            required: string[];
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                assetId: {
                                    type: string;
                                    example: string;
                                };
                                clipId: {
                                    type: string;
                                    example: string;
                                };
                            };
                        };
                        CreateBroadcastBundleDto: {
                            type: string;
                            required: string[];
                            properties: {
                                title: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                storyId: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                programId: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                owner: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                approver: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                deadline: {
                                    type: string;
                                    format: string;
                                    example: string;
                                    description: string;
                                };
                                scheduledAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                    description: string;
                                };
                                status: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                    description: string;
                                };
                                assignees: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                                mediaAssets: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                                scripts: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                            };
                        };
                        BroadcastBundle: {
                            type: string;
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                title: {
                                    type: string;
                                    example: string;
                                };
                                storyId: {
                                    type: string;
                                    example: string;
                                };
                                programId: {
                                    type: string;
                                    example: string;
                                };
                                story: {
                                    type: string;
                                    properties: {
                                        _id: {
                                            type: string;
                                            example: string;
                                        };
                                        slug: {
                                            type: string;
                                            example: string;
                                        };
                                        description: {
                                            type: string;
                                            example: string;
                                        };
                                        status: {
                                            type: string;
                                            example: string;
                                        };
                                    };
                                };
                                owner: {
                                    type: string;
                                    example: string;
                                };
                                approver: {
                                    type: string;
                                    example: string;
                                };
                                status: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                };
                                deadline: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                scheduledAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                assignees: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                                mediaAssets: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                                scripts: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                                comments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                createdBy: {
                                    type: string;
                                    example: string;
                                };
                                modifiedAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                modifiedBy: {
                                    type: string;
                                    example: string;
                                };
                            };
                        };
                        BroadcastBundleResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    $ref: string;
                                };
                            };
                        };
                        BroadcastBundleWithElementsResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    $ref: string;
                                };
                            };
                        };
                        BroadcastBundleWithElements: {
                            type: string;
                            allOf: ({
                                $ref: string;
                                type?: undefined;
                                properties?: undefined;
                            } | {
                                type: string;
                                properties: {
                                    elements: {
                                        type: string;
                                        items: {
                                            $ref: string;
                                        };
                                        description: string;
                                    };
                                };
                                $ref?: undefined;
                            })[];
                        };
                        RundownItem: {
                            type: string;
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                order: {
                                    type: string;
                                    example: number;
                                };
                                title: {
                                    type: string;
                                    example: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                bundleId: {
                                    type: string;
                                    example: string;
                                };
                                status: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                duration: {
                                    type: string;
                                    example: number;
                                };
                                airTime: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                anchor: {
                                    type: string;
                                    example: string;
                                };
                                source: {
                                    type: string;
                                    example: string;
                                };
                                notes: {
                                    type: string;
                                    example: string;
                                };
                                script: {
                                    type: string;
                                    example: string;
                                };
                                elements: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                                isFloated: {
                                    type: string;
                                    example: boolean;
                                };
                                mosStatus: {
                                    type: string;
                                    example: string;
                                };
                                storyMOSId: {
                                    type: string;
                                    example: string;
                                };
                                itemMOSId: {
                                    type: string;
                                    example: string;
                                };
                                mosGatewayId: {
                                    type: string;
                                    example: string;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                createdBy: {
                                    type: string;
                                    example: string;
                                };
                                modifiedAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                modifiedBy: {
                                    type: string;
                                    example: string;
                                };
                            };
                        };
                        RundownItemElement: {
                            type: string;
                            properties: {
                                userId: {
                                    type: string;
                                    example: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                content: {
                                    type: string;
                                    example: string;
                                };
                                attachment: {
                                    $ref: string;
                                };
                            };
                        };
                        Attachment: {
                            type: string;
                            properties: {
                                type: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                assetId: {
                                    type: string;
                                    example: string;
                                };
                                clipId: {
                                    type: string;
                                    example: string;
                                };
                            };
                        };
                        BroadcastBundlesResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                            };
                        };
                        BroadcastAssigneeObject: {
                            type: string;
                            required: string[];
                            properties: {
                                userId: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                assigneeType: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        BroadcastMediaAssetObject: {
                            type: string;
                            required: string[];
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                assetId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                clipId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        BroadcastScriptObject: {
                            type: string;
                            required: string[];
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                content: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                    description: string;
                                };
                                createdBy: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        BroadcastCommentObject: {
                            type: string;
                            required: string[];
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                content: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                createdBy: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        PatchBroadcastBundleOperation: {
                            type: string;
                            required: string[];
                            properties: {
                                op: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                    description: string;
                                };
                                path: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                    description: string;
                                };
                                value: {
                                    description: string;
                                    oneOf: ({
                                        type: string;
                                        $ref?: undefined;
                                    } | {
                                        $ref: string;
                                        type?: undefined;
                                    })[];
                                };
                            };
                        };
                        PatchBroadcastBundleDto: {
                            type: string;
                            required: string[];
                            properties: {
                                operations: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    minItems: number;
                                    description: string;
                                };
                            };
                        };
                        CommentAttachment: {
                            type: string;
                            required: string[];
                            description: string;
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                name: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                fileId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                assetId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                clipId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                contentType: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                size: {
                                    type: string;
                                    example: number;
                                    description: string;
                                };
                            };
                        };
                        Comment: {
                            type: string;
                            required: string[];
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                entityType: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                entityId: {
                                    type: string;
                                    example: string;
                                };
                                parentCommentId: {
                                    type: string;
                                    example: string;
                                    nullable: boolean;
                                };
                                content: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                mentions: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    description: string;
                                    example: string[];
                                };
                                attachments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                    example: never[];
                                };
                                createdBy: {
                                    type: string;
                                    example: string;
                                };
                                modifiedBy: {
                                    type: string;
                                    example: string;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                };
                                modifiedAt: {
                                    type: string;
                                    format: string;
                                };
                                replies: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                                replyCount: {
                                    type: string;
                                    example: number;
                                    description: string;
                                };
                                hasMoreReplies: {
                                    type: string;
                                    example: boolean;
                                    description: string;
                                };
                            };
                        };
                        CreateCommentDto: {
                            type: string;
                            required: string[];
                            properties: {
                                entityType: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                entityId: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                };
                                parentCommentId: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                content: {
                                    type: string;
                                    minLength: number;
                                    example: string;
                                    description: string;
                                };
                                attachments: {
                                    type: string;
                                    description: string;
                                    items: {
                                        type: string;
                                        required: string[];
                                        properties: {
                                            name: {
                                                type: string;
                                                example: string;
                                                description: string;
                                            };
                                            fileId: {
                                                type: string;
                                                example: string;
                                                description: string;
                                            };
                                            assetId: {
                                                type: string;
                                                example: string;
                                                description: string;
                                            };
                                            clipId: {
                                                type: string;
                                                example: string;
                                                description: string;
                                            };
                                            contentType: {
                                                type: string;
                                                example: string;
                                                description: string;
                                            };
                                            size: {
                                                type: string;
                                                example: number;
                                                description: string;
                                            };
                                        };
                                    };
                                    example: ({
                                        name: string;
                                        fileId: string;
                                        contentType: string;
                                        size: number;
                                        assetId?: undefined;
                                        clipId?: undefined;
                                    } | {
                                        name: string;
                                        fileId: string;
                                        assetId: string;
                                        clipId: string;
                                        contentType: string;
                                        size?: undefined;
                                    })[];
                                };
                            };
                        };
                        PatchCommentOperation: {
                            oneOf: ({
                                type: string;
                                required: string[];
                                description: string;
                                properties: {
                                    op: {
                                        $ref: string;
                                    };
                                    path: {
                                        $ref: string;
                                    };
                                    value: {
                                        type: string;
                                        minLength: number;
                                        description: string;
                                        example: string;
                                        required?: undefined;
                                        properties?: undefined;
                                    };
                                };
                            } | {
                                type: string;
                                required: string[];
                                description: string;
                                properties: {
                                    op: {
                                        $ref: string;
                                    };
                                    path: {
                                        $ref: string;
                                    };
                                    value: {
                                        type: string;
                                        required: string[];
                                        description: string;
                                        properties: {
                                            name: {
                                                type: string;
                                                example: string;
                                            };
                                            fileId: {
                                                type: string;
                                                example: string;
                                                description: string;
                                            };
                                            assetId: {
                                                type: string;
                                                example: string;
                                                description: string;
                                            };
                                            clipId: {
                                                type: string;
                                                example: string;
                                                description: string;
                                            };
                                            contentType: {
                                                type: string;
                                                example: string;
                                            };
                                            size: {
                                                type: string;
                                                example: number;
                                            };
                                        };
                                        minLength?: undefined;
                                        example?: undefined;
                                    };
                                };
                            } | {
                                type: string;
                                required: string[];
                                description: string;
                                properties: {
                                    op: {
                                        $ref: string;
                                    };
                                    path: {
                                        $ref: string;
                                    };
                                    value?: undefined;
                                };
                            })[];
                        };
                        PatchCommentOperationOp: {
                            type: string;
                            enum: string[];
                            'x-enum-varnames': string[];
                        };
                        PatchCommentOperationPathContent: {
                            type: string;
                            enum: string[];
                            'x-enum-varnames': string[];
                        };
                        PatchCommentOperationPathAttachments: {
                            type: string;
                            enum: string[];
                            'x-enum-varnames': string[];
                            description: string;
                        };
                        PatchCommentOperationPathAttachmentIndex: {
                            type: string;
                            pattern: string;
                            example: string;
                            description: string;
                        };
                        PatchCommentDto: {
                            type: string;
                            required: string[];
                            properties: {
                                operations: {
                                    type: string;
                                    minItems: number;
                                    description: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                            };
                        };
                        SharedWithObject: {
                            type: string;
                            required: string[];
                            properties: {
                                userId: {
                                    type: string;
                                    example: string;
                                };
                                sharedAt: {
                                    type: string;
                                    format: string;
                                };
                            };
                        };
                        RelatedObject: {
                            type: string;
                            required: string[];
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                relatedId: {
                                    type: string;
                                    example: string;
                                };
                            };
                        };
                        DecisionObject: {
                            type: string;
                            required: string[];
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                explanation: {
                                    type: string;
                                    example: string;
                                };
                                decisionBy: {
                                    type: string;
                                    example: string;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                };
                            };
                        };
                        CommentObject: {
                            type: string;
                            required: string[];
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                content: {
                                    type: string;
                                    example: string;
                                };
                                createdBy: {
                                    type: string;
                                    example: string;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                };
                            };
                        };
                        Pitch: {
                            type: string;
                            allOf: ({
                                $ref: string;
                                type?: undefined;
                                properties?: undefined;
                            } | {
                                type: string;
                                properties: {
                                    _id: {
                                        type: string;
                                        example: string;
                                    };
                                    createdBy: {
                                        type: string;
                                        example: string;
                                    };
                                    modifiedBy: {
                                        type: string;
                                        example: string;
                                    };
                                    createdAt: {
                                        type: string;
                                        format: string;
                                    };
                                    modifiedAt: {
                                        type: string;
                                        format: string;
                                    };
                                    submittedBy: {
                                        type: string;
                                        example: string;
                                    };
                                    submitted: {
                                        type: string;
                                        format: string;
                                    };
                                    approvedBy: {
                                        type: string;
                                        example: string;
                                    };
                                    approved: {
                                        type: string;
                                        format: string;
                                    };
                                    decisions: {
                                        type: string;
                                        items: {
                                            $ref: string;
                                        };
                                    };
                                    comments: {
                                        type: string;
                                        items: {
                                            $ref: string;
                                        };
                                    };
                                    storyId: {
                                        type: string;
                                        nullable: boolean;
                                        example: string;
                                    };
                                };
                                $ref?: undefined;
                            })[];
                        };
                        Folder: {
                            type: string;
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                owner: {
                                    type: string;
                                    example: string;
                                };
                                name: {
                                    type: string;
                                    example: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                parentId: {
                                    type: string;
                                    example: string;
                                    nullable: boolean;
                                };
                                archived: {
                                    type: string;
                                    example: boolean;
                                };
                                archivedAt: {
                                    type: string;
                                    format: string;
                                    nullable: boolean;
                                };
                                originalParentId: {
                                    type: string;
                                    example: string;
                                    nullable: boolean;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                };
                                modifiedAt: {
                                    type: string;
                                    format: string;
                                };
                            };
                        };
                        Page: {
                            type: string;
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                owner: {
                                    type: string;
                                    example: string;
                                };
                                name: {
                                    type: string;
                                    example: string;
                                };
                                content: {
                                    type: string;
                                    example: string;
                                };
                                folderId: {
                                    type: string;
                                    example: string;
                                    nullable: boolean;
                                };
                                tags: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                links: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                attachments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                sharedWith: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                archived: {
                                    type: string;
                                    example: boolean;
                                };
                                archivedAt: {
                                    type: string;
                                    format: string;
                                    nullable: boolean;
                                };
                                originalFolderId: {
                                    type: string;
                                    example: string;
                                    nullable: boolean;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                };
                                modifiedAt: {
                                    type: string;
                                    format: string;
                                };
                            };
                        };
                        PitchesResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    properties: {
                                        items: {
                                            type: string;
                                            items: {
                                                $ref: string;
                                            };
                                        };
                                        pagination: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                        PitchResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    $ref: string;
                                };
                            };
                        };
                        CreateStoryDto: {
                            type: string;
                            required: string[];
                            properties: {
                                slug: {
                                    type: string;
                                    example: string;
                                };
                                description: {
                                    type: string;
                                    example: string;
                                };
                                tags: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                approver: {
                                    type: string;
                                    example: string;
                                };
                                links: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                attachments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                related: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                            };
                        };
                        StoryResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    $ref: string;
                                };
                            };
                        };
                        StoriesResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    properties: {
                                        items: {
                                            type: string;
                                            items: {
                                                $ref: string;
                                            };
                                        };
                                        pagination: {
                                            $ref: string;
                                        };
                                    };
                                };
                            };
                        };
                        StoryObject: {
                            type: string;
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                slug: {
                                    type: string;
                                    example: string;
                                };
                                description: {
                                    type: string;
                                    example: string;
                                };
                                tags: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                status: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                };
                                approver: {
                                    type: string;
                                    example: string;
                                };
                                links: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                attachments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                comments: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                pitchId: {
                                    type: string;
                                    example: string;
                                };
                                related: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                createdBy: {
                                    type: string;
                                    example: string;
                                };
                                modifiedAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                modifiedBy: {
                                    type: string;
                                    example: string;
                                };
                                completionDate: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                            };
                        };
                        FolderResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    $ref: string;
                                };
                            };
                        };
                        FoldersResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    type: string;
                                    items: {
                                        oneOf: {
                                            $ref: string;
                                        }[];
                                    };
                                };
                            };
                        };
                        PageObject: {
                            type: string;
                            properties: {
                                id: {
                                    type: string;
                                    description: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    description: string;
                                };
                                name: {
                                    type: string;
                                    description: string;
                                };
                                folderId: {
                                    type: string;
                                    description: string;
                                    nullable: boolean;
                                };
                            };
                            required: string[];
                        };
                        FolderObject: {
                            type: string;
                            properties: {
                                id: {
                                    type: string;
                                    description: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    description: string;
                                };
                                name: {
                                    type: string;
                                    description: string;
                                };
                                parentId: {
                                    type: string;
                                    description: string;
                                    nullable: boolean;
                                };
                            };
                            required: string[];
                        };
                        ParentFolderObject: {
                            allOf: ({
                                $ref: string;
                                type?: undefined;
                                properties?: undefined;
                                required?: undefined;
                            } | {
                                type: string;
                                properties: {
                                    children: {
                                        type: string;
                                        description: string;
                                        items: {
                                            oneOf: {
                                                $ref: string;
                                            }[];
                                        };
                                    };
                                };
                                required: string[];
                                $ref?: undefined;
                            })[];
                        };
                        PageResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    $ref: string;
                                };
                            };
                        };
                        PagesResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                            };
                        };
                        SetUploadFolderDto: {
                            type: string;
                            required: string[];
                            properties: {
                                fileType: {
                                    type: string;
                                    description: string;
                                    example: string;
                                };
                                fileContextResourceType: {
                                    type: string;
                                    description: string;
                                    example: string;
                                    nullable: boolean;
                                };
                                fileContextResourceId: {
                                    type: string;
                                    description: string;
                                    pattern: string;
                                    example: string;
                                    nullable: boolean;
                                };
                            };
                        };
                        SetUploadFolderResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    type: string;
                                    properties: {
                                        folderId: {
                                            type: string;
                                            description: string;
                                            example: string;
                                        };
                                    };
                                };
                            };
                        };
                        ErrorResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                message: {
                                    type: string;
                                    example: string;
                                };
                                data: {
                                    type: string;
                                };
                            };
                        };
                        Pagination: {
                            type: string;
                            properties: {
                                page: {
                                    type: string;
                                    example: number;
                                    description: string;
                                };
                                limit: {
                                    type: string;
                                    example: number;
                                    description: string;
                                };
                                totalItems: {
                                    type: string;
                                    example: number;
                                    description: string;
                                };
                                totalPages: {
                                    type: string;
                                    example: number;
                                    description: string;
                                };
                            };
                        };
                        CreateDistributionBundleDto: {
                            type: string;
                            required: string[];
                            properties: {
                                title: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                storyId: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                destinationId: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                owner: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                approver: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                assignees: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                                platformMetadata: {
                                    oneOf: {
                                        $ref: string;
                                    }[];
                                    description: string;
                                };
                                deadline: {
                                    type: string;
                                    format: string;
                                    example: string;
                                    description: string;
                                };
                                scheduledAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        AssigneeObject: {
                            type: string;
                            required: string[];
                            properties: {
                                userId: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                                assigneeType: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        MediaAssetObject: {
                            type: string;
                            required: string[];
                            properties: {
                                assetId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                clipId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                type: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        FacebookPlatformMetadata: {
                            type: string;
                            required: string[];
                            properties: {
                                platform: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                };
                                video: {
                                    $ref: string;
                                };
                                thumbnail: {
                                    $ref: string;
                                };
                                description: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                category: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                hashtags: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                    description: string;
                                };
                            };
                        };
                        YouTubePlatformMetadata: {
                            type: string;
                            required: string[];
                            properties: {
                                platform: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                };
                                video: {
                                    $ref: string;
                                };
                                thumbnail: {
                                    $ref: string;
                                };
                                description: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                categoryId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                hashtags: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                    description: string;
                                };
                            };
                        };
                        DistributionBundle: {
                            type: string;
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                };
                                title: {
                                    type: string;
                                    example: string;
                                };
                                storyId: {
                                    type: string;
                                    example: string;
                                };
                                destinationId: {
                                    type: string;
                                    example: string;
                                };
                                destination: {
                                    type: string;
                                    properties: {
                                        _id: {
                                            type: string;
                                            example: string;
                                        };
                                        title: {
                                            type: string;
                                            example: string;
                                        };
                                        type: {
                                            type: string;
                                            example: string;
                                        };
                                        entityType: {
                                            type: string;
                                            example: string;
                                        };
                                        status: {
                                            type: string;
                                            example: string;
                                        };
                                    };
                                };
                                owner: {
                                    type: string;
                                    example: string;
                                };
                                approver: {
                                    type: string;
                                    example: string;
                                };
                                assignees: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                                platformMetadata: {
                                    oneOf: {
                                        $ref: string;
                                    }[];
                                };
                                status: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                };
                                deadline: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                scheduledAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                publishedAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                createdBy: {
                                    type: string;
                                    example: string;
                                };
                                modifiedAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                modifiedBy: {
                                    type: string;
                                    example: string;
                                };
                            };
                        };
                        DistributionBundleResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    $ref: string;
                                };
                            };
                        };
                        DistributionBundlesResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                            };
                        };
                        ValidationRequirementResult: {
                            type: string;
                            required: string[];
                            properties: {
                                fails: {
                                    type: string;
                                    example: boolean;
                                    description: string;
                                };
                                key: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                validationDetails: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    description: string;
                                };
                            };
                        };
                        ValidationResult: {
                            type: string;
                            required: string[];
                            properties: {
                                fails: {
                                    type: string;
                                    example: boolean;
                                    description: string;
                                };
                                message: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                item: {
                                    type: string;
                                    nullable: boolean;
                                    example: null;
                                    description: string;
                                };
                                value: {
                                    oneOf: ({
                                        type: string;
                                        properties: {
                                            min: {
                                                type: string;
                                            };
                                            max: {
                                                type: string;
                                            };
                                        };
                                        required: string[];
                                        items?: undefined;
                                    } | {
                                        type: string;
                                        items: {
                                            type: string;
                                        };
                                        properties?: undefined;
                                        required?: undefined;
                                    })[];
                                    description: string;
                                };
                                validationType: {
                                    type: string;
                                    enum: string[];
                                    example: string;
                                    description: string;
                                };
                                label: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                actualValue: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        PatchDistributionBundleOperation: {
                            type: string;
                            required: string[];
                            properties: {
                                op: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                    description: string;
                                };
                                path: {
                                    type: string;
                                    enum: string[];
                                    'x-enum-varnames': string[];
                                    example: string;
                                    description: string;
                                };
                                value: {
                                    description: string;
                                };
                            };
                        };
                        PatchDistributionBundleDto: {
                            type: string;
                            required: string[];
                            properties: {
                                operations: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                    minItems: number;
                                    description: string;
                                };
                            };
                        };
                        Team: {
                            type: string;
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                name: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                modifiedAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                            };
                        };
                        CreateTeamDto: {
                            type: string;
                            required: string[];
                            properties: {
                                name: {
                                    type: string;
                                    minLength: number;
                                    maxLength: number;
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        UpdateTeamDto: {
                            type: string;
                            properties: {
                                name: {
                                    type: string;
                                    minLength: number;
                                    maxLength: number;
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        TeamMemberDto: {
                            type: string;
                            required: string[];
                            properties: {
                                userId: {
                                    type: string;
                                    pattern: string;
                                    example: string;
                                    description: string;
                                };
                            };
                        };
                        User: {
                            type: string;
                            properties: {
                                _id: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                amppId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                roleIds: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                    description: string;
                                };
                                teamIds: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                    description: string;
                                };
                                createdAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                                modifiedAt: {
                                    type: string;
                                    format: string;
                                    example: string;
                                };
                            };
                        };
                        CreateUserDto: {
                            type: string;
                            required: string[];
                            properties: {
                                amppId: {
                                    type: string;
                                    example: string;
                                    description: string;
                                };
                                roleIds: {
                                    type: string;
                                    items: {
                                        type: string;
                                        pattern: string;
                                    };
                                    minItems: number;
                                    example: string[];
                                    description: string;
                                };
                                teamIds: {
                                    type: string;
                                    items: {
                                        type: string;
                                        pattern: string;
                                    };
                                    example: string[];
                                    description: string;
                                };
                            };
                        };
                        UpdateUserDto: {
                            type: string;
                            properties: {
                                roleIds: {
                                    type: string;
                                    items: {
                                        type: string;
                                        pattern: string;
                                    };
                                    example: string[];
                                    description: string;
                                };
                                teamIds: {
                                    type: string;
                                    items: {
                                        type: string;
                                        pattern: string;
                                    };
                                    example: string[];
                                    description: string;
                                };
                            };
                        };
                        UserPermissionsResponse: {
                            type: string;
                            properties: {
                                success: {
                                    type: string;
                                    example: boolean;
                                };
                                data: {
                                    $ref: string;
                                };
                            };
                        };
                        UserPermissionsDto: {
                            type: string;
                            properties: {
                                globalRoles: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                permissions: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                teams: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                            };
                        };
                        TeamPermissionsDto: {
                            type: string;
                            properties: {
                                teamId: {
                                    type: string;
                                    example: string;
                                };
                                teamName: {
                                    type: string;
                                    example: string;
                                };
                                roles: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                                permissions: {
                                    type: string;
                                    items: {
                                        type: string;
                                    };
                                    example: string[];
                                };
                            };
                        };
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
                        HealthyResponse: {
                            type: string;
                            properties: {
                                message: {
                                    type: string;
                                    example: string;
                                };
                            };
                        };
                    };
                    securitySchemes: {
                        bearerAuth: {
                            type: string;
                            scheme: string;
                            bearerFormat: string;
                        };
                    };
                };
            };
        } | {
            url: string;
            name: string;
            spec: {
                openapi: string;
                info: {
                    title: string;
                    description: string;
                    version: string;
                };
                servers: {
                    url: string;
                    description: string;
                }[];
                paths: {
                    '/api/v2/healthcheck': {
                        get: {
                            summary: string;
                            description: string;
                            operationId: string;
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
                            };
                        };
                    };
                };
                components: {
                    schemas: {
                        HealthyResponse: {
                            type: string;
                            properties: {
                                message: {
                                    type: string;
                                    example: string;
                                };
                            };
                        };
                    };
                };
            };
        })[];
    };
};
//# sourceMappingURL=SwaggerConfig.d.ts.map