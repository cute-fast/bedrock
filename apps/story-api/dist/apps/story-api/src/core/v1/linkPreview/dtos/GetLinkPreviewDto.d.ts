import { z } from 'zod';
export declare const GetLinkPreviewSchema: z.ZodObject<{
    urls: z.ZodEffects<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodString, "many">]>, string[], string | string[]>;
}, "strip", z.ZodTypeAny, {
    urls: string[];
}, {
    urls: string | string[];
}>;
export type GetLinkPreviewDto = z.infer<typeof GetLinkPreviewSchema>;
//# sourceMappingURL=GetLinkPreviewDto.d.ts.map