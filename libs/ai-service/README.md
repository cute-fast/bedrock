# @nrcs-monorepo/ai-service

This library provides an AI abstraction layer for interacting with LLM providers (specifically AWS Bedrock). It handles authentication, request formatting, and response parsing for various task types.

## Installation

This library is part of the NRCS monorepo workspace. To use it in an application:

1. Add the dependency to your application's `package.json`:
   ```json
   "dependencies": {
     "@nrcs-monorepo/ai-service": "workspace:*"
   }
   ```

## Usage

### 1. Default Initialization

The simplest way to use the service is with the pre-configured default service. This will use credentials and settings defined in `LLMConfig.ts` (or environment variables).

```typescript
import { defaultBedrockService } from '@nrcs-monorepo/ai-service';

// Uses default config (us-east-1, default credentials)
const aiService = defaultBedrockService;
```

### 2. Custom Initialization

You can override credentials or region during initialization. Note that `us-east-1` is the recommended region as it supports both Mistral and Cohere models.

```typescript
import { BedrockService } from '@nrcs-monorepo/ai-service';

const aiService = new BedrockService({
  region: 'us-east-1',
  credentials: {
    accessKeyId: 'YOUR_ACCESS_KEY',
    secretAccessKey: 'YOUR_SECRET_KEY'
  }
});
```

### 3. Processing Requests

Use the `process` method to send requests to the LLM. Model selection and inference parameters are controlled by server configuration (environment variables), not the request body.

```typescript
import { LLMTaskType } from '@nrcs-monorepo/ai-service';

const response = await aiService.process({
  inputText: "This is your test",
  taskType: LLMTaskType.SUMMARIZE,
});

console.log(response.data);
```

## Configuration Defaults

The service comes with sane defaults configured in `src/config/LLMConfig.ts`. You can override these via environment variables. **Model selection and inference parameters are controlled by server configuration only and cannot be specified in the request body.**

| Parameter | Default Value | Environment Variable | Description |
|-----------|---------------|----------------------|-------------|
| **Region** | `us-east-1` | `AWS_REGION` | AWS Region for Bedrock. (`us-east-1` is supported by both Mistral and Cohere). |
| **Summarize Model** | `cohere.command-r-plus-v1:0` | `LLM_SUMMARIZE_MODEL` | Model ID for SUMMARIZE task type. Must be a valid `LLMModelId` enum value. |
| **Story Model** | `mistral.mistral-large-2402-v1:0` | `LLM_STORY_MODEL` | Model ID for GENERATE_STORY task type. Must be a valid `LLMModelId` enum value. |
| **Tags Model** | `cohere.command-r-v1:0` | `LLM_TAGS_MODEL` | Model ID for EXTRACT_TAGS task type. Must be a valid `LLMModelId` enum value. |
| **Temperature** | `0.1` | `LLM_DEFAULT_TEMPERATURE` | Creativity (0.0 - 1.0). Applied to all tasks. Higher values increase cost, so set small. |
| **Max Tokens** | `512` | `LLM_MAX_TOKENS_PER_RESPONSE` | Maximum response length. Applied to all tasks. Higher values increase cost, so set small. |
| **Summarize System Prompt** | See code | `LLM_SUMMARIZE_SYSTEM_PROMPT` | Custom system prompt for SUMMARIZE task type. |
| **Story System Prompt** | See code | `LLM_STORY_SYSTEM_PROMPT` | Custom system prompt for GENERATE_STORY task type. |
| **Tags System Prompt** | See code | `LLM_TAGS_SYSTEM_PROMPT` | Custom system prompt for EXTRACT_TAGS task type. |
| **Guardrails Content Safety** | See code | `LLM_GUARDRAILS_CONTENT_SAFETY` | Custom content safety instructions for all tasks. |

**Supported Task Types:**
- `SUMMARIZE`: Extracts a summary from text. Default model: `cohere.command-r-plus-v1:0`
- `GENERATE_STORY`: Generates a creative story with title and content. Default model: `mistral.mistral-large-2402-v1:0`
- `EXTRACT_TAGS`: Extracts keywords/tags. Default model: `cohere.command-r-v1:0`

**Model Selection:**
Each task type has its own model configuration. The model used for a task is determined by:
1. The task-specific environment variable (e.g., `LLM_SUMMARIZE_MODEL` for SUMMARIZE)
2. If not set, the task-specific default model (see above)

Model selection is controlled by server configuration only and cannot be overridden per-request.

