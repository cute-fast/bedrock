import { z } from 'zod';
import { VALID_PATCH_PITCH_OPERATIONS, VALID_PATCH_PITCH_PATHS } from '@nrcs-monorepo/database-models';
export declare const PatchOperationSchema: z.ZodUnion<[z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.SLUG>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.SLUG;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.SLUG;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.DESCRIPTION>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.DESCRIPTION;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.DESCRIPTION;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.TAGS>;
    value: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    value: string[];
    path: VALID_PATCH_PITCH_PATHS.TAGS;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}, {
    value: string[];
    path: VALID_PATCH_PITCH_PATHS.TAGS;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.CHANNELS>;
    value: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    value: string[];
    path: VALID_PATCH_PITCH_PATHS.CHANNELS;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}, {
    value: string[];
    path: VALID_PATCH_PITCH_PATHS.CHANNELS;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.MEDIA_TYPES>;
    value: z.ZodEnum<[string, ...string[]]>;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.MEDIA_TYPES;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.MEDIA_TYPES;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.PROGRAM>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.PROGRAM;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.PROGRAM;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.APPROVER>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.APPROVER;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.APPROVER;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.DEADLINE>;
    value: z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>;
}, "strip", z.ZodTypeAny, {
    value: Date;
    path: VALID_PATCH_PITCH_PATHS.DEADLINE;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.DEADLINE;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.STATUS>;
    value: z.ZodEnum<[string, ...string[]]>;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.STATUS;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.STATUS;
    op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.LINKS>;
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
    path: VALID_PATCH_PITCH_PATHS.LINKS;
    op: VALID_PATCH_PITCH_OPERATIONS.ADD;
}, {
    value: {
        type: string;
        url: string;
        deeplinkId?: string | undefined;
    };
    path: VALID_PATCH_PITCH_PATHS.LINKS;
    op: VALID_PATCH_PITCH_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.ATTACHMENTS>;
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
    path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
    op: VALID_PATCH_PITCH_OPERATIONS.ADD;
}, {
    value: {
        type: string;
        assetId: string;
        clipId: string;
    };
    path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
    op: VALID_PATCH_PITCH_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.DECISIONS>;
    value: z.ZodObject<{
        type: z.ZodEnum<[string, ...string[]]>;
        comment: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        type: string;
        comment?: string | undefined;
    }, {
        type: string;
        comment?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    value: {
        type: string;
        comment?: string | undefined;
    };
    path: VALID_PATCH_PITCH_PATHS.DECISIONS;
    op: VALID_PATCH_PITCH_OPERATIONS.ADD;
}, {
    value: {
        type: string;
        comment?: string | undefined;
    };
    path: VALID_PATCH_PITCH_PATHS.DECISIONS;
    op: VALID_PATCH_PITCH_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.LINKS>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.LINKS;
    op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
}, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.LINKS;
    op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.ATTACHMENTS>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
    op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
}, {
    value: string;
    path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
    op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
}>]>;
export declare const PatchPitchSchema: z.ZodObject<{
    operations: z.ZodArray<z.ZodUnion<[z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.SLUG>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.SLUG;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.SLUG;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.DESCRIPTION>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.DESCRIPTION;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.DESCRIPTION;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.TAGS>;
        value: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.TAGS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }, {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.TAGS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.CHANNELS>;
        value: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.CHANNELS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }, {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.CHANNELS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.MEDIA_TYPES>;
        value: z.ZodEnum<[string, ...string[]]>;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.MEDIA_TYPES;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.MEDIA_TYPES;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.PROGRAM>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.PROGRAM;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.PROGRAM;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.APPROVER>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.APPROVER;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.APPROVER;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.DEADLINE>;
        value: z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>;
    }, "strip", z.ZodTypeAny, {
        value: Date;
        path: VALID_PATCH_PITCH_PATHS.DEADLINE;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.DEADLINE;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.STATUS>;
        value: z.ZodEnum<[string, ...string[]]>;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.STATUS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.STATUS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.LINKS>;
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
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    }, {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.ATTACHMENTS>;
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
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    }, {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.DECISIONS>;
        value: z.ZodObject<{
            type: z.ZodEnum<[string, ...string[]]>;
            comment: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            type: string;
            comment?: string | undefined;
        }, {
            type: string;
            comment?: string | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        value: {
            type: string;
            comment?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.DECISIONS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    }, {
        value: {
            type: string;
            comment?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.DECISIONS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.LINKS>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    }, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_PITCH_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_PITCH_PATHS.ATTACHMENTS>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    }, {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    }>]>, "atleastone">;
}, "strip", z.ZodTypeAny, {
    operations: [{
        value: string;
        path: VALID_PATCH_PITCH_PATHS.SLUG;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.DESCRIPTION;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.TAGS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.CHANNELS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.MEDIA_TYPES;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.PROGRAM;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.APPROVER;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: Date;
        path: VALID_PATCH_PITCH_PATHS.DEADLINE;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.STATUS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            comment?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.DECISIONS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_PITCH_PATHS.SLUG;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.DESCRIPTION;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.TAGS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.CHANNELS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.MEDIA_TYPES;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.PROGRAM;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.APPROVER;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: Date;
        path: VALID_PATCH_PITCH_PATHS.DEADLINE;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.STATUS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            comment?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.DECISIONS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    })[]];
}, {
    operations: [{
        value: string;
        path: VALID_PATCH_PITCH_PATHS.SLUG;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.DESCRIPTION;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.TAGS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.CHANNELS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.MEDIA_TYPES;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.PROGRAM;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.APPROVER;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.DEADLINE;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.STATUS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            comment?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.DECISIONS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_PITCH_PATHS.SLUG;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.DESCRIPTION;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.TAGS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string[];
        path: VALID_PATCH_PITCH_PATHS.CHANNELS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.MEDIA_TYPES;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.PROGRAM;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.APPROVER;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.DEADLINE;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.STATUS;
        op: VALID_PATCH_PITCH_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            url: string;
            deeplinkId?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            comment?: string | undefined;
        };
        path: VALID_PATCH_PITCH_PATHS.DECISIONS;
        op: VALID_PATCH_PITCH_OPERATIONS.ADD;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.LINKS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_PITCH_PATHS.ATTACHMENTS;
        op: VALID_PATCH_PITCH_OPERATIONS.REMOVE;
    })[]];
}>;
export type PatchPitchDto = z.infer<typeof PatchPitchSchema>;
//# sourceMappingURL=PatchPitchDto.d.ts.map