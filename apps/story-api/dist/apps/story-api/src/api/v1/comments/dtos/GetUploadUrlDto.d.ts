import { z } from 'zod';
export declare const GetUploadUrlSchema: z.ZodObject<{
    filename: z.ZodString;
    contentType: z.ZodOptional<z.ZodString>;
    entityId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    entityId: string;
    filename: string;
    contentType?: string | undefined;
}, {
    entityId: string;
    filename: string;
    contentType?: string | undefined;
}>;
export type GetUploadUrlDto = z.infer<typeof GetUploadUrlSchema>;
//# sourceMappingURL=GetUploadUrlDto.d.ts.map