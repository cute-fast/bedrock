import { z } from 'zod';
import { VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS, VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS } from '@nrcs-monorepo/database-models';
export declare const PatchOperationSchema: z.ZodUnion<[z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE>;
    value: z.ZodNullable<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
}, "strip", z.ZodTypeAny, {
    value: Date | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT>;
    value: z.ZodNullable<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
}, "strip", z.ZodTypeAny, {
    value: Date | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS>;
    value: z.ZodEnum<[string, ...string[]]>;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA>;
    value: z.ZodNullable<z.ZodDiscriminatedUnion<"platform", [z.ZodObject<{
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
}, "strip", z.ZodTypeAny, {
    value: {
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
    } | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: {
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
    } | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION>;
    value: z.ZodNullable<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    value: string | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO>;
    value: z.ZodNullable<z.ZodObject<{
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
}, "strip", z.ZodTypeAny, {
    value: {
        type: string;
        assetId: string;
        clipId: string;
    } | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: {
        type: string;
        assetId: string;
        clipId: string;
    } | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL>;
    value: z.ZodNullable<z.ZodObject<{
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
}, "strip", z.ZodTypeAny, {
    value: {
        type: string;
        assetId: string;
        clipId: string;
    } | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: {
        type: string;
        assetId: string;
        clipId: string;
    } | null;
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY>;
    value: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    value?: string | undefined;
}, {
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    value?: string | undefined;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID>;
    value: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    value?: string | undefined;
}, {
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    value?: string | undefined;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS>;
    value: z.ZodArray<z.ZodString, "atleastone">;
}, "strip", z.ZodTypeAny, {
    value: [string, ...string[]];
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
}, {
    value: [string, ...string[]];
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS>;
    value: z.ZodArray<z.ZodString, "atleastone">;
}, "strip", z.ZodTypeAny, {
    value: [string, ...string[]];
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
}, {
    value: [string, ...string[]];
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES>;
    value: z.ZodObject<{
        userId: z.ZodString;
        assigneeType: z.ZodEnum<[string, ...string[]]>;
    }, "strip", z.ZodTypeAny, {
        userId: string;
        assigneeType: string;
    }, {
        userId: string;
        assigneeType: string;
    }>;
}, "strip", z.ZodTypeAny, {
    value: {
        userId: string;
        assigneeType: string;
    };
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
}, {
    value: {
        userId: string;
        assigneeType: string;
    };
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES>;
    value: z.ZodObject<{
        userId: z.ZodString;
        assigneeType: z.ZodEnum<[string, ...string[]]>;
    }, "strip", z.ZodTypeAny, {
        userId: string;
        assigneeType: string;
    }, {
        userId: string;
        assigneeType: string;
    }>;
}, "strip", z.ZodTypeAny, {
    value: {
        userId: string;
        assigneeType: string;
    };
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
}, {
    value: {
        userId: string;
        assigneeType: string;
    };
    path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
    op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
}>]>;
export declare const PatchDistributionBundleSchema: z.ZodObject<{
    operations: z.ZodArray<z.ZodUnion<[z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE>;
        value: z.ZodNullable<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
    }, "strip", z.ZodTypeAny, {
        value: Date | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT>;
        value: z.ZodNullable<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
    }, "strip", z.ZodTypeAny, {
        value: Date | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS>;
        value: z.ZodEnum<[string, ...string[]]>;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA>;
        value: z.ZodNullable<z.ZodDiscriminatedUnion<"platform", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        value: {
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
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: {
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
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION>;
        value: z.ZodNullable<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO>;
        value: z.ZodNullable<z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL>;
        value: z.ZodNullable<z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY>;
        value: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    }, {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID>;
        value: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    }, {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS>;
        value: z.ZodArray<z.ZodString, "atleastone">;
    }, "strip", z.ZodTypeAny, {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    }, {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS>;
        value: z.ZodArray<z.ZodString, "atleastone">;
    }, "strip", z.ZodTypeAny, {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    }, {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES>;
        value: z.ZodObject<{
            userId: z.ZodString;
            assigneeType: z.ZodEnum<[string, ...string[]]>;
        }, "strip", z.ZodTypeAny, {
            userId: string;
            assigneeType: string;
        }, {
            userId: string;
            assigneeType: string;
        }>;
    }, "strip", z.ZodTypeAny, {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    }, {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES>;
        value: z.ZodObject<{
            userId: z.ZodString;
            assigneeType: z.ZodEnum<[string, ...string[]]>;
        }, "strip", z.ZodTypeAny, {
            userId: string;
            assigneeType: string;
        }, {
            userId: string;
            assigneeType: string;
        }>;
    }, "strip", z.ZodTypeAny, {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    }, {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    }>]>, "atleastone">;
}, "strip", z.ZodTypeAny, {
    operations: [{
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: Date | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: Date | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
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
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    } | {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    } | {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    } | {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: Date | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: Date | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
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
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    } | {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    } | {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    } | {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    })[]];
}, {
    operations: [{
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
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
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    } | {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    } | {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    } | {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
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
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        } | null;
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
    } | {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    } | {
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE;
        value?: string | undefined;
    } | {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    } | {
        value: [string, ...string[]];
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE;
    })[]];
}>;
export type PatchDistributionBundleDto = z.infer<typeof PatchDistributionBundleSchema>;
//# sourceMappingURL=PatchDistributionBundleDto.d.ts.map