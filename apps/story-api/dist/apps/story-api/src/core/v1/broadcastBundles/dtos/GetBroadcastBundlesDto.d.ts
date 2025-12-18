import { z } from 'zod';
export declare const GetBroadcastBundlesSchema: z.ZodObject<{
    storyId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    storyId: string;
}, {
    storyId: string;
}>;
export type GetBroadcastBundlesDto = z.infer<typeof GetBroadcastBundlesSchema>;
//# sourceMappingURL=GetBroadcastBundlesDto.d.ts.map