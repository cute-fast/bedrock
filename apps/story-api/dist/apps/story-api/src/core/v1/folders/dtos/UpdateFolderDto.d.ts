import { z } from 'zod';
export declare const PatchOperationSchema: z.ZodDiscriminatedUnion<"path", [z.ZodDiscriminatedUnionOption<"path">, ...z.ZodDiscriminatedUnionOption<"path">[]]>;
export declare const UpdateFolderSchema: z.ZodObject<{
    operations: z.ZodEffects<z.ZodArray<z.ZodType<any, z.ZodTypeDef, any>, "atleastone">, [any, ...any[]], [any, ...any[]]>;
}, "strip", z.ZodTypeAny, {
    operations: [any, ...any[]];
}, {
    operations: [any, ...any[]];
}>;
export type UpdateFolderDto = z.infer<typeof UpdateFolderSchema>;
//# sourceMappingURL=UpdateFolderDto.d.ts.map