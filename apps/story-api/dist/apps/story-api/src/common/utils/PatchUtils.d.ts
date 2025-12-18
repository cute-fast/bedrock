import { z, ZodSchema } from 'zod';
export declare function createPatchOperations(operationSchemas: [
    z.ZodDiscriminatedUnionOption<'path'>,
    ...z.ZodDiscriminatedUnionOption<'path'>[]
]): z.ZodDiscriminatedUnion<"path", [z.ZodDiscriminatedUnionOption<"path">, ...z.ZodDiscriminatedUnionOption<"path">[]]>;
export declare function createPatchSchema(operationsSchema: ZodSchema): z.ZodObject<{
    operations: z.ZodEffects<z.ZodArray<z.ZodType<any, z.ZodTypeDef, any>, "atleastone">, [any, ...any[]], [any, ...any[]]>;
}, "strip", z.ZodTypeAny, {
    operations: [any, ...any[]];
}, {
    operations: [any, ...any[]];
}>;
export type PatchSchema = ReturnType<typeof createPatchSchema>;
export type PatchOperationDto = z.infer<ReturnType<typeof createPatchOperations>>;
//# sourceMappingURL=PatchUtils.d.ts.map