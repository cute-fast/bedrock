import { z } from 'zod';
import { VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS, VALID_PATCH_BROADCAST_BUNDLE_PATHS } from '@nrcs-monorepo/database-models';
export declare const PatchOperationSchema: z.ZodUnion<[z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS>;
    value: z.ZodEnum<[string, ...string[]]>;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT>;
    value: z.ZodNullable<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
}, "strip", z.ZodTypeAny, {
    value: Date | null;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string | null;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE>;
    value: z.ZodNullable<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
}, "strip", z.ZodTypeAny, {
    value: Date | null;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}, {
    value: string | null;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES>;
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
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
}, {
    value: {
        userId: string;
        assigneeType: string;
    };
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS>;
    value: z.ZodObject<{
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
}, "strip", z.ZodTypeAny, {
    value: {
        type: string;
        assetId: string;
        clipId: string;
    };
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
}, {
    value: {
        type: string;
        assetId: string;
        clipId: string;
    };
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS>;
    value: z.ZodObject<{
        content: z.ZodString;
        type: z.ZodEnum<[string, ...string[]]>;
    }, "strip", z.ZodTypeAny, {
        type: string;
        content: string;
    }, {
        type: string;
        content: string;
    }>;
}, "strip", z.ZodTypeAny, {
    value: {
        type: string;
        content: string;
    };
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
}, {
    value: {
        type: string;
        content: string;
    };
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES>;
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
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
}, {
    value: {
        userId: string;
        assigneeType: string;
    };
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
}, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
}>, z.ZodObject<{
    op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE>;
    path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS>;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
}, {
    value: string;
    path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
    op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
}>]>;
export declare const PatchBroadcastBundleSchema: z.ZodObject<{
    operations: z.ZodArray<z.ZodUnion<[z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS>;
        value: z.ZodEnum<[string, ...string[]]>;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT>;
        value: z.ZodNullable<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
    }, "strip", z.ZodTypeAny, {
        value: Date | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE>;
        value: z.ZodNullable<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
    }, "strip", z.ZodTypeAny, {
        value: Date | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }, {
        value: string | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES>;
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
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    }, {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS>;
        value: z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    }, {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS>;
        value: z.ZodObject<{
            content: z.ZodString;
            type: z.ZodEnum<[string, ...string[]]>;
        }, "strip", z.ZodTypeAny, {
            type: string;
            content: string;
        }, {
            type: string;
            content: string;
        }>;
    }, "strip", z.ZodTypeAny, {
        value: {
            type: string;
            content: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    }, {
        value: {
            type: string;
            content: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES>;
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
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    }, {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    }, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    }>, z.ZodObject<{
        op: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE>;
        path: z.ZodLiteral<VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    }, {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    }>]>, "atleastone">;
}, "strip", z.ZodTypeAny, {
    operations: [{
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: Date | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: Date | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            content: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: Date | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: Date | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            content: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    })[]];
}, {
    operations: [{
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            content: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    }, ...({
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: string | null;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE;
    } | {
        value: {
            type: string;
            content: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            type: string;
            assetId: string;
            clipId: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD;
    } | {
        value: {
            userId: string;
            assigneeType: string;
        };
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    } | {
        value: string;
        path: VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS;
        op: VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE;
    })[]];
}>;
export type PatchBroadcastBundleDto = z.infer<typeof PatchBroadcastBundleSchema>;
//# sourceMappingURL=PatchBroadcastBundleDto.d.ts.map