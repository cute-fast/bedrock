export declare enum LLMTaskType {
    SUMMARIZE = "SUMMARIZE",
    GENERATE_STORY = "GENERATE_STORY",
    EXTRACT_TAGS = "EXTRACT_TAGS"
}
export declare enum LLMModelId {
    MISTRAL_LARGE = "mistral.mistral-large-2402-v1:0",// cheap
    COHERE_COMMAND_R = "cohere.command-r-v1:0",// cheap
    COHERE_COMMAND_R_PLUS = "cohere.command-r-plus-v1:0"
}
export interface LLMRequestPayload {
    inputText: string;
    taskType: LLMTaskType;
}
export interface LLMResponseUsage {
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
}
export interface LLMResponseMetadata {
    modelId: string;
    latencyMs: number;
    usage: LLMResponseUsage;
}
export interface LLMResponsePayload<T = unknown> {
    data: T;
    metadata: LLMResponseMetadata;
}
//# sourceMappingURL=LLMTypes.d.ts.map