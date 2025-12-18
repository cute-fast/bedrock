import { z } from 'zod';
export declare const GetBroadcastBundleSchema: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export type GetBroadcastBundleDto = z.infer<typeof GetBroadcastBundleSchema>;
//# sourceMappingURL=GetBroadcastBundleDto.d.ts.map