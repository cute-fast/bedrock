import { z } from 'zod';
export declare const GetDistributionBundleSchema: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export type GetDistributionBundleDto = z.infer<typeof GetDistributionBundleSchema>;
//# sourceMappingURL=GetDistributionBundleDto.d.ts.map