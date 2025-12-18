import { z } from 'zod';
export declare const GetPitchesSchema: z.ZodObject<{
    ids: z.ZodEffects<z.ZodEffects<z.ZodOptional<z.ZodString>, string[] | undefined, string | undefined>, string[] | undefined, string | undefined>;
    status: z.ZodOptional<z.ZodEnum<[string, ...string[]]>>;
    sortBy: z.ZodOptional<z.ZodEnum<[string, ...string[]]>>;
    sortDirection: z.ZodDefault<z.ZodOptional<z.ZodEnum<[string, ...string[]]>>>;
    limit: z.ZodEffects<z.ZodDefault<z.ZodOptional<z.ZodString>>, number, string | undefined>;
    page: z.ZodEffects<z.ZodDefault<z.ZodOptional<z.ZodString>>, number, string | undefined>;
}, "strip", z.ZodTypeAny, {
    limit: number;
    sortDirection: string;
    page: number;
    status?: string | undefined;
    ids?: string[] | undefined;
    sortBy?: string | undefined;
}, {
    status?: string | undefined;
    limit?: string | undefined;
    ids?: string | undefined;
    sortBy?: string | undefined;
    sortDirection?: string | undefined;
    page?: string | undefined;
}>;
export type GetPitchesDto = z.infer<typeof GetPitchesSchema>;
//# sourceMappingURL=GetPitchesDto.d.ts.map