import { z } from 'zod';
export declare const CreateFolderSchema: z.ZodObject<{
    name: z.ZodString;
    parentId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    type: z.ZodOptional<z.ZodEnum<[string, ...string[]]>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    type?: string | undefined;
    parentId?: string | null | undefined;
}, {
    name: string;
    type?: string | undefined;
    parentId?: string | null | undefined;
}>;
export type CreateFolderDto = z.infer<typeof CreateFolderSchema>;
//# sourceMappingURL=CreateFolderDto.d.ts.map