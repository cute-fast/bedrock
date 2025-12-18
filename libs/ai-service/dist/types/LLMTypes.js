"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LLMModelId = exports.LLMTaskType = void 0;
var LLMTaskType;
(function (LLMTaskType) {
    LLMTaskType["SUMMARIZE"] = "SUMMARIZE";
    LLMTaskType["GENERATE_STORY"] = "GENERATE_STORY";
    LLMTaskType["EXTRACT_TAGS"] = "EXTRACT_TAGS";
})(LLMTaskType || (exports.LLMTaskType = LLMTaskType = {}));
var LLMModelId;
(function (LLMModelId) {
    LLMModelId["MISTRAL_LARGE"] = "mistral.mistral-large-2402-v1:0";
    LLMModelId["COHERE_COMMAND_R"] = "cohere.command-r-v1:0";
    LLMModelId["COHERE_COMMAND_R_PLUS"] = "cohere.command-r-plus-v1:0";
})(LLMModelId || (exports.LLMModelId = LLMModelId = {}));
