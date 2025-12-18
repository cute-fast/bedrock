import { z } from 'zod';
export declare const CreatePitchSchema: z.ZodObject<{
    slug: z.ZodString;
    description: z.ZodString;
    approver: z.ZodString;
    status: z.ZodEnum<[string, ...string[]]>;
    mediaType: z.ZodOptional<z.ZodEnum<[string, ...string[]]>>;
    program: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    deadline: z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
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
}, "strip", z.ZodTypeAny, {
    status: string;
    slug: string;
    description: string;
    approver: string;
    mediaType?: string | undefined;
    program?: string | undefined;
    channels?: string[] | undefined;
    tags?: string[] | undefined;
    deadline?: Date | undefined;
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
    status: string;
    slug: string;
    description: string;
    approver: string;
    mediaType?: string | undefined;
    program?: string | undefined;
    channels?: string[] | undefined;
    tags?: string[] | undefined;
    deadline?: string | undefined;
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
export type CreatePitchDto = z.infer<typeof CreatePitchSchema>;
//# sourceMappingURL=CreatePitchDto.d.ts.map