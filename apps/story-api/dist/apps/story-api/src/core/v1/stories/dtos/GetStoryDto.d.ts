import { z } from 'zod';
export declare const GetStorySchema: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export type GetStoryDto = z.infer<typeof GetStorySchema>;
//# sourceMappingURL=GetStoryDto.d.ts.map