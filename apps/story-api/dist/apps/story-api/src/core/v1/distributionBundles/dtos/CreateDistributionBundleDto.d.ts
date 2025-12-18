import { z } from 'zod';
export declare const CreateDistributionBundleSchema: z.ZodObject<{
    title: z.ZodString;
    storyId: z.ZodString;
    destinationId: z.ZodString;
    owner: z.ZodOptional<z.ZodString>;
    approver: z.ZodOptional<z.ZodString>;
    assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
        userId: z.ZodString;
        assigneeType: z.ZodEnum<[string, ...string[]]>;
    }, "strip", z.ZodTypeAny, {
        userId: string;
        assigneeType: string;
    }, {
        userId: string;
        assigneeType: string;
    }>, "many">>;
    platformMetadata: z.ZodOptional<z.ZodDiscriminatedUnion<"platform", [z.ZodObject<{
        platform: z.ZodLiteral<import("@nrcs-monorepo/database-models").PLATFORM_TYPE.FACEBOOK>;
        video: z.ZodOptional<z.ZodObject<{
            assetId: z.ZodString;
            clipId: z.ZodString;
            type: z.ZodEnum<[string, ...string[]]>;
        }, "strip", z.ZodTypeAny, {
            type: string;
            assetId: string;
            clipId: string;
        }, {
            type: string;
            assetId: string;
            clipId: string;
        }>>;
        thumbnail: z.ZodOptional<z.ZodObject<{
            assetId: z.ZodString;
            clipId: z.ZodString;
            type: z.ZodEnum<[string, ...string[]]>;
        }, "strip", z.ZodTypeAny, {
            type: string;
            assetId: string;
            clipId: string;
        }, {
            type: string;
            assetId: string;
            clipId: string;
        }>>;
        description: z.ZodOptional<z.ZodString>;
        category: z.ZodOptional<z.ZodString>;
        hashtags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        platform: import("@nrcs-monorepo/database-models").PLATFORM_TYPE.FACEBOOK;
        description?: string | undefined;
        video?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        thumbnail?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        category?: string | undefined;
        hashtags?: string[] | undefined;
    }, {
        platform: import("@nrcs-monorepo/database-models").PLATFORM_TYPE.FACEBOOK;
        description?: string | undefined;
        video?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        thumbnail?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        category?: string | undefined;
        hashtags?: string[] | undefined;
    }>, z.ZodObject<{
        platform: z.ZodLiteral<import("@nrcs-monorepo/database-models").PLATFORM_TYPE.YOUTUBE>;
        video: z.ZodOptional<z.ZodObject<{
            assetId: z.ZodString;
            clipId: z.ZodString;
            type: z.ZodEnum<[string, ...string[]]>;
        }, "strip", z.ZodTypeAny, {
            type: string;
            assetId: string;
            clipId: string;
        }, {
            type: string;
            assetId: string;
            clipId: string;
        }>>;
        thumbnail: z.ZodOptional<z.ZodObject<{
            assetId: z.ZodString;
            clipId: z.ZodString;
            type: z.ZodEnum<[string, ...string[]]>;
        }, "strip", z.ZodTypeAny, {
            type: string;
            assetId: string;
            clipId: string;
        }, {
            type: string;
            assetId: string;
            clipId: string;
        }>>;
        description: z.ZodOptional<z.ZodString>;
        categoryId: z.ZodOptional<z.ZodString>;
        hashtags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        platform: import("@nrcs-monorepo/database-models").PLATFORM_TYPE.YOUTUBE;
        description?: string | undefined;
        video?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        thumbnail?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        hashtags?: string[] | undefined;
        categoryId?: string | undefined;
    }, {
        platform: import("@nrcs-monorepo/database-models").PLATFORM_TYPE.YOUTUBE;
        description?: string | undefined;
        video?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        thumbnail?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        hashtags?: string[] | undefined;
        categoryId?: string | undefined;
    }>]>>;
    deadline: z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
    scheduledAt: z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
}, "strip", z.ZodTypeAny, {
    storyId: string;
    title: string;
    destinationId: string;
    owner?: string | undefined;
    approver?: string | undefined;
    deadline?: Date | undefined;
    assignees?: {
        userId: string;
        assigneeType: string;
    }[] | undefined;
    platformMetadata?: {
        platform: import("@nrcs-monorepo/database-models").PLATFORM_TYPE.FACEBOOK;
        description?: string | undefined;
        video?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        thumbnail?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        category?: string | undefined;
        hashtags?: string[] | undefined;
    } | {
        platform: import("@nrcs-monorepo/database-models").PLATFORM_TYPE.YOUTUBE;
        description?: string | undefined;
        video?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        thumbnail?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        hashtags?: string[] | undefined;
        categoryId?: string | undefined;
    } | undefined;
    scheduledAt?: Date | undefined;
}, {
    storyId: string;
    title: string;
    destinationId: string;
    owner?: string | undefined;
    approver?: string | undefined;
    deadline?: string | undefined;
    assignees?: {
        userId: string;
        assigneeType: string;
    }[] | undefined;
    platformMetadata?: {
        platform: import("@nrcs-monorepo/database-models").PLATFORM_TYPE.FACEBOOK;
        description?: string | undefined;
        video?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        thumbnail?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        category?: string | undefined;
        hashtags?: string[] | undefined;
    } | {
        platform: import("@nrcs-monorepo/database-models").PLATFORM_TYPE.YOUTUBE;
        description?: string | undefined;
        video?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        thumbnail?: {
            type: string;
            assetId: string;
            clipId: string;
        } | undefined;
        hashtags?: string[] | undefined;
        categoryId?: string | undefined;
    } | undefined;
    scheduledAt?: string | undefined;
}>;
export type CreateDistributionBundleDto = z.infer<typeof CreateDistributionBundleSchema>;
//# sourceMappingURL=CreateDistributionBundleDto.d.ts.map