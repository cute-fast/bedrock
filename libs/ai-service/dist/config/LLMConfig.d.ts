export declare function createLLMConfig(env?: Record<string, string | undefined>): {
    region: string;
    defaultInferenceConfig: {
        temperature: number;
        maxTokens: number;
    };
    tasks: {
        SUMMARIZE: {
            modelId: string;
            systemPrompt: string;
        };
        GENERATE_STORY: {
            modelId: string;
            systemPrompt: string;
        };
        EXTRACT_TAGS: {
            modelId: string;
            systemPrompt: string;
        };
    };
    guardrails: {
        contentSafety: string;
    };
};
export declare const defaultLLMConfig: {
    region: string;
    defaultInferenceConfig: {
        temperature: number;
        maxTokens: number;
    };
    tasks: {
        SUMMARIZE: {
            modelId: string;
            systemPrompt: string;
        };
        GENERATE_STORY: {
            modelId: string;
            systemPrompt: string;
        };
        EXTRACT_TAGS: {
            modelId: string;
            systemPrompt: string;
        };
    };
    guardrails: {
        contentSafety: string;
    };
};
//# sourceMappingURL=LLMConfig.d.ts.map