import { z } from 'zod';
export declare const GetFolderSchema: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export type GetFolderDto = z.infer<typeof GetFolderSchema>;
//# sourceMappingURL=GetFolderDto.d.ts.map