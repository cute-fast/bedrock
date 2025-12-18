import { z } from 'zod';
import { VALID_PATCH_STORY_OPERATIONS, VALID_PATCH_STORY_PATHS } from '@nrcs-monorepo/database-models';
declare const PatchOperationSchema: z.ZodUnion<[z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.SLUG>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.SLUG;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.SLUG;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.DESCRIPTION>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.DESCRIPTION;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.DESCRIPTION;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.TAGS>;
    value: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    value: string[];
    path: VALID_PATCH_STORY_PATHS.TAGS;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}, {
    value: string[];
    path: VALID_PATCH_STORY_PATHS.TAGS;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.APPROVER>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.APPROVER;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.APPROVER;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.STATUS>;
    value: z.ZodEnum<[string, ...string[]]>;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.STATUS;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.STATUS;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.CREATOR>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.CREATOR;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.CREATOR;
    op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.LINKS>;
    value: z.ZodObject<{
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
    }>;
}, "strip", z.ZodTypeAny, {
    value: {
        type: string;
        url: string;
        deeplinkId?: string | undefined;
    };
    path: VALID_PATCH_STORY_PATHS.LINKS;
    op: VALID_PATCH_STORY_OPERATIONS.ADD;
}, {
    value: {
        type: string;
        url: string;
        deeplinkId?: string | undefined;
    };
    path: VALID_PATCH_STORY_PATHS.LINKS;
    op: VALID_PATCH_STORY_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.ATTACHMENTS>;
    value: z.ZodObject<{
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
    }>;
}, "strip", z.ZodTypeAny, {
    value: {
        type: string;
        assetId: string;
        clipId: string;
    };
    path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
    op: VALID_PATCH_STORY_OPERATIONS.ADD;
}, {
    value: {
        type: string;
        assetId: string;
        clipId: string;
    };
    path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
    op: VALID_PATCH_STORY_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.LINKS>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.LINKS;
    op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
}, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.LINKS;
    op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.ATTACHMENTS>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
    op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
}, {
    value: string;
    path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
    op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
}>]>;
export declare const PatchStorySchema: z.ZodObject<{
    operations: z.ZodArray<z.ZodUnion<[z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.SLUG>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.SLUG;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.SLUG;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.DESCRIPTION>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.DESCRIPTION;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.DESCRIPTION;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.TAGS>;
        value: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        value: string[];
        path: VALID_PATCH_STORY_PATHS.TAGS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }, {
        value: string[];
        path: VALID_PATCH_STORY_PATHS.TAGS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.APPROVER>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.APPROVER;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.APPROVER;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.STATUS>;
        value: z.ZodEnum<[string, ...string[]]>;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.STATUS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.STATUS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.CREATOR>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.CREATOR;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.CREATOR;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.LINKS>;
        value: z.ZodObject<{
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
        }>;
    }, "strip", z.ZodTypeAny, {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    }, {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.ATTACHMENTS>;
        value: z.ZodObject<{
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
        }>;
    }, "strip", z.ZodTypeAny, {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    }, {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.LINKS>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    }, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_STORY_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_STORY_PATHS.ATTACHMENTS>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    }, {
        value: string;
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    }>]>, "atleastone">;
}, "strip", z.ZodTypeAny, {
    operations: [{
        value: string;
        path: VALID_PATCH_STORY_PATHS.SLUG;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.DESCRIPTION;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_STORY_PATHS.TAGS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.APPROVER;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.STATUS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.CREATOR;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_STORY_PATHS.SLUG;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.DESCRIPTION;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_STORY_PATHS.TAGS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.APPROVER;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.STATUS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.CREATOR;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    })[]];
}, {
    operations: [{
        value: string;
        path: VALID_PATCH_STORY_PATHS.SLUG;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.DESCRIPTION;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_STORY_PATHS.TAGS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.APPROVER;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.STATUS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.CREATOR;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_STORY_PATHS.SLUG;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.DESCRIPTION;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_STORY_PATHS.TAGS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.APPROVER;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.STATUS;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.CREATOR;
        op: VALID_PATCH_STORY_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.LINKS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_STORY_PATHS.ATTACHMENTS;
        op: VALID_PATCH_STORY_OPERATIONS.REMOVE;
    })[]];
}>;
export type PatchStoryDto = z.infer<typeof PatchStorySchema>;
export type PatchStoryOperation = z.infer<typeof PatchOperationSchema>;
export {};
//# sourceMappingURL=PatchStoryDto.d.ts.map