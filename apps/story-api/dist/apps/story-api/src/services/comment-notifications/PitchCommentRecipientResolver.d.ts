import { ICommentRecipientResolver } from './ICommentRecipientResolver';
import { IPitchService } from '@nrcs-story-api/core/v1/pitches';
/**
 * Resolves notification recipients for comments on Pitches.
 *
 * Business Rules:
 * - If pitch creator comments → notify approver
 * - If pitch approver comments → notify creator
 * - Status change comments are covered by approver → creator rule
 */
export declare class PitchCommentRecipientResolver implements ICommentRecipientResolver {
    private readonly pitchService;
    constructor(pitchService: IPitchService);
    resolveRecipients(pitchId: string, commenterId: string, mentionedUsers: string[]): Promise<string[]>;
}
//# sourceMappingURL=PitchCommentRecipientResolver.d.ts.map