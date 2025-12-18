import { z } from 'zod';

// Base schema for AI requests
const BaseAiRequestSchema = z.object({
  inputText: z
    .string()
    .min(Number(process.env.LLM_MIN_INPUT_TEXT_LENGTH) || 5, `Input text is too short, minimum length is ${Number(process.env.LLM_MIN_INPUT_TEXT_LENGTH) || 5} characters`)
    .max(Number(process.env.LLM_MAX_INPUT_TEXT_LENGTH) || 1000, `Input text is too long, maximum length is ${Number(process.env.LLM_MAX_INPUT_TEXT_LENGTH) || 1000} characters`)
    .transform((val: string) => val.trim()), // Trim whitespace during validation
});

export const SummarizeRequestSchema = BaseAiRequestSchema;
export type SummarizeRequestDto = z.infer<typeof SummarizeRequestSchema>;

export const StoryRequestSchema = BaseAiRequestSchema;
export type StoryRequestDto = z.infer<typeof StoryRequestSchema>;

export const TagsRequestSchema = BaseAiRequestSchema;
export type TagsRequestDto = z.infer<typeof TagsRequestSchema>;
