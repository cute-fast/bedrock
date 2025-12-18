import { z } from 'zod';
export declare const GetDistributionBundlesSchema: z.ZodObject<{
    storyId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    storyId: string;
}, {
    storyId: string;
}>;
export type GetDistributionBundlesDto = z.infer<typeof GetDistributionBundlesSchema>;
//# sourceMappingURL=GetDistributionBundlesDto.d.ts.map