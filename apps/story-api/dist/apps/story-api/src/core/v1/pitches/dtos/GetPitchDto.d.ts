import { z } from 'zod';
export declare const GetPitchSchema: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export type GetPitchDto = z.infer<typeof GetPitchSchema>;
//# sourceMappingURL=GetPitchDto.d.ts.map