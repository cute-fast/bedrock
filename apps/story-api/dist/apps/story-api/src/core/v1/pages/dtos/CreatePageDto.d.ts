import { z } from 'zod';
export declare const CreatePageSchema: z.ZodObject<{
    name: z.ZodString;
    content: z.ZodOptional<z.ZodString>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    links: z.ZodOptional<z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<[string, ...string[]]>;
        url: z.ZodString;
        deeplinkId: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        type: string;
        url: string;
        deeplinkId?: string | undefined;
    }, {
        type: string;
        url: string;
        deeplinkId?: string | undefined;
    }>, "many">>;
    attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<[string, ...string[]]>;
        assetId: z.ZodString;
        clipId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: string;
        assetId: string;
        clipId: string;
    }, {
        type: string;
        assetId: string;
        clipId: string;
    }>, "many">>;
    initializeNotebook: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name: string;
    tags?: string[] | undefined;
    links?: {
        type: string;
        url: string;
        deeplinkId?: string | undefined;
    }[] | undefined;
    attachments?: {
        type: string;
        assetId: string;
        clipId: string;
    }[] | undefined;
    content?: string | undefined;
    folderId?: string | null | undefined;
    initializeNotebook?: boolean | undefined;
}, {
    name: string;
    tags?: string[] | undefined;
    links?: {
        type: string;
        url: string;
        deeplinkId?: string | undefined;
    }[] | undefined;
    attachments?: {
        type: string;
        assetId: string;
        clipId: string;
    }[] | undefined;
    content?: string | undefined;
    folderId?: string | null | undefined;
    initializeNotebook?: boolean | undefined;
}>;
export type CreatePageDto = z.infer<typeof CreatePageSchema>;
//# sourceMappingURL=CreatePageDto.d.ts.map