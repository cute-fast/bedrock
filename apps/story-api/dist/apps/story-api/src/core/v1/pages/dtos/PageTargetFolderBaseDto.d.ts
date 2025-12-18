import { z } from 'zod';
export declare const PageTargetFolderBaseSchema: z.ZodOptional<z.ZodObject<{
    newFolderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    newFolderId?: string | null | undefined;
}, {
    newFolderId?: string | null | undefined;
}>>;
export declare const PageCloneRequestSchema: z.ZodOptional<z.ZodObject<{
    newFolderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    newFolderId?: string | null | undefined;
}, {
    newFolderId?: string | null | undefined;
}>>;
export declare const PageRestoreRequestSchema: z.ZodOptional<z.ZodObject<{
    newFolderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    newFolderId?: string | null | undefined;
}, {
    newFolderId?: string | null | undefined;
}>>;
export type ClonePageDto = z.infer<typeof PageCloneRequestSchema>;
export type RestorePageDto = z.infer<typeof PageRestoreRequestSchema>;
//# sourceMappingURL=PageTargetFolderBaseDto.d.ts.map