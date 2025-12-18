import { z } from 'zod';
export declare const SummarizeRequestSchema: z.ZodObject<{
    inputText: z.ZodEffects<z.ZodString, string, string>;
}, "strip", z.ZodTypeAny, {
    inputText: string;
}, {
    inputText: string;
}>;
export type SummarizeRequestDto = z.infer<typeof SummarizeRequestSchema>;
export declare const StoryRequestSchema: z.ZodObject<{
    inputText: z.ZodEffects<z.ZodString, string, string>;
}, "strip", z.ZodTypeAny, {
    inputText: string;
}, {
    inputText: string;
}>;
export type StoryRequestDto = z.infer<typeof StoryRequestSchema>;
export declare const TagsRequestSchema: z.ZodObject<{
    inputText: z.ZodEffects<z.ZodString, string, string>;
}, "strip", z.ZodTypeAny, {
    inputText: string;
}, {
    inputText: string;
}>;
export type TagsRequestDto = z.infer<typeof TagsRequestSchema>;
//# sourceMappingURL=AiRequestDto.d.ts.map