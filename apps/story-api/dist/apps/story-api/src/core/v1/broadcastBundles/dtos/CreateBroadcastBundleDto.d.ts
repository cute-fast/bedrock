import { z } from 'zod';
export declare const CreateBroadcastBundleSchema: z.ZodObject<{
    title: z.ZodString;
    storyId: z.ZodString;
    programId: z.ZodString;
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
    deadline: z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
    scheduledAt: z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, Date, string>>;
}, "strip", z.ZodTypeAny, {
    storyId: string;
    title: string;
    programId: string;
    owner?: string | undefined;
    approver?: string | undefined;
    deadline?: Date | undefined;
    assignees?: {
        userId: string;
        assigneeType: string;
    }[] | undefined;
    scheduledAt?: Date | undefined;
}, {
    storyId: string;
    title: string;
    programId: string;
    owner?: string | undefined;
    approver?: string | undefined;
    deadline?: string | undefined;
    assignees?: {
        userId: string;
        assigneeType: string;
    }[] | undefined;
    scheduledAt?: string | undefined;
}>;
export type CreateBroadcastBundleDto = z.infer<typeof CreateBroadcastBundleSchema>;
//# sourceMappingURL=CreateBroadcastBundleDto.d.ts.map