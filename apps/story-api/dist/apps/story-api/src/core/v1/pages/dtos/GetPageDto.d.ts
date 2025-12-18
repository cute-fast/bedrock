import { z } from 'zod';
export declare const GetPageSchema: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export type GetPageDto = z.infer<typeof GetPageSchema>;
//# sourceMappingURL=GetPageDto.d.ts.map