import { z } from 'zod';
export declare const RestoreFolderSchema: z.ZodOptional<z.ZodObject<{
    newParentId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    newParentId?: string | null | undefined;
}, {
    newParentId?: string | null | undefined;
}>>;
export type RestoreFolderDto = z.infer<typeof RestoreFolderSchema>;
//# sourceMappingURL=RestoreFolderDto.d.ts.map