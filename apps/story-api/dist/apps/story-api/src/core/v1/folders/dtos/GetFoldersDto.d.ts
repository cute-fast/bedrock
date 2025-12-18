import { z } from 'zod';
export declare const GetFoldersSchema: z.ZodObject<{
    parentId: z.ZodOptional<z.ZodString>;
    expand: z.ZodOptional<z.ZodLiteral<"all">>;
    archived: z.ZodOptional<z.ZodEffects<z.ZodEnum<["true", "false"]>, boolean, "true" | "false">>;
}, "strip", z.ZodTypeAny, {
    archived?: boolean | undefined;
    parentId?: string | undefined;
    expand?: "all" | undefined;
}, {
    archived?: "true" | "false" | undefined;
    parentId?: string | undefined;
    expand?: "all" | undefined;
}>;
export type GetFoldersDto = z.infer<typeof GetFoldersSchema>;
//# sourceMappingURL=GetFoldersDto.d.ts.map