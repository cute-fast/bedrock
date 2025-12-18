"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BedrockService = void 0;
const client_bedrock_runtime_1 = require("@aws-sdk/client-bedrock-runtime");
const logger_1 = require("@nrcs-monorepo/logger");
const LLMConfig_1 = require("../config/LLMConfig");
function sanitizeMarkdown(text) {
    if (!text || typeof text !== 'string') {
        return text;
    }
    // Remove markdown code block markers (```json, ```, etc.)
    // Pattern matches:
    // - Opening markers: ```json or ``` at start of line
    // - Closing markers: ``` at end of line
    // Uses multiline mode to match start/end of lines
    const sanitized = text
        .replace(/^```(?:json|javascript|js)?\n?/gm, '') // Remove opening markers (```json, ```js, ```)
        .replace(/\n?```$/gm, '') // Remove closing markers (```)
        .trim();
    return sanitized;
}
class BedrockService {
    client;
    logger;
    config;
    constructor(config, logger) {
        this.config = config;
        this.logger = logger || (0, logger_1.createDefaultLogger)();
        const clientConfig = { region: this.config.region || LLMConfig_1.defaultLLMConfig.region };
        // If config has credentials, use them. Otherwise check defaults credential chain by SDK
        if (this.config.credentials?.accessKeyId && this.config.credentials?.secretAccessKey) {
            clientConfig.credentials = this.config.credentials;
        }
        this.client = new client_bedrock_runtime_1.BedrockRuntimeClient(clientConfig);
    }
    async process(request) {
        const startTime = Date.now();
        const { inputText, taskType } = request;
        const taskConfig = LLMConfig_1.defaultLLMConfig.tasks[taskType];
        if (!taskConfig) {
            throw new Error(`Invalid task type: ${taskType}`);
        }
        const selectedModelId = taskConfig.modelId;
        try {
            const temperature = LLMConfig_1.defaultLLMConfig.defaultInferenceConfig.temperature;
            const maxTokens = LLMConfig_1.defaultLLMConfig.defaultInferenceConfig.maxTokens;
            const systemPrompt = [
                {
                    text: `${taskConfig.systemPrompt}\n\n${LLMConfig_1.defaultLLMConfig.guardrails.contentSafety}`,
                },
            ];
            const messages = [
                {
                    role: 'user',
                    content: [{ text: `${inputText}` }],
                },
            ];
            // support the unique inference config for different models
            const command = new client_bedrock_runtime_1.ConverseCommand({
                modelId: selectedModelId,
                messages,
                system: systemPrompt,
                inferenceConfig: {
                    maxTokens,
                    temperature,
                },
            });
            const response = await this.client.send(command);
            const outputText = response.output?.message?.content?.[0]?.text;
            if (!outputText) {
                throw new Error('Empty response from LLM provider');
            }
            const cleanOutput = sanitizeMarkdown(outputText);
            let parsedData;
            try {
                parsedData = JSON.parse(cleanOutput);
            }
            catch {
                this.logger.error('Failed to parse LLM JSON response', { cleanOutput });
                throw new Error('Invalid JSON response from LLM');
            }
            const latencyMs = Date.now() - startTime;
            this.logger.info('LLM Request completed successfully', {
                taskType,
                modelId: selectedModelId,
                latencyMs,
            });
            return {
                data: parsedData,
                metadata: {
                    modelId: selectedModelId,
                    latencyMs,
                    usage: {
                        inputTokens: response.usage?.inputTokens || 0,
                        outputTokens: response.usage?.outputTokens || 0,
                        totalTokens: response.usage?.totalTokens || 0,
                    },
                },
            };
        }
        catch (error) {
            this.logger.error('LLM Service Error', { error, taskType, modelId: selectedModelId });
            if (error instanceof Error) {
                throw new Error(`AI Service Failed: ${error.message}`);
            }
            throw new Error('AI Service Failed: Unknown error');
        }
    }
}
exports.BedrockService = BedrockService;
