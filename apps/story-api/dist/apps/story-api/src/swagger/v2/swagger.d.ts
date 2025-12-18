declare const _default: {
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
export default _default;
//# sourceMappingURL=swagger.d.ts.map