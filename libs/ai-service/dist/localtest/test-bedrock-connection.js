"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const LLMConfig_1 = require("../config/LLMConfig");
const BedrockService_1 = require("../services/BedrockService");
const LLMTypes_1 = require("../types/LLMTypes");
async function runTest() {
    console.log('Initializing Bedrock Service...');
    const service = new BedrockService_1.BedrockService({
        region: 'us-west-2',
        // credentials will be pulled from defaultLLMConfig if not provided here
    });
    const inputText = "TypeScript is a strongly typed programming language that builds on JavaScript, giving you better tooling at any scale.";
    const taskType = LLMTypes_1.LLMTaskType.STORY;
    const modelId = LLMConfig_1.defaultLLMConfig.models.COHERE_COMMAND_R_PLUS;
    const temperature = 0.1;
    const maxTokens = 256;
    console.log(`Sending request to Bedrock (Task: ${taskType}, Model: ${modelId}, Temperature: ${temperature}, Max Tokens: ${maxTokens})...`);
    try {
        const response = await service.process({
            inputText: inputText,
            taskType: taskType,
            modelId: modelId,
            config: {
                temperature: temperature,
                maxTokens: maxTokens,
            },
        });
        console.log('Response received successfully:');
        console.log(JSON.stringify(response, null, 2));
    }
    catch (error) {
        console.error('Failed to call Bedrock:', error);
        if (error instanceof Error) {
            console.error('Message:', error.message);
        }
    }
}
runTest();
