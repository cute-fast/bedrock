import { z } from 'zod';
import { PLATFORM_TYPE } from '@nrcs-monorepo/database-models';
export declare const MediaAssetObjectSchema: z.ZodObject<{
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
}>;
export declare const FacebookPlatformMetadataSchema: z.ZodObject<{
    platform: z.ZodLiteral<PLATFORM_TYPE.FACEBOOK>;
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
    platform: PLATFORM_TYPE.FACEBOOK;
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
    platform: PLATFORM_TYPE.FACEBOOK;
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
}>;
export declare const YouTubePlatformMetadataSchema: z.ZodObject<{
    platform: z.ZodLiteral<PLATFORM_TYPE.YOUTUBE>;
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
    platform: PLATFORM_TYPE.YOUTUBE;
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
    platform: PLATFORM_TYPE.YOUTUBE;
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
}>;
export type MediaAssetObjectDto = z.infer<typeof MediaAssetObjectSchema>;
export type FacebookPlatformMetadataDto = z.infer<typeof FacebookPlatformMetadataSchema>;
export type YouTubePlatformMetadataDto = z.infer<typeof YouTubePlatformMetadataSchema>;
//# sourceMappingURL=PlatformMetadataDto.d.ts.map