import { z } from 'zod';
export declare const CreateStorySchema: z.ZodObject<{
    slug: z.ZodString;
    description: z.ZodString;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    approver: z.ZodOptional<z.ZodString>;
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
    related: z.ZodOptional<z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<[string, ...string[]]>;
        relatedId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: string;
        relatedId: string;
    }, {
        type: string;
        relatedId: string;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    slug: string;
    description: string;
    approver?: string | undefined;
    tags?: string[] | undefined;
    links?: {
        type: string;
        url: string;
        deeplinkId?: string | undefined;
    }[] | undefined;
    related?: {
        type: string;
        relatedId: string;
    }[] | undefined;
    attachments?: {
        type: string;
        assetId: string;
        clipId: string;
    }[] | undefined;
}, {
    slug: string;
    description: string;
    approver?: string | undefined;
    tags?: string[] | undefined;
    links?: {
        type: string;
        url: string;
        deeplinkId?: string | undefined;
    }[] | undefined;
    related?: {
        type: string;
        relatedId: string;
    }[] | undefined;
    attachments?: {
        type: string;
        assetId: string;
        clipId: string;
    }[] | undefined;
}>;
export type CreateStoryDto = z.infer<typeof CreateStorySchema>;
//# sourceMappingURL=CreateStoryDto.d.ts.map