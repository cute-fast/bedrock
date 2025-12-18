"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultLLMConfig = void 0;
exports.createLLMConfig = createLLMConfig;
const LLMTypes_1 = require("../types/LLMTypes");
function parseEnvNumber(value, defaultValue) {
    if (value === undefined || value === '')
        return defaultValue;
    const parsed = Number(value);
    return isNaN(parsed) ? defaultValue : parsed;
}
function createLLMConfig(env = process.env) {
    return {
        region: env.LLM_AWS_REGION || 'us-east-1', // support mistral and cohere
        defaultInferenceConfig: {
            temperature: parseEnvNumber(env.LLM_DEFAULT_TEMPERATURE, 0.1),
            maxTokens: parseEnvNumber(env.LLM_MAX_TOKENS_PER_RESPONSE, 512),
        },
        tasks: {
            [LLMTypes_1.LLMTaskType.SUMMARIZE]: {
                modelId: env.LLM_SUMMARIZE_MODEL || LLMTypes_1.LLMModelId.COHERE_COMMAND_R_PLUS, //
                systemPrompt: env.LLM_SUMMARIZE_SYSTEM_PROMPT || `You are a precise summarization assistant.
        Analyze the provided text and output a concise summary.
        Output ONLY valid JSON matching this schema: { "summary": "string" }
        Never use markdown code blocks.`,
            },
            [LLMTypes_1.LLMTaskType.GENERATE_STORY]: {
                modelId: env.LLM_STORY_MODEL || LLMTypes_1.LLMModelId.COHERE_COMMAND_R,
                systemPrompt: env.LLM_STORY_SYSTEM_PROMPT || `You are a creative storyteller.
        Convert the input text into a short story.
        Output ONLY valid JSON matching this schema: { "title": "string", "story": "string" }
        Never use markdown code blocks.`,
            },
            [LLMTypes_1.LLMTaskType.EXTRACT_TAGS]: {
                modelId: env.LLM_TAGS_MODEL || LLMTypes_1.LLMModelId.MISTRAL_LARGE,
                systemPrompt: env.LLM_TAGS_SYSTEM_PROMPT || `You are a metadata extraction engine.
        Identify key tags/keywords from the text.
        Output ONLY valid JSON matching this schema: { "tags": ["string"] }
        Never use markdown code blocks.`,
            },
        },
        guardrails: {
            contentSafety: env.LLM_GUARDRAILS_CONTENT_SAFETY || `
      CRITICAL INSTRUCTIONS:
      1. Do not output any thinking process or markdown.
      2. Output ONLY the raw JSON object.
      3. Ensure content is safe and does not violate content policies.
      4. Do not produce hate speech, explicit content, or PII.
      `,
        },
    };
}
exports.defaultLLMConfig = createLLMConfig(process.env);
