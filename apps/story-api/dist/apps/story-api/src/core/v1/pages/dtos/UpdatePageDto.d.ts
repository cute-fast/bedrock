import { z } from 'zod';
import { VALID_PATCH_PAGE_OPERATIONS, VALID_PATCH_PAGE_PATHS } from '../utils/PageUtils';
export declare const PatchOperationSchema: z.ZodUnion<[z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.NAME>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PAGE_PATHS.NAME;
    op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_PAGE_PATHS.NAME;
    op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.CONTENT>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PAGE_PATHS.CONTENT;
    op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_PAGE_PATHS.CONTENT;
    op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.FOLDER_ID>;
    value: z.ZodNullable<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    value: string | null;
    path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
    op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
}, {
    value: string | null;
    path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
    op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.TAGS>;
    value: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    value: string[];
    path: VALID_PATCH_PAGE_PATHS.TAGS;
    op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
}, {
    value: string[];
    path: VALID_PATCH_PAGE_PATHS.TAGS;
    op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.SHARED_WITH>;
    value: z.ZodArray<z.ZodObject<{
        userId: z.ZodString;
        sharedAt: z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
    }, "strip", z.ZodTypeAny, {
        userId: string;
        sharedAt?: Date | undefined;
    }, {
        userId: string;
        sharedAt?: string | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    value: {
        userId: string;
        sharedAt?: Date | undefined;
    }[];
    path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
    op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
}, {
    value: {
        userId: string;
        sharedAt?: string | undefined;
    }[];
    path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
    op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.LINKS>;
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
    path: VALID_PATCH_PAGE_PATHS.LINKS;
    op: VALID_PATCH_PAGE_OPERATIONS.ADD;
}, {
    value: {
        type: string;
        url: string;
        deeplinkId?: string | undefined;
    };
    path: VALID_PATCH_PAGE_PATHS.LINKS;
    op: VALID_PATCH_PAGE_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.ATTACHMENTS>;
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
    path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
    op: VALID_PATCH_PAGE_OPERATIONS.ADD;
}, {
    value: {
        type: string;
        assetId: string;
        clipId: string;
    };
    path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
    op: VALID_PATCH_PAGE_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.LINKS>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PAGE_PATHS.LINKS;
    op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
}, {
    value: string;
    path: VALID_PATCH_PAGE_PATHS.LINKS;
    op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.ATTACHMENTS>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
    op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
}, {
    value: string;
    path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
    op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
}>]>;
export declare const UpdatePageSchema: z.ZodObject<{
    operations: z.ZodEffects<z.ZodArray<z.ZodUnion<[z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.NAME>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.NAME;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.NAME;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.CONTENT>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.CONTENT;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.CONTENT;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.FOLDER_ID>;
        value: z.ZodNullable<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        value: string | null;
        path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    }, {
        value: string | null;
        path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.TAGS>;
        value: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        value: string[];
        path: VALID_PATCH_PAGE_PATHS.TAGS;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    }, {
        value: string[];
        path: VALID_PATCH_PAGE_PATHS.TAGS;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.SHARED_WITH>;
        value: z.ZodArray<z.ZodObject<{
            userId: z.ZodString;
            sharedAt: z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
        }, "strip", z.ZodTypeAny, {
            userId: string;
            sharedAt?: Date | undefined;
        }, {
            userId: string;
            sharedAt?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        value: {
            userId: string;
            sharedAt?: Date | undefined;
        }[];
        path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    }, {
        value: {
            userId: string;
            sharedAt?: string | undefined;
        }[];
        path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.LINKS>;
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
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    }, {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.ATTACHMENTS>;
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
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    }, {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.LINKS>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    }, {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PAGE_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_PAGE_PATHS.ATTACHMENTS>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    }, {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    }>]>, "atleastone">, [{
        value: string;
        path: VALID_PATCH_PAGE_PATHS.NAME;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.CONTENT;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PAGE_PATHS.TAGS;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            userId: string;
            sharedAt?: Date | undefined;
        }[];
        path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_PAGE_PATHS.NAME;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.CONTENT;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PAGE_PATHS.TAGS;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            userId: string;
            sharedAt?: Date | undefined;
        }[];
        path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    })[]], [{
        value: string;
        path: VALID_PATCH_PAGE_PATHS.NAME;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.CONTENT;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PAGE_PATHS.TAGS;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            userId: string;
            sharedAt?: string | undefined;
        }[];
        path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_PAGE_PATHS.NAME;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.CONTENT;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PAGE_PATHS.TAGS;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            userId: string;
            sharedAt?: string | undefined;
        }[];
        path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    })[]]>;
}, "strip", z.ZodTypeAny, {
    operations: [{
        value: string;
        path: VALID_PATCH_PAGE_PATHS.NAME;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.CONTENT;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PAGE_PATHS.TAGS;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            userId: string;
            sharedAt?: Date | undefined;
        }[];
        path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_PAGE_PATHS.NAME;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.CONTENT;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PAGE_PATHS.TAGS;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            userId: string;
            sharedAt?: Date | undefined;
        }[];
        path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    })[]];
}, {
    operations: [{
        value: string;
        path: VALID_PATCH_PAGE_PATHS.NAME;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.CONTENT;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PAGE_PATHS.TAGS;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            userId: string;
            sharedAt?: string | undefined;
        }[];
        path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_PAGE_PATHS.NAME;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.CONTENT;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_PAGE_PATHS.FOLDER_ID;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PAGE_PATHS.TAGS;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            userId: string;
            sharedAt?: string | undefined;
        }[];
        path: VALID_PATCH_PAGE_PATHS.SHARED_WITH;
        op: VALID_PATCH_PAGE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.LINKS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PAGE_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PAGE_OPERATIONS.REMOVE;
    })[]];
}>;
export type UpdatePageDto = z.infer<typeof UpdatePageSchema>;
//# sourceMappingURL=UpdatePageDto.d.ts.map