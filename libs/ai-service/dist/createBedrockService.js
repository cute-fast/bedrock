"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultBedrockService = void 0;
const BedrockService_1 = require("./services/BedrockService");
const LLMConfig_1 = require("./config/LLMConfig");
const logger_1 = require("@nrcs-monorepo/logger");
function createBedrockService() {
    const config = {
        region: LLMConfig_1.defaultLLMConfig.region,
    };
    return new BedrockService_1.BedrockService(config, (0, logger_1.createDefaultLogger)());
}
exports.defaultBedrockService = createBedrockService();
