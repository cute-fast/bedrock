import { z } from 'zod';
export declare const SetUploadFolderSchema: z.ZodObject<{
    fileType: z.ZodEnum<[string, ...string[]]>;
    fileContextResourceType: z.ZodOptional<z.ZodEnum<[string, ...string[]]>>;
    fileContextResourceId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    fileType: string;
    fileContextResourceType?: string | undefined;
    fileContextResourceId?: string | undefined;
}, {
    fileType: string;
    fileContextResourceType?: string | undefined;
    fileContextResourceId?: string | undefined;
}>;
export type SetUploadFolderDto = z.infer<typeof SetUploadFolderSchema>;
//# sourceMappingURL=SetUploadFolderDto.d.ts.map